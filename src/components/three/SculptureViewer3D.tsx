import { useState, useEffect, useRef, useMemo, useCallback, Component, type ReactNode } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  RotateCw,
  RotateCcw,
  Maximize,
  Minimize,
  Upload,
  ChevronDown,
  ChevronUp,
  Sun,
  Camera,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { MODELS_3D, type Model3DConfig } from '../../data/models3d';
import { detectSoftwareWebGL, isWebGLAvailable } from './webglDetect';
import { createSculptureTextureSet } from './proceduralTextures';
import ProceduralSculpture from './ProceduralSculptures';

export type LightingPreset = 'gallery-gold' | 'museum-daylight' | 'chiaroscuro';
export type CameraPresetId = 'front' | 'profile' | 'detail' | 'overhead';

const CAMERA_PRESETS: Record<CameraPresetId, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  front: { label: 'Front', pos: [0, 1.55, 3.85], target: [0, 1.25, 0] },
  profile: { label: '3/4 Profile', pos: [2.85, 1.7, 2.65], target: [0, 1.25, 0] },
  detail: { label: 'Detail', pos: [0.6, 1.75, 1.95], target: [0, 1.45, 0] },
  overhead: { label: 'Elevated', pos: [1.8, 3.35, 2.75], target: [0, 1.1, 0] },
};

const LIGHTING_CONFIGS: Record<
  LightingPreset,
  {
    label: string;
    bg: string;
    keyColor: string;
    keyIntensity: number;
    rimColor: string;
    rimIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
  }
> = {
  'gallery-gold': {
    label: 'Gallery Gold',
    bg: '#141312',
    keyColor: '#FFF3DF',
    keyIntensity: 2.4,
    rimColor: '#B69A70',
    rimIntensity: 2.1,
    hemiSky: '#D9E2EC',
    hemiGround: '#3B2D23',
    hemiIntensity: 0.65,
  },
  'museum-daylight': {
    label: 'Museum Daylight',
    bg: '#1C1B19',
    keyColor: '#FFFFFF',
    keyIntensity: 2.6,
    rimColor: '#D6C29F',
    rimIntensity: 1.5,
    hemiSky: '#F2EEE5',
    hemiGround: '#4A3B31',
    hemiIntensity: 0.95,
  },
  chiaroscuro: {
    label: 'Chiaroscuro',
    bg: '#0E0D0C',
    keyColor: '#F3D8B2',
    keyIntensity: 2.9,
    rimColor: '#B69A70',
    rimIntensity: 2.8,
    hemiSky: '#8F8A82',
    hemiGround: '#1D1713',
    hemiIntensity: 0.35,
  },
};

// Reusable scratch vectors outside animation loop to keep GC at zero
const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallbackTitle: string },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallbackTitle: string }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#141312] p-8 text-center">
          <AlertCircle className="w-8 h-8 text-[#B69A70] mb-3" />
          <p className="font-serif text-2xl text-[#F2EEE5]">{this.props.fallbackTitle}</p>
          <p className="mt-2 text-sm text-[#F2EEE5]/70 max-w-md">
            Interactive 3D rendering encountered a graphics context limitation in this browser.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function StudioRoomEnvironment({ bgColor }: { bgColor: string }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  useEffect(() => {
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, 0.075);
  }, [scene, bgColor]);

  return null;
}

function ContactShadowDisc() {
  const shadowTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 126);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    g.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => shadowTex.dispose();
  }, [shadowTex]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} renderOrder={1}>
      <planeGeometry args={[3.4, 3.4]} />
      <meshBasicMaterial
        map={shadowTex}
        transparent
        depthWrite={false}
        opacity={0.75}
      />
    </mesh>
  );
}

function GalleryFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
      <circleGeometry args={[14, 64]} />
      <meshStandardMaterial color="#181716" roughness={0.88} metalness={0.08} />
    </mesh>
  );
}

function CustomGltfSculpture({
  url,
  plinthMap,
  onStatusChange,
}: {
  url: string;
  plinthMap: THREE.CanvasTexture;
  onStatusChange: (status: 'loading' | 'ready' | 'error', errorMessage?: string) => void;
}) {
  const [loadedScene, setLoadedScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let active = true;
    onStatusChange('loading');
    const loader = new GLTFLoader();

    loader.load(
      url,
      (gltf) => {
        if (!active) return;
        const root = gltf.scene;
        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });

        // Normalize model scale and seat bottom flush on top of museum plinth (y = 0.42)
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.0 / maxDim;

        root.scale.setScalar(scale);
        root.position.set(
          -center.x * scale,
          0.42 - box.min.y * scale,
          -center.z * scale
        );

        setLoadedScene(root);
        onStatusChange('ready');
      },
      undefined,
      () => {
        if (!active) return;
        setLoadedScene(null);
        onStatusChange('error', 'Could not parse the selected 3D model. Please use a valid .glb or .gltf file.');
      }
    );

    return () => {
      active = false;
    };
  }, [url, onStatusChange]);

  return (
    <group>
      {/* Shared gallery plinth beneath uploaded GLB */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.16, 1.45]} />
        <meshStandardMaterial map={plinthMap} color="#23211F" roughness={0.82} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.24, 1.18]} />
        <meshStandardMaterial map={plinthMap} color="#1B1917" roughness={0.58} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.405, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.018, 1.2]} />
        <meshPhysicalMaterial color="#B69A70" metalness={0.92} roughness={0.24} />
      </mesh>
      {loadedScene && <primitive object={loadedScene} />}
    </group>
  );
}

interface SceneContentProps {
  activeModel: Model3DConfig;
  customGlbUrl: string | null;
  lighting: LightingPreset;
  autoRotate: boolean;
  cameraRequest: { preset: CameraPresetId; seq: number } | null;
  isSoftwareGl: boolean;
  onGltfStatus: (status: 'loading' | 'ready' | 'error', errorMessage?: string) => void;
}

function SceneContent({
  activeModel,
  customGlbUrl,
  lighting,
  autoRotate,
  cameraRequest,
  isSoftwareGl,
  onGltfStatus,
}: SceneContentProps) {
  const { gl, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const transitionActiveRef = useRef(false);
  const targetPosRef = useRef<[number, number, number]>([0, 1.55, 3.85]);
  const targetLookRef = useRef<[number, number, number]>([0, 1.25, 0]);

  const textures = useMemo(
    () => createSculptureTextureSet(gl.capabilities.getMaxAnisotropy()),
    [gl]
  );

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  // Trigger smooth damped camera transition on preset selection
  useEffect(() => {
    if (!cameraRequest) return;
    const preset = CAMERA_PRESETS[cameraRequest.preset];
    targetPosRef.current = preset.pos;
    targetLookRef.current = preset.target;
    transitionActiveRef.current = true;
  }, [cameraRequest]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (transitionActiveRef.current && controlsRef.current) {
      const [tx, ty, tz] = targetPosRef.current;
      const [lx, ly, lz] = targetLookRef.current;
      _desiredPos.set(tx, ty, tz);
      _desiredTarget.set(lx, ly, lz);

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, 5.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, 5.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, 5.5, dt);

      controlsRef.current.target.x = THREE.MathUtils.damp(controlsRef.current.target.x, _desiredTarget.x, 5.5, dt);
      controlsRef.current.target.y = THREE.MathUtils.damp(controlsRef.current.target.y, _desiredTarget.y, 5.5, dt);
      controlsRef.current.target.z = THREE.MathUtils.damp(controlsRef.current.target.z, _desiredTarget.z, 5.5, dt);
      controlsRef.current.update();

      if (
        camera.position.distanceTo(_desiredPos) < 0.015 &&
        controlsRef.current.target.distanceTo(_desiredTarget) < 0.015
      ) {
        transitionActiveRef.current = false;
      }
    }
  });

  const lightCfg = LIGHTING_CONFIGS[lighting];
  const effectiveGlbUrl = customGlbUrl || (activeModel.glbUrl?.trim() ? activeModel.glbUrl : null);

  return (
    <>
      <StudioRoomEnvironment bgColor={lightCfg.bg} />

      {/* Three-Point Gallery Studio Lighting with Subtle Gold Rim Accent */}
      <hemisphereLight
        args={[lightCfg.hemiSky, lightCfg.hemiGround, lightCfg.hemiIntensity]}
      />
      <directionalLight
        position={[3.8, 5.4, 4.2]}
        intensity={lightCfg.keyIntensity}
        color={lightCfg.keyColor}
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={4}
        shadow-camera-bottom={-1}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      {/* Antique gold rim backlight */}
      <spotLight
        position={[-3.2, 4.2, -3.5]}
        angle={0.55}
        penumbra={0.8}
        intensity={lightCfg.rimIntensity * 12}
        color={lightCfg.rimColor}
        decay={2}
      />
      {/* Warm low gallery fill accent */}
      <pointLight position={[-2.6, 1.4, 2.8]} intensity={3.2} color="#B69A70" decay={2} />

      {effectiveGlbUrl ? (
        <CustomGltfSculpture
          url={effectiveGlbUrl}
          plinthMap={textures.plinthMap}
          onStatusChange={onGltfStatus}
        />
      ) : (
        <ProceduralSculpture type={activeModel.proceduralType} textures={textures} />
      )}

      <ContactShadowDisc />
      <GalleryFloor />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 1.25, 0]}
        enablePan={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.07}
        autoRotate={autoRotate && !isSoftwareGl}
        autoRotateSpeed={0.9}
        minDistance={1.7}
        maxDistance={7.2}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2 - 0.04}
        onStart={() => {
          transitionActiveRef.current = false;
        }}
      />
    </>
  );
}

interface SculptureViewer3DProps {
  initialModelId?: string;
  previewMode?: boolean;
  heightClassName?: string;
}

export default function SculptureViewer3D({
  initialModelId = 'marble-torso',
  previewMode = false,
  heightClassName = 'h-[72vh] min-h-[540px]',
}: SculptureViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedId, setSelectedId] = useState(initialModelId);
  const [customGlbUrl, setCustomGlbUrl] = useState<string | null>(null);
  const [customGlbName, setCustomGlbName] = useState<string | null>(null);
  const [lighting, setLighting] = useState<LightingPreset>('gallery-gold');
  const [autoRotate, setAutoRotate] = useState(true);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cameraRequest, setCameraRequest] = useState<{ preset: CameraPresetId; seq: number } | null>(null);
  const [gltfStatus, setGltfStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [gltfError, setGltfError] = useState<string | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [sceneMounted, setSceneMounted] = useState(false);

  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  useEffect(() => {
    if (initialModelId && MODELS_3D.some((m) => m.id === initialModelId)) {
      setSelectedId(initialModelId);
      setCustomGlbUrl(null);
      setCustomGlbName(null);
    }
  }, [initialModelId]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Revoke previous Blob URL on unmount or replacement
  useEffect(() => {
    return () => {
      if (customGlbUrl && customGlbUrl.startsWith('blob:')) {
        URL.revokeObjectURL(customGlbUrl);
      }
    };
  }, [customGlbUrl]);

  const activeModel = useMemo(
    () => MODELS_3D.find((m) => m.id === selectedId) || MODELS_3D[0],
    [selectedId]
  );

  const handleSelectModel = (modelId: string) => {
    setSelectedId(modelId);
    setCustomGlbUrl(null);
    setCustomGlbName(null);
    setGltfStatus('idle');
    setGltfError(null);
    setCameraRequest((prev) => ({ preset: 'front', seq: (prev?.seq ?? 0) + 1 }));
  };

  const handleUploadGlb = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/\.(glb|gltf)$/i.test(file.name)) {
      setGltfError('Please upload a .glb or .gltf 3D model file.');
      setGltfStatus('error');
      return;
    }
    const blobUrl = URL.createObjectURL(file);
    setCustomGlbUrl(blobUrl);
    setCustomGlbName(file.name.replace(/\.(glb|gltf)$/i, ''));
    setGltfError(null);
    setCameraRequest((prev) => ({ preset: 'front', seq: (prev?.seq ?? 0) + 1 }));
    e.target.value = '';
  };

  const handleGltfStatus = useCallback((status: 'loading' | 'ready' | 'error', msg?: string) => {
    setGltfStatus(status);
    setGltfError(msg || null);
  }, []);

  const triggerCamera = (preset: CameraPresetId) => {
    setCameraRequest((prev) => ({ preset, seq: (prev?.seq ?? 0) + 1 }));
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if iframe restricts fullscreen
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${heightClassName} bg-[#141312] border border-[#B69A70]/25 overflow-hidden select-none`}
    >
      {/* Top-Left Minimal Spec Header (No Side Cards Occluding Center) */}
      <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 z-20 max-w-sm">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#B69A70]">
          {customGlbName ? 'Uploaded GLB Model' : activeModel.subtitle}
        </p>
        <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#FFFFFF] leading-tight">
          {customGlbName || activeModel.title}
        </h3>
        {!previewMode && (
          <p className="mt-1 text-xs text-[#F2EEE5]/70">
            {customGlbName ? 'Interactive local GLB inspection' : activeModel.materialLabel}
          </p>
        )}
      </div>

      {/* Top-Right Compact Interaction Hint */}
      <div className="pointer-events-none hidden sm:block absolute top-6 right-6 z-20 text-right">
        <p className="text-[11px] tracking-[0.15em] uppercase text-[#F2EEE5]/60">
          Drag to Rotate · Scroll or Pinch to Zoom
        </p>
      </div>

      {/* Isolated WebGL Canvas Container */}
      <div className="w-full h-full">
        {!webglReady ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <AlertCircle className="w-8 h-8 text-[#B69A70] mb-3" />
            <p className="font-serif text-2xl text-[#F2EEE5]">WebGL Unavailable</p>
            <p className="mt-2 text-sm text-[#F2EEE5]/70 max-w-md">
              Please enable WebGL hardware or software acceleration in your browser to inspect ALA sculptures in 3D.
            </p>
          </div>
        ) : (
          <CanvasErrorBoundary fallbackTitle={activeModel.title}>
            <Canvas
              shadows={!isSoftwareGl}
              dpr={isSoftwareGl ? 1 : [1, 2]}
              camera={{ position: [0, 1.55, 3.85], fov: 38, near: 0.1, far: 45 }}
              gl={{
                antialias: !isSoftwareGl,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
                outputColorSpace: THREE.SRGBColorSpace,
              }}
              onCreated={({ gl }) => {
                setSceneMounted(true);
                const canvas = gl.domElement;
                canvas.addEventListener('webglcontextlost', (event) => {
                  event.preventDefault();
                });
              }}
            >
              <SceneContent
                activeModel={activeModel}
                customGlbUrl={customGlbUrl}
                lighting={lighting}
                autoRotate={autoRotate}
                cameraRequest={cameraRequest}
                isSoftwareGl={isSoftwareGl}
                onGltfStatus={handleGltfStatus}
              />
            </Canvas>
          </CanvasErrorBoundary>
        )}
      </div>

      {/* Loading Indicator Overlay */}
      {(!sceneMounted || gltfStatus === 'loading') && webglReady && (
        <div className="absolute inset-0 z-30 bg-[#141312]/85 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-7 h-7 text-[#B69A70] animate-spin" />
          <p className="text-xs tracking-[0.2em] uppercase text-[#F2EEE5]/85">
            {gltfStatus === 'loading' ? 'Loading 3D Sculpture Model...' : 'Initializing Studio Lighting...'}
          </p>
        </div>
      )}

      {/* GLB Error Toast */}
      {gltfStatus === 'error' && gltfError && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 bg-[#201E1C] border border-[#B69A70] px-5 py-3 flex items-center gap-3 max-w-md">
          <AlertCircle className="w-4 h-4 text-[#B69A70] shrink-0" />
          <p className="text-xs text-[#F2EEE5]">{gltfError}</p>
        </div>
      )}

      {/* Hidden GLB File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".glb,.gltf"
        onChange={handleUploadGlb}
        className="hidden"
        aria-label="Upload GLB or GLTF 3D model"
      />

      {/* Unified Collapsible Bottom Control Dock (Solid dark surface — zero backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] max-w-[960px] flex flex-col items-center">
        {!previewMode && (
          <button
            type="button"
            onClick={() => setControlsCollapsed((c) => !c)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[11px] tracking-[0.16em] uppercase text-[#B69A70] bg-[#171717]/95 border border-b-0 border-[#B69A70]/35 hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            {controlsCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        )}

        {!controlsCollapsed && (
          <div className="w-full bg-[#171717]/95 border border-[#B69A70]/35 px-3 py-3 sm:px-4 sm:py-3.5 flex flex-col gap-3">
            {/* Model Selector Row */}
            {!previewMode && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F2EEE5]/10">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MODELS_3D.map((model) => {
                    const isSelected = !customGlbUrl && activeModel.id === model.id;
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => handleSelectModel(model.id)}
                        className={`px-3 py-1.5 text-xs tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#B69A70] text-[#171717] font-medium'
                            : 'bg-[#221F1D] text-[#F2EEE5]/80 hover:text-[#FFFFFF] hover:bg-[#2C2824]'
                        }`}
                      >
                        {model.title}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs tracking-[0.12em] uppercase border border-[#B69A70]/60 text-[#B69A70] hover:bg-[#B69A70] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Load .GLB</span>
                </button>
              </div>
            )}

            {/* Camera, Lighting & Action Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Camera Presets */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="hidden md:inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#F2EEE5]/50 mr-1">
                  <Camera className="w-3.5 h-3.5 text-[#B69A70]" />
                  <span>View</span>
                </span>
                {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => triggerCamera(presetKey)}
                    className="px-2.5 py-1.5 text-[11px] tracking-[0.1em] uppercase bg-[#221F1D] text-[#F2EEE5]/85 hover:text-[#B69A70] hover:bg-[#2B2724] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {CAMERA_PRESETS[presetKey].label}
                  </button>
                ))}
              </div>

              {/* Lighting Mood Switcher */}
              {!previewMode && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="hidden md:inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#F2EEE5]/50 mr-1">
                    <Sun className="w-3.5 h-3.5 text-[#B69A70]" />
                    <span>Light</span>
                  </span>
                  {(Object.keys(LIGHTING_CONFIGS) as LightingPreset[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLighting(key)}
                      className={`px-2.5 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lighting === key
                          ? 'border border-[#B69A70] text-[#B69A70] bg-[#24201C]'
                          : 'bg-[#221F1D] text-[#F2EEE5]/75 hover:text-[#FFFFFF]'
                      }`}
                    >
                      {LIGHTING_CONFIGS[key].label}
                    </button>
                  ))}
                </div>
              )}

              {/* Utility Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-label={autoRotate ? 'Pause auto rotation' : 'Enable auto rotation'}
                  title={autoRotate ? 'Pause auto rotation' : 'Enable auto rotation'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    autoRotate
                      ? 'bg-[#B69A70]/20 text-[#B69A70] border border-[#B69A70]/50'
                      : 'bg-[#221F1D] text-[#F2EEE5]/75 hover:text-[#FFFFFF]'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Orbit</span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerCamera('front')}
                  aria-label="Reset camera view"
                  title="Reset view"
                  className="inline-flex items-center justify-center w-8 h-8 bg-[#221F1D] text-[#F2EEE5]/80 hover:text-[#B69A70] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen 3D view'}
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  className="inline-flex items-center justify-center w-8 h-8 bg-[#221F1D] text-[#F2EEE5]/80 hover:text-[#B69A70] transition-colors cursor-pointer"
                >
                  {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
