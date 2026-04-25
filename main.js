import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import gsap from 'gsap';

// ==================== 行星数据 ====================
const planetsData = [
  {
    name: '水星', nameEn: 'Mercury',
    diameter: '4,879 km', mass: '3.30 × 10²³ kg',
    distanceFromSun: '5,790 万 km', orbitalPeriod: '88 天',
    rotationPeriod: '58.6 天', moons: 0,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_mercury.jpg',
    color: '#8c7e6d', tilt: 0.034, orbitRadius: 10, size: 0.35,
    orbitSpeed: 4.15, rotationSpeed: 0.017,
    description: '太阳系最小的行星，也是距离太阳最近的行星。昼夜温差可达 600°C，表面布满陨石坑，与月球表面极为相似。',
    tags: ['陨石坑', '极端温差']
  },
  {
    name: '金星', nameEn: 'Venus',
    diameter: '12,104 km', mass: '4.87 × 10²⁴ kg',
    distanceFromSun: '10,820 万 km', orbitalPeriod: '225 天',
    rotationPeriod: '243 天', moons: 0,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg',
    color: '#c8a95e', tilt: 3.096, orbitRadius: 15, size: 0.9,
    orbitSpeed: 1.62, rotationSpeed: -0.004,
    description: '太阳系中最热的行星，浓厚的二氧化碳大气层产生极强的温室效应。它的自转方向与其他行星相反，一天比一年还长。',
    tags: ['温室效应', '逆向自转']
  },
  {
    name: '地球', nameEn: 'Earth',
    diameter: '12,756 km', mass: '5.97 × 10²⁴ kg',
    distanceFromSun: '14,960 万 km', orbitalPeriod: '365.25 天',
    rotationPeriod: '23h 56m', moons: 1,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg',
    emissiveUrl: 'https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg',
    cloudsUrl: 'https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg',
    color: '#2b5da6', tilt: 0.409, orbitRadius: 20, size: 1.0,
    orbitSpeed: 1.0, rotationSpeed: 1.0,
    hasAtmosphere: true, atmosphereColor: 0x4488ff,
    hasMoon: true,
    description: '太阳系中唯一已知存在生命的星球，拥有液态水和保护性大气层。从太空望去，是一颗美丽的蓝色星球。',
    tags: ['生命', '液态水', '蓝色星球']
  },
  {
    name: '火星', nameEn: 'Mars',
    diameter: '6,792 km', mass: '6.42 × 10²³ kg',
    distanceFromSun: '22,790 万 km', orbitalPeriod: '687 天',
    rotationPeriod: '24h 37m', moons: 2,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_mars.jpg',
    color: '#a0452a', tilt: 0.44, orbitRadius: 28, size: 0.5,
    orbitSpeed: 0.53, rotationSpeed: 0.97,
    description: '被称为"红色星球"，表面富含氧化铁。拥有太阳系最高的山峰——奥林匹斯山（21.9 km），是人类最有可能殖民的行星。',
    tags: ['红色星球', '奥林匹斯山']
  },
  {
    name: '木星', nameEn: 'Jupiter',
    diameter: '142,984 km', mass: '1.90 × 10²⁷ kg',
    distanceFromSun: '77,830 万 km', orbitalPeriod: '11.86 年',
    rotationPeriod: '9h 55m', moons: 95,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg',
    color: '#b89050', tilt: 0.054, orbitRadius: 42, size: 2.8,
    orbitSpeed: 0.084, rotationSpeed: 2.4,
    description: '太阳系最大的行星，质量是其余行星总和的 2.5 倍。标志性的大红斑是一个持续数百年的巨型风暴，直径超过地球。',
    tags: ['风暴之王', '大红斑']
  },
  {
    name: '土星', nameEn: 'Saturn',
    diameter: '120,536 km', mass: '5.68 × 10²⁶ kg',
    distanceFromSun: '142,700 万 km', orbitalPeriod: '29.46 年',
    rotationPeriod: '10h 42m', moons: 146,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_saturn.jpg',
    ringTexture: 'https://www.solarsystemscope.com/textures/download/2k_saturn_ring_alpha.png',
    color: '#c4a46c', tilt: 0.467, orbitRadius: 58, size: 2.3,
    orbitSpeed: 0.034, rotationSpeed: 2.2,
    hasRing: true, ringInnerRadius: 2.8, ringOuterRadius: 4.5,
    description: '以壮观的环系统闻名，土星环主要由冰块和岩石碎片组成，宽度超过 28 万公里，但厚度仅约 10 米。',
    tags: ['壮丽光环', '密度最低']
  },
  {
    name: '天王星', nameEn: 'Uranus',
    diameter: '51,118 km', mass: '8.68 × 10²⁵ kg',
    distanceFromSun: '287,100 万 km', orbitalPeriod: '84.01 年',
    rotationPeriod: '17h 14m', moons: 27,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_uranus.jpg',
    color: '#5fa8b2', tilt: 1.706, orbitRadius: 72, size: 1.6,
    orbitSpeed: 0.012, rotationSpeed: -1.4,
    description: '自转轴倾斜近 98°，几乎是"躺着"绕太阳公转。它的蓝绿色来自大气中的甲烷，拥有太阳系最冷的行星大气层。',
    tags: ['侧躺旋转', '冰巨星']
  },
  {
    name: '海王星', nameEn: 'Neptune',
    diameter: '49,528 km', mass: '1.02 × 10²⁶ kg',
    distanceFromSun: '449,800 万 km', orbitalPeriod: '164.8 年',
    rotationPeriod: '16h 6m', moons: 16,
    textureUrl: 'https://www.solarsystemscope.com/textures/download/2k_neptune.jpg',
    color: '#2b4da6', tilt: 0.494, orbitRadius: 86, size: 1.5,
    orbitSpeed: 0.006, rotationSpeed: 1.5,
    description: '太阳系最远的行星，风速可达 2,100 km/h，是太阳系中风最猛烈的行星。深蓝色外观源于大气中的甲烷吸收红光。',
    tags: ['狂风之星', '深蓝色']
  }
];

// ==================== 全局变量 ====================
let scene, camera, renderer, labelRenderer, controls, composer;
let planets = [];
let planetMeshes = [];
let orbitLines = [];
let labelObjects = [];
let sunMesh, sunGlow;
let clock = new THREE.Clock();
let isOrbitAnimating = true;
let speedMultiplier = 1.0;
let showOrbits = true;
let showLabels = true;
let focusedPlanet = null;
let detailScene, detailCamera, detailRenderer, detailMesh, detailControls;
let starfieldMesh = null;

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2(-999, -999);
let hoveredMesh = null;

// ==================== 预设视角 ====================
const viewPresets = {
  top:      { pos: { x: 0, y: 150, z: 0.1 },  target: { x: 0, y: 0, z: 0 } },
  side:     { pos: { x: 0, y: 5, z: 100 },     target: { x: 0, y: 0, z: 0 } },
  diagonal: { pos: { x: 50, y: 50, z: 80 },    target: { x: 0, y: 0, z: 0 } },
  front:    { pos: { x: 0, y: 0, z: 120 },     target: { x: 0, y: 0, z: 0 } },
  sun:      { pos: { x: 0, y: 2, z: 15 },      target: { x: 0, y: 0, z: 0 } },
  overview: { pos: { x: 0, y: 200, z: 200 },   target: { x: 0, y: 0, z: 0 } }
};

// ==================== 程序化纹理生成 ====================
function generatePlanetTexture(colorHex, name) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 基础颜色
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, size, size);

  // 解析颜色用于变体
  const r = parseInt(colorHex.slice(1, 3), 16);
  const g = parseInt(colorHex.slice(3, 5), 16);
  const b = parseInt(colorHex.slice(5, 7), 16);

  // 添加噪声纹理
  const imgData = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 30;
    imgData.data[i] = Math.max(0, Math.min(255, imgData.data[i] + noise));
    imgData.data[i + 1] = Math.max(0, Math.min(255, imgData.data[i + 1] + noise));
    imgData.data[i + 2] = Math.max(0, Math.min(255, imgData.data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // 木星/土星：横条纹
  if (name === '木星' || name === '土星') {
    const bandCount = name === '木星' ? 20 : 12;
    for (let i = 0; i < bandCount; i++) {
      const y = (i / bandCount) * size;
      const bandH = size / bandCount;
      const dr = (Math.random() - 0.5) * 40;
      const dg = (Math.random() - 0.5) * 30;
      const db = (Math.random() - 0.5) * 20;
      ctx.fillStyle = `rgba(${Math.max(0, Math.min(255, r + dr))},${Math.max(0, Math.min(255, g + dg))},${Math.max(0, Math.min(255, b + db))},0.5)`;
      ctx.fillRect(0, y, size, bandH);
    }
    // 木星大红斑
    if (name === '木星') {
      ctx.fillStyle = 'rgba(180, 60, 30, 0.7)';
      ctx.beginPath();
      ctx.ellipse(size * 0.6, size * 0.55, 40, 25, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 地球：简单的大陆
  if (name === '地球') {
    ctx.fillStyle = '#2d8a4e';
    // 简化大陆形状
    const continents = [
      [0.25, 0.3, 0.15, 0.2],  // 非洲
      [0.15, 0.25, 0.12, 0.15], // 欧洲
      [0.55, 0.25, 0.2, 0.15],  // 亚洲
      [0.7, 0.55, 0.12, 0.15],  // 澳洲
      [0.3, 0.55, 0.1, 0.2],   // 南美
      [0.25, 0.3, 0.15, 0.15],  // 北美
    ];
    continents.forEach(([cx, cy, w, h]) => {
      ctx.beginPath();
      ctx.ellipse(cx * size, cy * size, w * size * 0.5, h * size * 0.5, Math.random() * 0.5, 0, Math.PI * 2);
      ctx.fill();
    });
    // 云层效果
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * size, Math.random() * size, Math.random() * 80 + 20, Math.random() * 15 + 5, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 火星：极冠
  if (name === '火星') {
    ctx.fillStyle = 'rgba(230, 220, 210, 0.6)';
    ctx.beginPath();
    ctx.ellipse(size * 0.5, size * 0.05, size * 0.3, size * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.5, size * 0.95, size * 0.25, size * 0.05, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 水星：陨石坑
  if (name === '水星') {
    ctx.fillStyle = 'rgba(60, 50, 40, 0.3)';
    for (let i = 0; i < 60; i++) {
      const cx = Math.random() * size;
      const cy = Math.random() * size;
      const cr = Math.random() * 15 + 3;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function generateSunTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 基础金黄色
  const gradient = ctx.createLinearGradient(0, 0, 0, size);
  gradient.addColorStop(0, '#ffcc33');
  gradient.addColorStop(0.5, '#ff9922');
  gradient.addColorStop(1, '#ffbb44');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // 太阳黑子和纹理
  const imgData = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 50;
    imgData.data[i] = Math.max(0, Math.min(255, imgData.data[i] + noise));
    imgData.data[i + 1] = Math.max(0, Math.min(255, imgData.data[i + 1] + noise * 0.6));
    imgData.data[i + 2] = Math.max(0, Math.min(255, imgData.data[i + 2] + noise * 0.3));
  }
  ctx.putImageData(imgData, 0, 0);

  // 暗斑
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = 'rgba(180, 80, 20, 0.3)';
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, Math.random() * 30 + 10, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function generateStarfieldTexture() {
  const size = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 深空背景
  ctx.fillStyle = '#020208';
  ctx.fillRect(0, 0, size, size);

  // 星点
  for (let i = 0; i < 3000; i++) {
    const brightness = Math.random();
    const r = 180 + Math.random() * 75;
    const g = 180 + Math.random() * 75;
    const b = 200 + Math.random() * 55;
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.3 + brightness * 0.7})`;
    const x = Math.random() * size;
    const y = Math.random() * size;
    const s = brightness * 2 + 0.5;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }

  // 银河带
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-0.3);
  const milkyWay = ctx.createLinearGradient(-size, 0, size, 0);
  milkyWay.addColorStop(0, 'rgba(30, 25, 50, 0)');
  milkyWay.addColorStop(0.3, 'rgba(40, 35, 70, 0.15)');
  milkyWay.addColorStop(0.5, 'rgba(50, 45, 80, 0.2)');
  milkyWay.addColorStop(0.7, 'rgba(40, 35, 70, 0.15)');
  milkyWay.addColorStop(1, 'rgba(30, 25, 50, 0)');
  ctx.fillStyle = milkyWay;
  ctx.fillRect(-size, -size * 0.15, size * 2, size * 0.3);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function generateRingTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < size; x++) {
    const t = x / size;
    const alpha = Math.sin(t * Math.PI) * 0.8;
    const noise = Math.random() * 0.15;
    const brightness = 160 + Math.random() * 60 + Math.sin(t * 80) * 20;
    ctx.fillStyle = `rgba(${brightness}, ${brightness * 0.85}, ${brightness * 0.6}, ${alpha + noise})`;
    ctx.fillRect(x, 0, 1, 64);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ==================== 初始化 ====================
function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(50, 50, 80);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  document.body.appendChild(renderer.domElement);

  labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  document.body.appendChild(labelRenderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.rotateSpeed = 0.5;
  controls.zoomSpeed = 0.8;
  controls.minDistance = 8;
  controls.maxDistance = 300;
  controls.enablePan = true;
  controls.maxPolarAngle = Math.PI;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.5;

  // 物理光照：需要高强度点光源照亮远处行星
  const ambientLight = new THREE.AmbientLight(0x333355, 1.0);
  scene.add(ambientLight);

  // 用程序化纹理立即构建场景
  buildSceneWithProceduralTextures();

  // 异步尝试加载真实纹理增强
  tryLoadRealTextures();
}

// ==================== 用程序化纹理构建场景（秒开） ====================
function buildSceneWithProceduralTextures() {
  // 星空
  const starTex = generateStarfieldTexture();
  createStarfield(starTex);

  // 太阳
  const sunTex = generateSunTexture();
  createSun(sunTex);

  // 行星
  planetsData.forEach(data => {
    const planet = { data, mesh: null, pivot: null, cloudMesh: null, ringMesh: null, label: null };
    const tex = generatePlanetTexture(data.color, data.name);
    createPlanet(planet, tex);
    planets.push(planet);
  });

  // 隐藏加载画面
  setTimeout(() => {
    const screen = document.getElementById('loading-screen');
    if (screen) screen.classList.add('hidden');
  }, 300);
}

// ==================== 异步加载真实纹理（增强） ====================
// 本地纹理映射表
const LOCAL_TEXTURES = {
  'sun.jpg': null,
  'mercury.jpg': null,
  'venus.jpg': null,
  'earth_day.jpg': null,
  'earth_night.jpg': null,
  'earth_clouds.jpg': null,
  'mars.jpg': null,
  'jupiter.jpg': null,
  'saturn.jpg': null,
  'saturn_ring.png': null,
  'uranus.jpg': null,
  'neptune.jpg': null,
  'stars.png': null,
  'moon.jpg': null,
};

function tryLoadRealTextures() {
  const loader = new THREE.TextureLoader();

  // 通用加载函数：先尝试本地，失败尝试远程
  function loadTexture(localFile, remoteUrl, onSuccess) {
    loader.load(
      'textures/' + localFile,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        console.log('[Texture] 本地加载成功:', localFile);
        onSuccess(tex);
      },
      undefined,
      () => {
        // 本地失败，尝试远程
        if (remoteUrl) {
          loader.load(
            remoteUrl,
            (tex) => {
              tex.colorSpace = THREE.SRGBColorSpace;
              console.log('[Texture] 远程加载成功:', remoteUrl);
              onSuccess(tex);
            },
            undefined,
            () => {}
          );
        }
      }
    );
  }

  // 太阳
  loadTexture('sun.jpg',
    'https://www.solarsystemscope.com/textures/download/2k_sun.jpg',
    (tex) => {
      if (sunMesh && sunMesh.material) {
        sunMesh.material.map = tex;
        sunMesh.material.needsUpdate = true;
      }
    }
  );

  // 行星
  const localNameMap = {
    '水星': 'mercury.jpg',
    '金星': 'venus.jpg',
    '地球': 'earth_day.jpg',
    '火星': 'mars.jpg',
    '木星': 'jupiter.jpg',
    '土星': 'saturn.jpg',
    '天王星': 'uranus.jpg',
    '海王星': 'neptune.jpg',
  };

  planets.forEach(planet => {
    const data = planet.data;
    const localFile = localNameMap[data.name];

    if (localFile) {
      loadTexture(localFile, data.textureUrl, (tex) => {
        if (planet.mesh && planet.mesh.material) {
          planet.mesh.material.map = tex;
          planet.mesh.material.needsUpdate = true;
        }
      });
    }

    // 地球夜间灯光
    if (data.name === '地球') {
      loadTexture('earth_night.jpg', data.emissiveUrl, (tex) => {
        if (planet.mesh) {
          planet.mesh.material.emissiveMap = tex;
          planet.mesh.material.emissive = new THREE.Color(0xffffff);
          planet.mesh.material.emissiveIntensity = 0.5;
          planet.mesh.material.needsUpdate = true;
        }
      });
    }

    // 地球云层
    if (data.name === '地球' && planet.cloudMesh) {
      loadTexture('earth_clouds.jpg', data.cloudsUrl, (tex) => {
        if (planet.cloudMesh) {
          planet.cloudMesh.material.map = tex;
          planet.cloudMesh.material.opacity = 0.4;
          planet.cloudMesh.material.needsUpdate = true;
        }
      });
    }

    // 土星环
    if (data.hasRing && planet.ringMesh) {
      loadTexture('saturn_ring.png', data.ringTexture, (tex) => {
        if (planet.ringMesh) {
          planet.ringMesh.material.map = tex;
          planet.ringMesh.material.needsUpdate = true;
        }
      });
    }

    // 月球
    if (data.hasMoon && planet.moonMesh) {
      loadTexture('moon.jpg', null, (tex) => {
        if (planet.moonMesh) {
          planet.moonMesh.material.map = tex;
          planet.moonMesh.material.needsUpdate = true;
        }
      });
    }
  });

  // 星空背景
  loadTexture('stars.png', null, (tex) => {
    if (starfieldMesh && starfieldMesh.material) {
      starfieldMesh.material.map = tex;
      starfieldMesh.material.needsUpdate = true;
    }
  });
}

// ==================== 星空背景 ====================
function createStarfield(texture) {
  const geo = new THREE.SphereGeometry(500, 64, 64);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.BackSide
  });
  starfieldMesh = new THREE.Mesh(geo, mat);
  scene.add(starfieldMesh);
}

// ==================== 太阳 ====================
function createSun(texture) {
  const geo = new THREE.SphereGeometry(5, 64, 64);
  const mat = new THREE.MeshBasicMaterial({ map: texture });
  sunMesh = new THREE.Mesh(geo, mat);
  sunMesh.userData = {
    name: '太阳', nameEn: 'Sun', isSun: true,
    description: '太阳系的中心恒星，占据了太阳系总质量的 99.86%。核心温度高达 1,500 万°C，通过核聚变释放巨大能量。',
    tags: ['恒星', '核聚变'],
    diameter: '1,392,700 km', mass: '1.99 × 10³⁰ kg',
    distanceFromSun: '—', orbitalPeriod: '—',
    rotationPeriod: '25.4 天', moons: 0, size: 5
  };
  scene.add(sunMesh);

  // 点光源 — 物理光照下需高强度照亮所有行星
  const sunLight = new THREE.PointLight(0xfff5e0, 3000, 0);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  // 辉光精灵
  const spriteMat = new THREE.SpriteMaterial({
    map: createGlowTexture(),
    color: 0xffaa33,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  sunGlow = new THREE.Sprite(spriteMat);
  sunGlow.scale.set(20, 20, 1);
  scene.add(sunGlow);

  // 第二层更大的柔和辉光
  const spriteMat2 = new THREE.SpriteMaterial({
    map: createGlowTexture(),
    color: 0xff6600,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.3
  });
  const sunGlow2 = new THREE.Sprite(spriteMat2);
  sunGlow2.scale.set(35, 35, 1);
  scene.add(sunGlow2);

  planetMeshes.push(sunMesh);
}

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255, 200, 50, 1.0)');
  gradient.addColorStop(0.15, 'rgba(255, 160, 30, 0.7)');
  gradient.addColorStop(0.4, 'rgba(255, 100, 10, 0.2)');
  gradient.addColorStop(1, 'rgba(255, 50, 0, 0.0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

// ==================== 行星 ====================
function createPlanet(planet, texture) {
  const data = planet.data;

  // 轨道容器
  const pivot = new THREE.Object3D();
  scene.add(pivot);
  planet.pivot = pivot;

  const radius = Math.max(0.1, data.size * 0.8);
  const geo = new THREE.SphereGeometry(radius, 48, 48);
  const mat = new THREE.MeshPhongMaterial({
    map: texture,
    shininess: 15
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData = data;
  mesh.position.x = data.orbitRadius;

  if (data.tilt) {
    mesh.rotation.z = data.tilt;
  }

  pivot.add(mesh);
  planet.mesh = mesh;
  planetMeshes.push(mesh);

  // 地球云层
  if (data.cloudsUrl) {
    const cloudGeo = new THREE.SphereGeometry(radius * 1.01, 48, 48);
    // 用程序化云层纹理
    const cloudTex = generateCloudTexture();
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.position.copy(mesh.position);
    pivot.add(cloudMesh);
    planet.cloudMesh = cloudMesh;
  }

  // 土星环
  if (data.hasRing) {
    const innerR = Math.max(0.01, data.ringInnerRadius);
    const outerR = Math.max(innerR + 0.01, data.ringOuterRadius);
    const ringGeo = new THREE.RingGeometry(innerR, outerR, 128);

    // 修正UV映射
    const pos = ringGeo.attributes.position;
    const uv = ringGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.sqrt(x * x + z * z);
      uv.setXY(i, (dist - innerR) / (outerR - innerR), 0.5);
    }

    const ringTex = generateRingTexture();
    const ringMat = new THREE.MeshPhongMaterial({
      map: ringTex,
      transparent: true,
      side: THREE.DoubleSide,
      opacity: 0.85,
      depthWrite: false
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(mesh.position);
    pivot.add(ring);
    planet.ringMesh = ring;
  }

  // 大气层光晕
  if (data.hasAtmosphere) {
    const atmosGeo = new THREE.SphereGeometry(radius * 1.12, 48, 48);
    const atmosMat = new THREE.MeshPhongMaterial({
      color: data.atmosphereColor || 0x4488ff,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
      depthWrite: false
    });
    const atmos = new THREE.Mesh(atmosGeo, atmosMat);
    atmos.position.copy(mesh.position);
    pivot.add(atmos);
  }

  // 月球（地球专属）
  if (data.hasMoon) {
    const moonPivot = new THREE.Object3D();
    moonPivot.position.copy(mesh.position);
    pivot.add(moonPivot);
    planet.moonPivot = moonPivot;

    const moonRadius = Math.max(0.05, radius * 0.27);
    const moonGeo = new THREE.SphereGeometry(moonRadius, 32, 32);
    const moonTex = generateMoonTexture();
    const moonMat = new THREE.MeshPhongMaterial({ map: moonTex, shininess: 5 });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.x = radius * 2.5;
    moonPivot.add(moonMesh);
    planet.moonMesh = moonMesh;

    // 月球轨道线
    const moonOrbitGeo = new THREE.BufferGeometry();
    const moonOrbitPts = [];
    const moonOrbitR = radius * 2.5;
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      moonOrbitPts.push(Math.cos(a) * moonOrbitR, 0, Math.sin(a) * moonOrbitR);
    }
    moonOrbitGeo.setAttribute('position', new THREE.Float32BufferAttribute(moonOrbitPts, 3));
    const moonOrbitMat = new THREE.LineBasicMaterial({ color: 0x556688, transparent: true, opacity: 0.15 });
    const moonOrbitLine = new THREE.Line(moonOrbitGeo, moonOrbitMat);
    moonOrbitLine.position.copy(mesh.position);
    pivot.add(moonOrbitLine);
    planet.moonOrbitLine = moonOrbitLine;
  }

  // 轨道线
  const orbitGeo = new THREE.BufferGeometry();
  const orbitPoints = [];
  const segments = 128;
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    orbitPoints.push(Math.cos(angle) * data.orbitRadius, 0, Math.sin(angle) * data.orbitRadius);
  }
  orbitGeo.setAttribute('position', new THREE.Float32BufferAttribute(orbitPoints, 3));
  const orbitMat = new THREE.LineBasicMaterial({
    color: 0x4466aa,
    transparent: true,
    opacity: 0.25
  });
  const orbitLine = new THREE.Line(orbitGeo, orbitMat);
  scene.add(orbitLine);
  orbitLines.push(orbitLine);

  // CSS2D 标签
  const labelDiv = document.createElement('div');
  labelDiv.className = 'planet-label';
  labelDiv.textContent = data.name;
  const label = new CSS2DObject(labelDiv);
  label.position.set(data.orbitRadius, radius + 0.8, 0);
  pivot.add(label);
  labelObjects.push(label);
  planet.label = label;

  // 随机初始角度
  pivot.rotation.y = Math.random() * Math.PI * 2;
}

function generateCloudTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(0, 0, 0, 0)';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  for (let i = 0; i < 50; i++) {
    ctx.beginPath();
    ctx.ellipse(Math.random() * size, Math.random() * size, Math.random() * 80 + 20, Math.random() * 15 + 5, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function generateMoonTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 灰色基底
  ctx.fillStyle = '#9a9a9a';
  ctx.fillRect(0, 0, size, size);

  // 噪声
  const imgData = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 40;
    imgData.data[i] = Math.max(0, Math.min(255, imgData.data[i] + noise));
    imgData.data[i + 1] = Math.max(0, Math.min(255, imgData.data[i + 1] + noise));
    imgData.data[i + 2] = Math.max(0, Math.min(255, imgData.data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // 月海（暗色区域）
  ctx.fillStyle = 'rgba(70, 70, 80, 0.4)';
  const mares = [[0.3, 0.4, 0.15], [0.6, 0.3, 0.12], [0.5, 0.6, 0.1], [0.4, 0.3, 0.08]];
  mares.forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.ellipse(cx * size, cy * size, r * size, r * size * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // 陨石坑
  ctx.fillStyle = 'rgba(60, 60, 65, 0.3)';
  for (let i = 0; i < 40; i++) {
    const cx = Math.random() * size;
    const cy = Math.random() * size;
    const cr = Math.random() * 12 + 2;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();
    // 坑沿高光
    ctx.strokeStyle = 'rgba(180, 180, 185, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx - 1, cy - 1, cr, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ==================== 后处理（Bloom辉光） ====================
function setupPostProcessing() {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.2, 0.4, 0.85
  );
  composer.addPass(bloomPass);
}

// ==================== 交互：Raycaster ====================
function onMouseMove(e) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
}

function onClick(e) {
  // 避免拖拽结束时误触发
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(planetMeshes);
  if (intersects.length > 0) {
    const obj = intersects[0].object;
    if (obj.userData.isSun) {
      focusOnSun();
    } else {
      focusOnPlanet(obj);
    }
  }
}

function checkHover() {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(planetMeshes);

  if (hoveredMesh && hoveredMesh !== intersects[0]?.object) {
    hoveredMesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.15);
  }

  if (intersects.length > 0) {
    hoveredMesh = intersects[0].object;
    hoveredMesh.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.15);
    renderer.domElement.style.cursor = 'pointer';
  } else {
    if (hoveredMesh) {
      hoveredMesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.15);
    }
    hoveredMesh = null;
    renderer.domElement.style.cursor = 'grab';
  }
}

// ==================== 视角切换 ====================
function switchView(presetName, duration = 1.5) {
  const preset = viewPresets[presetName];
  if (!preset) return;

  gsap.to(camera.position, {
    x: preset.pos.x, y: preset.pos.y, z: preset.pos.z,
    duration, ease: 'power2.inOut'
  });
  gsap.to(controls.target, {
    x: preset.target.x, y: preset.target.y, z: preset.target.z,
    duration, ease: 'power2.inOut'
  });

  focusedPlanet = null;
  document.getElementById('btn-back-overview').style.display = 'none';
}

function focusOnPlanet(mesh) {
  const worldPos = new THREE.Vector3();
  mesh.getWorldPosition(worldPos);
  const data = mesh.userData;
  const offset = (data.size || 1) * 4 + 3;

  gsap.to(camera.position, {
    x: worldPos.x + offset,
    y: worldPos.y + offset * 0.5,
    z: worldPos.z + offset,
    duration: 1.5, ease: 'power2.inOut'
  });
  gsap.to(controls.target, {
    x: worldPos.x, y: worldPos.y, z: worldPos.z,
    duration: 1.5, ease: 'power2.inOut'
  });

  focusedPlanet = mesh;
  document.getElementById('btn-back-overview').style.display = 'block';
  showPlanetModal(data);
}

function focusOnSun() {
  gsap.to(camera.position, {
    x: 0, y: 2, z: 15,
    duration: 1.5, ease: 'power2.inOut'
  });
  gsap.to(controls.target, {
    x: 0, y: 0, z: 0,
    duration: 1.5, ease: 'power2.inOut'
  });

  focusedPlanet = sunMesh;
  document.getElementById('btn-back-overview').style.display = 'block';
}

// ==================== 详情弹窗 ====================
function showPlanetModal(data) {
  const modal = document.getElementById('planet-modal');
  document.getElementById('modal-name').textContent = data.name;
  document.getElementById('modal-name-en').textContent = data.nameEn;

  const tagsEl = document.getElementById('modal-tags');
  tagsEl.innerHTML = '';
  if (data.tags) {
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      tagsEl.appendChild(span);
    });
  }

  const paramsEl = document.getElementById('modal-params');
  paramsEl.innerHTML = '';
  const params = [
    { label: '直径', value: data.diameter },
    { label: '质量', value: data.mass },
    { label: '距太阳', value: data.distanceFromSun },
    { label: '公转周期', value: data.orbitalPeriod },
    { label: '自转周期', value: data.rotationPeriod },
    { label: '卫星数量', value: data.moons }
  ];
  params.forEach(p => {
    const div = document.createElement('div');
    div.className = 'param';
    div.innerHTML = `<span class="param-label">${p.label}</span><span class="param-value">${p.value}</span>`;
    paramsEl.appendChild(div);
  });

  document.getElementById('modal-desc').textContent = data.description;

  modal.style.display = 'flex';
  requestAnimationFrame(() => modal.classList.add('active'));

  createDetailViewer(data);
}

function closePlanetModal() {
  const modal = document.getElementById('planet-modal');
  modal.classList.remove('active');
  setTimeout(() => {
    modal.style.display = 'none';
  }, 400);
  cleanupDetailViewer();
}

// ==================== 详情3D查看器 ====================
function createDetailViewer(data) {
  cleanupDetailViewer();

  const canvas = document.getElementById('detail-canvas');
  detailRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  detailRenderer.setSize(300, 300);
  detailRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  detailRenderer.toneMapping = THREE.ACESFilmicToneMapping;

  detailScene = new THREE.Scene();
  detailCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  detailCamera.position.set(0, 0, 3);

  detailScene.add(new THREE.AmbientLight(0x404060, 0.5));
  const dirLight = new THREE.DirectionalLight(0xfff5e0, 1.5);
  dirLight.position.set(5, 3, 5);
  detailScene.add(dirLight);

  // 用程序化纹理创建详情球体
  const tex = data.isSun
    ? generateSunTexture()
    : generatePlanetTexture(data.color, data.name);
  const geo = new THREE.SphereGeometry(1, 64, 64);
  const mat = new THREE.MeshPhongMaterial({
    map: tex, shininess: data.isSun ? 0 : 15
  });
  if (data.isSun) {
    mat.emissive = new THREE.Color(0xff8800);
    mat.emissiveIntensity = 0.5;
  }
  detailMesh = new THREE.Mesh(geo, mat);
  detailScene.add(detailMesh);

  // 尝试加载真实纹理
  const loader = new THREE.TextureLoader();
  loader.crossOrigin = 'anonymous';
  loader.load(data.textureUrl, (realTex) => {
    realTex.colorSpace = THREE.SRGBColorSpace;
    if (detailMesh) {
      detailMesh.material.map = realTex;
      detailMesh.material.needsUpdate = true;
    }
  }, undefined, () => {});

  detailControls = new OrbitControls(detailCamera, canvas);
  detailControls.enableDamping = true;
  detailControls.dampingFactor = 0.05;
  detailControls.enableZoom = false;
  detailControls.enablePan = false;
  detailControls.autoRotate = true;
  detailControls.autoRotateSpeed = 2;
}

function cleanupDetailViewer() {
  if (detailControls) { detailControls.dispose(); detailControls = null; }
  if (detailRenderer) { detailRenderer.dispose(); detailRenderer = null; }
  if (detailScene) {
    detailScene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (obj.material.map) obj.material.map.dispose();
        obj.material.dispose();
      }
    });
    detailScene = null;
  }
  detailMesh = null;
  detailCamera = null;
}

// ==================== 动画循环 ====================
function animate() {
  requestAnimationFrame(animate);

  // 太阳自转
  if (sunMesh) {
    sunMesh.rotation.y += 0.002;
  }

  // 行星公转与自转
  if (isOrbitAnimating) {
    planets.forEach(p => {
      if (p.pivot) {
        p.pivot.rotation.y += p.data.orbitSpeed * 0.0005 * speedMultiplier;
      }
      if (p.mesh) {
        p.mesh.rotation.y += p.data.rotationSpeed * 0.005 * speedMultiplier;
      }
      if (p.cloudMesh) {
        p.cloudMesh.rotation.y += p.data.rotationSpeed * 0.006 * speedMultiplier;
      }
      // 月球绕地球公转
      if (p.moonPivot) {
        p.moonPivot.rotation.y += 0.02 * speedMultiplier;
      }
    });
  }

  checkHover();
  controls.update();

  if (composer) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }

  labelRenderer.render(scene, camera);

  if (detailScene && detailCamera && detailRenderer) {
    if (detailControls) detailControls.update();
    detailRenderer.render(detailScene, detailCamera);
  }
}

// ==================== UI 事件绑定 ====================
function setupUI() {
  document.getElementById('toggle-auto-rotate').addEventListener('change', (e) => {
    controls.autoRotate = e.target.checked;
  });

  document.getElementById('toggle-orbits').addEventListener('change', (e) => {
    showOrbits = e.target.checked;
    orbitLines.forEach(line => { line.visible = showOrbits; });
  });

  document.getElementById('toggle-labels').addEventListener('change', (e) => {
    showLabels = e.target.checked;
    labelObjects.forEach(label => { label.visible = showLabels; });
  });

  document.getElementById('toggle-orbit-anim').addEventListener('change', (e) => {
    isOrbitAnimating = e.target.checked;
  });

  const speedSlider = document.getElementById('speed-slider');
  const speedValue = document.getElementById('speed-value');
  speedSlider.addEventListener('input', (e) => {
    speedMultiplier = parseFloat(e.target.value);
    speedValue.textContent = speedMultiplier.toFixed(1) + 'x';
  });

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.view);
    });
  });

  document.getElementById('btn-back-overview').addEventListener('click', () => {
    switchView('overview');
  });

  document.getElementById('modal-close').addEventListener('click', closePlanetModal);
  document.getElementById('modal-back').addEventListener('click', () => {
    closePlanetModal();
    switchView('overview');
  });

  document.getElementById('planet-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePlanetModal();
  });

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('click', onClick);

  window.addEventListener('keydown', (e) => {
    const keyMap = { '1': 'top', '2': 'side', '3': 'diagonal', '4': 'front', '5': 'sun', '0': 'overview' };
    if (keyMap[e.key]) switchView(keyMap[e.key]);
    if (e.key === 'Escape') closePlanetModal();
  });

  window.addEventListener('resize', onResize);
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  labelRenderer.setSize(w, h);
  if (composer) composer.setSize(w, h);
}

// ==================== 启动 ====================
init();
setupPostProcessing();
setupUI();
animate();
