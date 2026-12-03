import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type OfferVisualVariant = 'automate' | 'intelligence' | 'systems';

interface OfferVisualCanvasProps {
  variant: OfferVisualVariant;
  isDark: boolean;
}

export function resolveOfferVariant(offerId: string, index: number): OfferVisualVariant {
  const id = offerId.toLowerCase();
  if (id.includes('automate')) return 'automate';
  if (id.includes('intelligence')) return 'intelligence';
  if (id.includes('systems')) return 'systems';
  if (index === 0) return 'automate';
  if (index === 1) return 'intelligence';
  return 'systems';
}

export const OfferVisualCanvas: React.FC<OfferVisualCanvasProps> = ({ variant, isDark }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const [webglFailed, setWebglFailed] = useState(false);

  const themeMaterialsRef = useRef<{
    scene: THREE.Scene;
    primaryMats: THREE.MeshStandardMaterial[];
    glassMats: THREE.MeshPhysicalMaterial[];
    lineMats: THREE.LineBasicMaterial[];
    pointsMat?: THREE.PointsMaterial;
  } | null>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    const refs = themeMaterialsRef.current;
    if (!refs) return;

    refs.scene.background = new THREE.Color(isDark ? 0x09090b : 0xf1f5f9);
    refs.primaryMats.forEach((mat, idx) => {
      if (idx % 2 === 0) {
        mat.color.setHex(isDark ? 0x3b82f6 : 0x2563eb);
      } else {
        mat.color.setHex(isDark ? 0x64748b : 0x475569);
      }
    });
    refs.glassMats.forEach((mat) => {
      mat.color.setHex(isDark ? 0x1e293b : 0xdbeafe);
    });
    refs.lineMats.forEach((mat) => {
      mat.color.setHex(isDark ? 0x60a5fa : 0x2563eb);
    });
    if (refs.pointsMat) {
      refs.pointsMat.color.setHex(isDark ? 0x93c5fd : 0x1d4ed8);
    }
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 150);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDarkRef.current ? 0x09090b : 0xf1f5f9);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.45, 5.2);
    camera.lookAt(0, 0, 0);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const accentLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
    accentLight.position.set(-4, -2, 3);
    scene.add(accentLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const primaryMats: THREE.MeshStandardMaterial[] = [];
    const glassMats: THREE.MeshPhysicalMaterial[] = [];
    const lineMats: THREE.LineBasicMaterial[] = [];
    let pointsMat: THREE.PointsMaterial | undefined;

    const blueMat = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? 0x3b82f6 : 0x2563eb,
      metalness: 0.78,
      roughness: 0.2,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.32,
    });
    const slateMat = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? 0x64748b : 0x475569,
      metalness: 0.68,
      roughness: 0.34,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x1e293b : 0xdbeafe,
      metalness: 0.18,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.82,
    });
    const lineMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0x60a5fa : 0x2563eb,
      transparent: true,
      opacity: 0.65,
    });
    const pulseMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x60a5fa,
      emissiveIntensity: 1.4,
      metalness: 0.2,
      roughness: 0.2,
    });

    primaryMats.push(blueMat, slateMat);
    glassMats.push(glassMat);
    lineMats.push(lineMat);
    materialsToDispose.push(blueMat, slateMat, glassMat, lineMat, pulseMat);

    // Animation state references per variant (zero per-frame heap allocation)
    const flowNodes: THREE.Mesh[] = [];
    const flowPaths: THREE.CatmullRomCurve3[] = [];
    const flowPackets: { mesh: THREE.Mesh; curveIdx: number; offset: number; speed: number }[] = [];
    const packetTemp = new THREE.Vector3();

    let intelCore: THREE.Mesh | null = null;
    let intelShell: THREE.LineSegments | null = null;
    const intelShards: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    let intelPoints: THREE.Points | null = null;

    const systemLayers: THREE.Group[] = [];
    const systemAgents: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; y: number }[] = [];

    if (variant === 'automate') {
      // Interconnected modular blocks with glowing spline pipelines and traveling data packets
      const blockGeo = new THREE.BoxGeometry(0.58, 0.38, 0.58);
      const capGeo = new THREE.BoxGeometry(0.42, 0.08, 0.42);
      const packetGeo = new THREE.OctahedronGeometry(0.085, 0);
      geometriesToDispose.push(blockGeo, capGeo, packetGeo);

      const coords: [number, number, number][] = [
        [-1.65, 0.18, 0.15],
        [-0.55, -0.22, -0.25],
        [0.55, 0.24, 0.22],
        [1.65, -0.1, -0.15],
      ];

      coords.forEach(([x, y, z], i) => {
        const node = new THREE.Mesh(blockGeo, i % 2 === 0 ? glassMat : slateMat);
        node.position.set(x, y, z);
        rig.add(node);
        flowNodes.push(node);

        const cap = new THREE.Mesh(capGeo, blueMat);
        cap.position.set(0, 0.23, 0);
        node.add(cap);
      });

      const curvePoints = coords.map(([x, y, z]) => new THREE.Vector3(x, y, z));
      const mainCurve = new THREE.CatmullRomCurve3(curvePoints);
      const bypassCurve = new THREE.CatmullRomCurve3([
        curvePoints[0],
        new THREE.Vector3(-0.55, 0.65, 0.35),
        new THREE.Vector3(0.55, -0.55, -0.3),
        curvePoints[3],
      ]);
      flowPaths.push(mainCurve, bypassCurve);

      flowPaths.forEach((curve, idx) => {
        const tubeGeo = new THREE.TubeGeometry(curve, 36, idx === 0 ? 0.024 : 0.014, 8, false);
        geometriesToDispose.push(tubeGeo);
        const tube = new THREE.Mesh(tubeGeo, idx === 0 ? blueMat : lineMat);
        rig.add(tube);
      });

      for (let i = 0; i < 6; i++) {
        const packet = new THREE.Mesh(packetGeo, pulseMat);
        rig.add(packet);
        flowPackets.push({
          mesh: packet,
          curveIdx: i % 2,
          offset: (i * 0.17) % 1,
          speed: i % 2 === 0 ? 0.32 : 0.24,
        });
      }
      rig.rotation.set(0.22, -0.18, 0);
    } else if (variant === 'intelligence') {
      // Radiant AI knowledge core, crystalline lattice, orbiting document shards & particle cloud
      const coreGeo = new THREE.IcosahedronGeometry(0.64, 1);
      const shellGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.96, 1));
      const ringGeo = new THREE.TorusGeometry(1.38, 0.018, 12, 64);
      const shardGeo = new THREE.BoxGeometry(0.26, 0.34, 0.035);
      geometriesToDispose.push(coreGeo, shellGeo, ringGeo, shardGeo);

      intelCore = new THREE.Mesh(coreGeo, pulseMat);
      rig.add(intelCore);

      intelShell = new THREE.LineSegments(shellGeo, lineMat);
      rig.add(intelShell);

      const orbitRing = new THREE.Mesh(ringGeo, blueMat);
      orbitRing.rotation.x = Math.PI / 2.6;
      rig.add(orbitRing);

      for (let i = 0; i < 6; i++) {
        const shard = new THREE.Mesh(shardGeo, i % 2 === 0 ? glassMat : blueMat);
        rig.add(shard);
        intelShards.push({
          mesh: shard,
          radius: 1.38 + (i % 2) * 0.24,
          speed: 0.48 + (i % 3) * 0.12,
          phase: (i * Math.PI * 2) / 6,
          tilt: (i % 2 === 0 ? 1 : -1) * 0.32,
        });
      }

      const particleCount = 72;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.15 + (i % 4) * 0.22;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      const pointsGeo = new THREE.BufferGeometry();
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pointsMat = new THREE.PointsMaterial({
        color: isDarkRef.current ? 0x93c5fd : 0x1d4ed8,
        size: 0.055,
        sizeAttenuation: true,
      });
      geometriesToDispose.push(pointsGeo);
      materialsToDispose.push(pointsMat);

      intelPoints = new THREE.Points(pointsGeo, pointsMat);
      rig.add(intelPoints);
      rig.rotation.set(0.18, 0.2, 0);
    } else {
      // Multi-layer 3D architecture + optical vertical conduits + orbiting inter-agent nodes
      const plateGeo = new THREE.BoxGeometry(1.75, 0.09, 1.75);
      const wirePlateGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.82, 0.11, 1.82));
      const pillarGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.5, 10);
      const agentGeo = new THREE.OctahedronGeometry(0.13, 0);
      geometriesToDispose.push(plateGeo, wirePlateGeo, pillarGeo, agentGeo);

      const yLevels = [-0.68, 0, 0.68];
      yLevels.forEach((y, idx) => {
        const layerGroup = new THREE.Group();
        layerGroup.position.y = y;

        const plate = new THREE.Mesh(plateGeo, idx === 1 ? glassMat : slateMat);
        layerGroup.add(plate);

        const edge = new THREE.LineSegments(wirePlateGeo, lineMat);
        layerGroup.add(edge);

        rig.add(layerGroup);
        systemLayers.push(layerGroup);
      });

      const pillarOffsets: [number, number][] = [
        [-0.65, -0.65],
        [0.65, -0.65],
        [-0.65, 0.65],
        [0.65, 0.65],
      ];
      pillarOffsets.forEach(([px, pz]) => {
        const pillar = new THREE.Mesh(pillarGeo, blueMat);
        pillar.position.set(px, 0, pz);
        rig.add(pillar);
      });

      for (let i = 0; i < 5; i++) {
        const agent = new THREE.Mesh(agentGeo, i % 2 === 0 ? pulseMat : blueMat);
        rig.add(agent);
        systemAgents.push({
          mesh: agent,
          radius: 1.48,
          speed: 0.6 + (i % 3) * 0.16,
          phase: (i * Math.PI * 2) / 5,
          y: -0.5 + (i % 3) * 0.5,
        });
      }

      rig.rotation.set(0.38, -0.58, 0);
    }

    themeMaterialsRef.current = { scene, primaryMats, glassMats, lineMats, pointsMat };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer hover tilt
    let targetHoverX = 0;
    let targetHoverY = 0;
    const baseRotX = rig.rotation.x;
    const baseRotY = rig.rotation.y;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetHoverY = nx * 0.45;
      targetHoverX = ny * 0.28;
    };

    const onPointerLeave = () => {
      targetHoverX = 0;
      targetHoverY = 0;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 150);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    let disposed = false;
    let frameId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(elapsed: number, delta: number) {
      rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, baseRotX + targetHoverX, 5, delta);
      rig.rotation.y = THREE.MathUtils.damp(
        rig.rotation.y,
        baseRotY + targetHoverY + Math.sin(elapsed * 0.45) * 0.16,
        5,
        delta,
      );

      if (variant === 'automate') {
        flowNodes.forEach((node, idx) => {
          node.position.y += Math.sin(elapsed * 2 + idx * 1.4) * 0.0008;
          node.rotation.y = Math.sin(elapsed * 0.7 + idx) * 0.14;
        });
        flowPackets.forEach((p) => {
          const t = (elapsed * p.speed + p.offset) % 1;
          flowPaths[p.curveIdx].getPointAt(t, packetTemp);
          p.mesh.position.copy(packetTemp);
          p.mesh.rotation.y += delta * 2.5;
        });
      } else if (variant === 'intelligence') {
        if (intelCore) {
          const pulseScale = 1 + Math.sin(elapsed * 2.4) * 0.06;
          intelCore.scale.set(pulseScale, pulseScale, pulseScale);
          intelCore.rotation.y = elapsed * 0.4;
        }
        if (intelShell) {
          intelShell.rotation.y = -elapsed * 0.25;
          intelShell.rotation.x = elapsed * 0.15;
        }
        if (intelPoints) {
          intelPoints.rotation.y = elapsed * 0.18;
        }
        intelShards.forEach((s) => {
          const angle = elapsed * s.speed + s.phase;
          s.mesh.position.set(
            Math.cos(angle) * s.radius,
            Math.sin(angle * 1.3) * 0.42,
            Math.sin(angle) * s.radius,
          );
          s.mesh.rotation.set(s.tilt, -angle + Math.PI / 2, 0);
        });
      } else {
        systemLayers.forEach((layer, idx) => {
          layer.rotation.y = Math.sin(elapsed * 0.55 + idx * 0.9) * 0.22;
        });
        systemAgents.forEach((agent) => {
          const angle = elapsed * agent.speed + agent.phase;
          agent.mesh.position.set(
            Math.cos(angle) * agent.radius,
            agent.y + Math.sin(elapsed * 1.6 + agent.phase) * 0.18,
            Math.sin(angle) * agent.radius,
          );
          agent.mesh.rotation.y += delta * 2.2;
        });
      }
    }

    function tick() {
      if (disposed || !isVisible) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (!prefersReducedMotion) {
        updateScene(elapsed, delta);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleNow = entries.some((e) => e.isIntersecting);
        if (visibleNow && !isVisible) {
          isVisible = true;
          lastTime = performance.now();
          tick();
        } else if (!visibleNow) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    // Initial render
    updateScene(0.8, 0.016);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      themeMaterialsRef.current = null;
    };
  }, [variant]);

  const ariaDescriptions: Record<OfferVisualVariant, string> = {
    automate: 'Interactive 3D visualization of interconnected workflow nodes and data pipelines',
    intelligence: 'Interactive 3D visualization of a neural AI knowledge core and structured retrieval lattice',
    systems: 'Interactive 3D visualization of a multi-layer custom AI agent architecture',
  };

  return (
    <div className="relative h-40 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-950 select-none">
      {!webglFailed ? (
        <div
          ref={containerRef}
          aria-label={ariaDescriptions[variant]}
          className="w-full h-full"
        />
      ) : (
        <div
          aria-label={ariaDescriptions[variant]}
          className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 dark:from-zinc-950 dark:via-slate-900 dark:to-blue-950/60"
        />
      )}

      {/* Crisp 2D Animated Technical SVG Schematic Overlay (no backdrop-blur over WebGL) */}
      <svg
        viewBox="0 0 360 160"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
      >
        {variant === 'automate' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M24 134 C 90 134, 110 116, 180 116 C 250 116, 270 134, 336 134"
              stroke={isDark ? 'rgba(96,165,250,0.45)' : 'rgba(37,99,235,0.35)'}
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="offer-dash-flow"
            />
            <circle cx="24" cy="134" r="3" fill={isDark ? '#60a5fa' : '#2563eb'} />
            <circle cx="180" cy="116" r="3.5" fill={isDark ? '#93c5fd' : '#1d4ed8'} />
            <circle cx="336" cy="134" r="3" fill={isDark ? '#60a5fa' : '#2563eb'} />
            <rect
              x="14"
              y="14"
              width="72"
              height="18"
              rx="4"
              fill={isDark ? 'rgba(9,9,11,0.72)' : 'rgba(255,255,255,0.78)'}
              stroke={isDark ? 'rgba(96,165,250,0.35)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1"
            />
            <text
              x="50"
              y="26"
              textAnchor="middle"
              fill={isDark ? '#93c5fd' : '#1d4ed8'}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              SYNC · N8N
            </text>
          </g>
        )}

        {variant === 'intelligence' && (
          <g fill="none">
            <circle
              cx="180"
              cy="80"
              r="58"
              stroke={isDark ? 'rgba(96,165,250,0.3)' : 'rgba(37,99,235,0.25)'}
              strokeWidth="1"
              strokeDasharray="4 6"
              className="offer-orbit-spin"
            />
            <circle
              cx="180"
              cy="80"
              r="68"
              stroke={isDark ? 'rgba(147,197,253,0.18)' : 'rgba(37,99,235,0.14)'}
              strokeWidth="1"
            />
            <rect
              x="14"
              y="14"
              width="78"
              height="18"
              rx="4"
              fill={isDark ? 'rgba(9,9,11,0.72)' : 'rgba(255,255,255,0.78)'}
              stroke={isDark ? 'rgba(96,165,250,0.35)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1"
            />
            <text
              x="53"
              y="26"
              textAnchor="middle"
              fill={isDark ? '#93c5fd' : '#1d4ed8'}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              RAG · CORE
            </text>
          </g>
        )}

        {variant === 'systems' && (
          <g fill="none">
            <path
              d="M28 128 L66 128 L82 114 L332 114"
              stroke={isDark ? 'rgba(96,165,250,0.38)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1.25"
              strokeDasharray="5 5"
              className="offer-dash-flow"
            />
            <circle cx="82" cy="114" r="3" fill={isDark ? '#60a5fa' : '#2563eb'} />
            <circle cx="332" cy="114" r="3" fill={isDark ? '#93c5fd' : '#1d4ed8'} />
            <rect
              x="14"
              y="14"
              width="86"
              height="18"
              rx="4"
              fill={isDark ? 'rgba(9,9,11,0.72)' : 'rgba(255,255,255,0.78)'}
              stroke={isDark ? 'rgba(96,165,250,0.35)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1"
            />
            <text
              x="57"
              y="26"
              textAnchor="middle"
              fill={isDark ? '#93c5fd' : '#1d4ed8'}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              AGENT · MESH
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
