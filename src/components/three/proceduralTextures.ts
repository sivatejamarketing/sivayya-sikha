import * as THREE from 'three';

export interface ProceduralTextureSet {
  marbleMap: THREE.CanvasTexture;
  marbleBump: THREE.CanvasTexture;
  bronzeMap: THREE.CanvasTexture;
  bronzeBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  plinthMap: THREE.CanvasTexture;
  dispose: () => void;
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy: number,
  repeat = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createSculptureTextureSet(maxAnisotropy: number): ProceduralTextureSet {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));

  // 1. Carrara Marble Albedo & Subtle Mineral Veining
  const marbleCanvas = document.createElement('canvas');
  marbleCanvas.width = 512;
  marbleCanvas.height = 512;
  const mCtx = marbleCanvas.getContext('2d')!;
  mCtx.fillStyle = '#EDE8DE';
  mCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 90; i++) {
    const x = (i * 53) % 512;
    const y = (i * 97) % 512;
    const rad = 30 + (i % 7) * 18;
    const g = mCtx.createRadialGradient(x, y, 2, x, y, rad);
    g.addColorStop(0, i % 3 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(182,154,112,0.08)');
    g.addColorStop(1, 'rgba(237,232,222,0)');
    mCtx.fillStyle = g;
    mCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  for (let v = 0; v < 26; v++) {
    mCtx.beginPath();
    let vx = (v * 31) % 512;
    let vy = 0;
    mCtx.moveTo(vx, vy);
    for (let step = 0; step <= 16; step++) {
      vy = (step / 16) * 512;
      vx += Math.sin(step * 0.7 + v * 1.3) * 16 + Math.cos(v + step) * 6;
      mCtx.lineTo(vx, vy);
    }
    mCtx.strokeStyle = v % 4 === 0 ? 'rgba(130, 118, 102, 0.22)' : 'rgba(155, 149, 140, 0.16)';
    mCtx.lineWidth = 0.8 + (v % 3) * 0.7;
    mCtx.stroke();
  }

  const marbleBumpCanvas = document.createElement('canvas');
  marbleBumpCanvas.width = 256;
  marbleBumpCanvas.height = 256;
  const mbCtx = marbleBumpCanvas.getContext('2d')!;
  mbCtx.fillStyle = '#808080';
  mbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const shade = 118 + ((i * 29) % 24);
    mbCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    mbCtx.fillRect((i * 47) % 256, (i * 83) % 256, 2, 2);
  }

  // 2. Patinated Cast Bronze with Antique Gold Burnishing
  const bronzeCanvas = document.createElement('canvas');
  bronzeCanvas.width = 512;
  bronzeCanvas.height = 512;
  const bCtx = bronzeCanvas.getContext('2d')!;
  bCtx.fillStyle = '#4A3628';
  bCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 240; i++) {
    const x = (i * 71) % 512;
    const y = (i * 43) % 512;
    const r = 18 + (i % 9) * 10;
    const g = bCtx.createRadialGradient(x, y, 2, x, y, r);
    if (i % 3 === 0) {
      g.addColorStop(0, 'rgba(182, 154, 112, 0.28)');
    } else if (i % 3 === 1) {
      g.addColorStop(0, 'rgba(35, 24, 18, 0.34)');
    } else {
      g.addColorStop(0, 'rgba(101, 75, 59, 0.25)');
    }
    g.addColorStop(1, 'rgba(74, 54, 40, 0)');
    bCtx.fillStyle = g;
    bCtx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const bronzeBumpCanvas = document.createElement('canvas');
  bronzeBumpCanvas.width = 256;
  bronzeBumpCanvas.height = 256;
  const bbCtx = bronzeBumpCanvas.getContext('2d')!;
  bbCtx.fillStyle = '#808080';
  bbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 59) % 256;
    const y = (i * 97) % 256;
    const v = 100 + ((i * 19) % 56);
    bbCtx.fillStyle = `rgb(${v},${v},${v})`;
    bbCtx.beginPath();
    bbCtx.arc(x, y, 2 + (i % 4), 0, Math.PI * 2);
    bbCtx.fill();
  }

  // 3. Carved Sandstone / Basalt Mineral Stone
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sCtx = stoneCanvas.getContext('2d')!;
  const stoneGrad = sCtx.createLinearGradient(0, 0, 512, 0);
  stoneGrad.addColorStop(0, '#3D352D');
  stoneGrad.addColorStop(0.32, '#8F7350');
  stoneGrad.addColorStop(0.5, '#A98A61');
  stoneGrad.addColorStop(0.68, '#876B4A');
  stoneGrad.addColorStop(1, '#3A322B');
  sCtx.fillStyle = stoneGrad;
  sCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4500; i++) {
    const x = (i * 89) % 512;
    const y = (i * 131) % 512;
    sCtx.fillStyle = i % 2 === 0 ? 'rgba(23, 20, 17, 0.22)' : 'rgba(242, 238, 229, 0.14)';
    sCtx.fillRect(x, y, 2 + (i % 3), 1 + (i % 2));
  }

  const stoneBumpCanvas = document.createElement('canvas');
  stoneBumpCanvas.width = 256;
  stoneBumpCanvas.height = 256;
  const sbCtx = stoneBumpCanvas.getContext('2d')!;
  sbCtx.fillStyle = '#808080';
  sbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const v = 70 + ((i * 37) % 116);
    sbCtx.fillStyle = `rgb(${v},${v},${v})`;
    sbCtx.fillRect((i * 41) % 256, (i * 67) % 256, 2, 2);
  }

  // 4. Honed Dark Basalt Gallery Plinth
  const plinthCanvas = document.createElement('canvas');
  plinthCanvas.width = 256;
  plinthCanvas.height = 256;
  const pCtx = plinthCanvas.getContext('2d')!;
  pCtx.fillStyle = '#1E1D1B';
  pCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    pCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.12)';
    pCtx.fillRect((i * 37) % 256, (i * 73) % 256, 3, 2);
  }

  const marbleMap = configureTexture(marbleCanvas, true, aniso, 2);
  const marbleBump = configureTexture(marbleBumpCanvas, false, aniso, 2);
  const bronzeMap = configureTexture(bronzeCanvas, true, aniso, 2);
  const bronzeBump = configureTexture(bronzeBumpCanvas, false, aniso, 2);
  const stoneMap = configureTexture(stoneCanvas, true, aniso, 1);
  const stoneBump = configureTexture(stoneBumpCanvas, false, aniso, 2);
  const plinthMap = configureTexture(plinthCanvas, true, aniso, 2);

  return {
    marbleMap,
    marbleBump,
    bronzeMap,
    bronzeBump,
    stoneMap,
    stoneBump,
    plinthMap,
    dispose: () => {
      marbleMap.dispose();
      marbleBump.dispose();
      bronzeMap.dispose();
      bronzeBump.dispose();
      stoneMap.dispose();
      stoneBump.dispose();
      plinthMap.dispose();
    },
  };
}
