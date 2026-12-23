// PulseScene — o campo 3D da carteira (Three.js).
//
// Codificação (o 3D codifica significado, não é decoração):
// - cada ativo é um aglomerado de partículas em órbita no campo
// - tamanho do aglomerado = peso do ativo na carteira
// - cor do aglomerado = performance no período (verde = ganho, coral = perda)
// - o aglomerado "pulsa": a amplitude do pulso cresce com |performance|
// - clique num aglomerado abre o detalhe do ativo no painel lateral
//
// Renderizador: tenta WebGPU de verdade (navigator.gpu + WebGPURenderer
// do three) e, em qualquer falha ou ausência, cai para WebGL2 — o fallback
// é REAL e testado (no headless sem GPU o caminho WebGL2 é o que roda).
// Sem WebGL nenhum, a cena mostra um aviso e o usuário continua com a
// tabela e os KPIs — nada quebra (baseline A10).
//
// Sem react-three-fiber: menos dependência, controle total do loop e do
// dispose. Sem console.log/warn em nenhum caminho (A39).

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { ASSETS, mulberry32, particleSizeForWeight, performanceColor, priceSeries } from "../lib/data";
import { totalReturn } from "../lib/finance";
import { usePulseStore } from "../lib/store";
import {
  MonitorQualidadeAdaptativa,
  classificaGpuTier,
  movimentoReduzido,
  particulasDoTier,
  perfilQualidadeAdaptativa,
  pixelRatioDoTier,
  sondaSinaisGpu,
} from "../lib/gpu-quality";

type RendererKind = "webgpu" | "webgl2";

interface GraphicsProbe {
  webgl2: boolean;
  /** Renderização por software (SwiftShader/llvmpipe): sem GPU real. */
  software: boolean;
}

function probeGraphics(): GraphicsProbe {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return { webgl2: false, software: false };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    return {
      webgl2: true,
      software: /swiftshader|llvmpipe|software|basic render|mesa/i.test(renderer),
    };
  } catch {
    return { webgl2: false, software: false };
  }
}

/** Posição do aglomerado de cada ativo: anel galáctico, determinístico. */
function clusterCenter(index: number, total: number): THREE.Vector3 {
  const angle = (index / total) * Math.PI * 2;
  const radius = 26 + (index % 3) * 9;
  const y = ((index * 7) % 13) - 6;
  return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

export default function PulseScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedTicker = usePulseStore((s) => s.selectedTicker);
  const selectAsset = usePulseStore((s) => s.selectAsset);
  const sceneMode = usePulseStore((s) => s.sceneMode);
  const [graphics] = useState<GraphicsProbe>(() => probeGraphics());
  // Tier de GPU medido (A169): software ou GPU fraca degrada a cena;
  // sem WebGL, fallback visivel com tabela e KPIs dos mesmos dados.
  const [tierInicial] = useState(() => classificaGpuTier(sondaSinaisGpu()));
  const noWebGL = !graphics.webgl2 || tierInicial === "sem-webgl";
  const [noWebGLState, setNoWebGLState] = useState(false);
  const [rendererKind, setRendererKind] = useState<RendererKind | null>(null);
  const [webgpuTried, setWebgpuTried] = useState(false);
  const selectedRef = useRef(selectedTicker);
  // Sincroniza a seleção num ref em efeito (nunca durante a renderização):
  // o loop de animação lê o ref para desenhar o anel do ativo selecionado.
  useEffect(() => {
    selectedRef.current = selectedTicker;
  }, [selectedTicker]);

  useEffect(() => {
    if (noWebGL) return;
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;

    const perfil = perfilQualidadeAdaptativa(tierInicial);
    const reduzido = movimentoReduzido();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0f0a18");
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500);
    camera.position.set(0, 34, 72);

    // --- aglomerados: um THREE.Points por ativo -------------------------
    const group = new THREE.Group();
    scene.add(group);
    const hitMeshes: THREE.Mesh[] = [];
    const pulses: { mat: THREE.PointsMaterial; base: number; phase: number; amp: number }[] = [];
    const aglomerados: { geo: THREE.BufferGeometry; base: number }[] = [];
    const centers = new Map<string, THREE.Vector3>();

    ASSETS.forEach((asset, index) => {
      const series = priceSeries(asset);
      const ret = totalReturn(series);
      const center = clusterCenter(index, ASSETS.length);
      centers.set(asset.ticker, center);
      // Fracao do tier igual para todos: a proporcao peso/particulas fica.
      const baseCount = Math.round(40 + asset.weight * 9);
      const count = baseCount;
      const rand = mulberry32(asset.seed * 7 + 3);
      const positions = new Float32Array(count * 3);
      const spread = 3.5 + asset.weight * 0.35;
      for (let i = 0; i < count; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = spread * Math.cbrt(rand());
        positions[i * 3] = center.x + r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = center.y + r * Math.sin(phi) * Math.sin(theta) * 0.7;
        positions[i * 3 + 2] = center.z + r * Math.cos(phi);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setDrawRange(0, particulasDoTier(baseCount, perfil));
      const color = new THREE.Color(performanceColor(ret));
      const mat = new THREE.PointsMaterial({
        color,
        size: particleSizeForWeight(asset.weight) / 10,
        transparent: true,
        opacity: 0.92,
        sizeAttenuation: true,
        depthWrite: false,
      });
      const points = new THREE.Points(geo, mat);
      aglomerados.push({ geo, base: baseCount });
      points.userData.ticker = asset.ticker;
      group.add(points);
      pulses.push({
        mat,
        base: particleSizeForWeight(asset.weight) / 10,
        phase: index * 0.7,
        amp: 0.1 + Math.min(0.35, Math.abs(ret ?? 0)),
      });
      // Esfera invisível para o clique (raycast precisa de malha).
      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(spread + 2.5, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hit.position.copy(center);
      hit.userData.ticker = asset.ticker;
      group.add(hit);
      hitMeshes.push(hit);
      // Rótulo do ticker como sprite de canvas (texto legível no 3D).
      const labelCanvas = document.createElement("canvas");
      labelCanvas.width = 256;
      labelCanvas.height = 64;
      const ctx = labelCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgba(15,10,24,0.72)";
        ctx.fillRect(0, 0, 256, 64);
        ctx.fillStyle = "#f3eefa";
        ctx.font = "bold 30px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(asset.ticker, 128, 34);
      }
      const tex = new THREE.CanvasTexture(labelCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }),
      );
      sprite.scale.set(10, 2.5, 1);
      sprite.position.copy(center).add(new THREE.Vector3(0, spread + 4.5, 0));
      group.add(sprite);
    });

    // --- poeira de fundo --------------------------------------------------
    const bgRand = mulberry32(999);
    const bgCount = 260;
    const bgPos = new Float32Array(bgCount * 3);
    for (let i = 0; i < bgCount; i++) {
      bgPos[i * 3] = (bgRand() - 0.5) * 220;
      bgPos[i * 3 + 1] = (bgRand() - 0.5) * 120;
      bgPos[i * 3 + 2] = (bgRand() - 0.5) * 220;
    }
    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute("position", new THREE.BufferAttribute(bgPos, 3));
    bgGeo.setDrawRange(0, particulasDoTier(260, perfil));
    const bg = new THREE.Points(
      bgGeo,
      new THREE.PointsMaterial({ color: "#6d5a8f", size: 0.5, transparent: true, opacity: 0.55 }),
    );
    scene.add(bg);

    // Anel de seleção do ativo escolhido.
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.12, 8, 48),
      new THREE.MeshBasicMaterial({ color: "#f472b6" }),
    );
    ring.visible = false;
    scene.add(ring);

    const updateRing = () => {
      const ticker = selectedRef.current;
      if (!ticker) {
        ring.visible = false;
        return;
      }
      const center = centers.get(ticker);
      const asset = ASSETS.find((a) => a.ticker === ticker);
      if (!center || !asset) {
        ring.visible = false;
        return;
      }
      ring.visible = true;
      ring.position.copy(center);
      const r = 3.5 + asset.weight * 0.35 + 3.2;
      ring.scale.set(r, r, r);
    };

    const clock = new THREE.Clock();
    // Benchmark de frame time (A169): ajusta pixelRatio e particulas.
    const monitor = new MonitorQualidadeAdaptativa(tierInicial, (tier) => {
      const novoPerfil = perfilQualidadeAdaptativa(tier);
      renderer?.setPixelRatio(pixelRatioDoTier(novoPerfil, window.devicePixelRatio));
      bgGeo.setDrawRange(0, particulasDoTier(260, novoPerfil));
      for (const item of aglomerados) {
        item.geo.setDrawRange(0, particulasDoTier(item.base, novoPerfil));
      }
    });
    let ultimoFrame = performance.now();
    const animate = () => {
      const agora = performance.now();
      monitor.registrarFrame(agora - ultimoFrame);
      ultimoFrame = agora;
      const t = clock.getElapsedTime();
      // Movimento reduzido ou tier baixo: campo estatico, dado igual.
      const animar = !reduzido && perfil.rotacaoAutomatica;
      group.rotation.y = animar ? t * 0.02 : 0;
      for (const p of pulses) {
        p.mat.size = animar ? p.base * (1 + p.amp * Math.sin(t * 2 + p.phase)) : p.base;
      }
      ring.rotation.x = Math.PI / 2 + (animar ? Math.sin(t * 0.8) * 0.15 : 0);
      ring.rotation.y = animar ? t * 0.3 : 0;
      updateRing();
      if (controls) controls.update();
      if (renderer) renderer.render(scene, camera);
    };

    const init = async () => {
      // Tentativa real de WebGPU — só quando há GPU de verdade. Em
      // renderização por software (SwiftShader no headless, por exemplo),
      // chamar requestAdapter() faz o próprio navegador registrar o aviso
      // "No available adapters." no console — e o console tem que ficar
      // TOTALMENTE silencioso (A39). Sem GPU real, o caminho correto já é
      // o fallback WebGL2, que é o que roda (e é testado) nesse ambiente.
      let kind: RendererKind = "webgl2";
      try {
        const nav = navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } };
        if (nav.gpu && !graphics.software && tierInicial === "alto") {
          const adapter = await nav.gpu.requestAdapter();
          if (adapter) {
            const mod = await import("three/webgpu");
            const gpuRenderer = new mod.WebGPURenderer({ canvas: document.createElement("canvas"), antialias: perfil.antialias });
            await gpuRenderer.init();
            if (!disposed) {
              renderer = gpuRenderer as unknown as THREE.WebGLRenderer;
              kind = "webgpu";
            } else {
              gpuRenderer.dispose();
            }
          }
        }
      } catch {
        // Qualquer falha no caminho WebGPU → fallback WebGL2 (real, testado).
        renderer = null;
      }
      if (disposed) return;
      if (!renderer) {
        renderer = new THREE.WebGLRenderer({ antialias: perfil.antialias, powerPreference: perfil.tier === "baixo" ? "low-power" : "high-performance" });
        kind = "webgl2";
      }
      setRendererKind(kind);
      setWebgpuTried(true);
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      renderer.setPixelRatio(pixelRatioDoTier(perfil, window.devicePixelRatio));
      renderer.shadowMap.enabled = perfil.sombras;
      renderer.setSize(w, h);
      container.appendChild(renderer.domElement);
      renderer.domElement.addEventListener("webglcontextlost", () => {
        if (!disposed) setNoWebGLState(true);
      });
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 25;
      controls.maxDistance = 160;

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (event: MouseEvent) => {
        const rect = renderer?.domElement.getBoundingClientRect();
        if (!rect) return;
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const ticker = hits[0].object.userData.ticker as string;
          selectAsset(ticker);
        }
      };
      renderer.domElement.addEventListener("click", onClick);

      const onResize = () => {
        const cw = container.clientWidth || 800;
        const ch = container.clientHeight || 480;
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer?.setSize(cw, ch);
      };
      window.addEventListener("resize", onResize);
      renderer.setAnimationLoop(animate);

      // Guarda o cleanup no escopo do efeito via closure registrada aqui.
      cleanupRef.current = () => {
        window.removeEventListener("resize", onResize);
        renderer?.domElement.removeEventListener("click", onClick);
        if (renderer) renderer.setAnimationLoop(null);
        controls?.dispose();
        scene.traverse((obj) => {
          if (obj instanceof THREE.Points || obj instanceof THREE.Mesh || obj instanceof THREE.Sprite) {
            const geo = (obj as THREE.Mesh).geometry as THREE.BufferGeometry | undefined;
            geo?.dispose();
            const material = (obj as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
            if (Array.isArray(material)) material.forEach((m) => m.dispose());
            else material?.dispose();
          }
        });
        renderer?.dispose();
        if (renderer?.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    const cleanupRef: { current: (() => void) | null } = { current: null };
    init().catch(() => {
      // Se nem o WebGL2 subir aqui dentro, o fallback gracioso é o aviso
      // abaixo (noWebGL passa a true via estado fora deste efeito).
      if (!disposed) setNoWebGLState(true);
    });
    // O cleanup real é registrado por init(); este wrapper só marca disposed.
    return () => {
      disposed = true;
      if (cleanupRef.current) cleanupRef.current();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noWebGL, graphics, tierInicial]);

  const failed = noWebGL || noWebGLState;

  return (
    <section className="scene-card" aria-label="Campo 3D da carteira">
      <div className="scene-head">
        <div>
          <h2>Campo da carteira</h2>
          <p className="muted">
            Tamanho = peso na carteira · cor = performance no ano · clique num aglomerado para ver o ativo
          </p>
        </div>
        <div className="scene-badges">
          <span className="badge" data-testid="renderer-badge">
            {failed ? "3D indisponível" : rendererKind === "webgpu" ? "WebGPU" : webgpuTried ? "WebGL2 (fallback)" : "WebGL2"}
          </span>
          <span className="badge badge-mode">{sceneMode === "peso" ? "Modo: peso" : "Modo: performance"}</span>
          <span className="badge" data-gpu-tier={tierInicial}>Qualidade da GPU: {tierInicial}</span>
        </div>
      </div>
      {failed ? (
        <div className="scene-fallback" role="status" data-fallback-sem-webgl="true" data-gpu-tier={tierInicial}>
          <p>
            <strong>Seu navegador não oferece WebGL2.</strong> O campo 3D não pode ser desenhado aqui —
            mas nada se perde: a tabela de ativos, os KPIs de risco, o gráfico de candles e o simulador
            abaixo usam os mesmos dados e continuam funcionando.
          </p>
        </div>
      ) : (
        <div className="scene-wrap" ref={containerRef} />
      )}
      <div className="scene-legend">
        <span><i className="dot dot-gain" /> Ganho no ano</span>
        <span><i className="dot dot-loss" /> Perda no ano</span>
        <span><i className="dot dot-flat" /> Perto de zero</span>
        <span className="muted">Arraste para girar · roda do mouse para zoom · clique no ativo</span>
      </div>
    </section>
  );
}
