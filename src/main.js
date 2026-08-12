import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Step 1. Create scene and textures
const canvas = document.querySelector(".threejs-canvas");

const scene = new THREE.Scene();

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load(
  "textures/2k_stars_milky_way.jpg",
  (texture) => {
    ((texture.mapping = THREE.EquirectangularReflectionMapping),
      (texture.colorSpace = THREE.SRGBColorSpace),
      (scene.background = texture),
      (scene.environment = texture));
  },
);

// helper function
function loadColorTexture(path) {
  const texture = textureLoader.load(path);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Loading textures for planets, sun anf moons
const sunTexture = loadColorTexture("textures/2k_sun.jpg");
const mercuryTexture = loadColorTexture("textures/2k_mercury.jpg");
const venusSurfaceTexture = loadColorTexture("textures/2k_venus_surface.jpg");
const venusAtmosphereTexture = loadColorTexture(
  "textures/2k_venus_atmosphere.jpg",
);
const earthTexture = loadColorTexture("textures/2k_earth_daymap.jpg");
const marsTexture = loadColorTexture("textures/2k_mars.jpg");
const jupiterTexture = loadColorTexture("textures/2k_jupiter.jpg");
const saturnTexture = loadColorTexture("textures/2k_saturn.jpg");
const saturnRingTexture = loadColorTexture("textures/2k_saturn_ring_alpha.png");
const uranusTexture = loadColorTexture("textures/2k_uranus.jpg");
const neptuneTexture = loadColorTexture("textures/2k_neptune.jpg");

const erisTexture = loadColorTexture("textures/2k_eris_fictional.jpg");
const haumeaTexture = loadColorTexture("textures/2k_haumea_fictional.jpg");
const makemakeTexture = loadColorTexture("textures/2k_makemake_fictional.jpg");

// Step 2. create objects or Meshs and lights and inseert props
const sunGeometry = new THREE.SphereGeometry(4, 32, 32);
const sunMaterial = new THREE.MeshPhysicalMaterial({
  map: sunTexture,
  color: "yellow",
});
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
sun.scale.setScalar(5);
const sunLight = new THREE.PointLight(0xffffff, 100, 500);
sun.add(sunLight);
const ambientLight = new THREE.AmbientLight("white", 1);
sun.add(ambientLight);
scene.add(sun);

const planetsAndMoons = [
  {
    name: "Mercury",
    angle: 0,
    rotationalSpeed: 0.01,
    speed: 0.03,
    radius: 1,
    distance: 35,
    material: new THREE.MeshBasicMaterial({ map: mercuryTexture }),
  },
  {
    name: "Venus",
    angle: 0,
    rotationalSpeed: 0.03,
    speed: 0.04,
    radius: 2,
    distance: 55,
    material: new THREE.MeshBasicMaterial({ map: venusSurfaceTexture }),
  },
  {
    name: "Earth",
    angle: 0,
    rotationalSpeed: 0.015,
    speed: 0.05,
    radius: 2.2,
    distance: 75,
    material: new THREE.MeshBasicMaterial({ map: earthTexture }),
    moon: [
      {
        name: "Moon",
        angle: 0,
        rotationalSpeed: 0.04,
        speed: 0.03,
        radius: 0.8,
        distance: 6,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
    ],
  },
  {
    name: "Mars",
    angle: 0,
    rotationalSpeed: 0.025,
    speed: 0.03,
    radius: 2,
    distance: 100,
    material: new THREE.MeshBasicMaterial({ map: marsTexture }),
    moon: [
      {
        name: "Demos",
        angle: 0,
        rotationalSpeed: 0.05,
        speed: 0.03,
        radius: 0.09,
        distance: 3.5,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
      {
        name: "Phobos",
        angle: 0,
        rotationalSpeed: 0.05,
        speed: 0.03,
        radius: 0.1,
        distance: 6,
        material: new THREE.MeshBasicMaterial({ map: haumeaTexture }),
      },
    ],
  },
  {
    name: "Jupiter",
    angle: 0,
    rotationalSpeed: 0.05,
    speed: 0.06,
    radius: 7.2,
    distance: 145,
    material: new THREE.MeshBasicMaterial({ map: jupiterTexture }),
    moon: [
      {
        name: "Moon 1",
        angle: 0,
        rotationalSpeed: 0.05,
        speed: 0.036,
        radius: 0.25,
        distance: 12,
        material: new THREE.MeshBasicMaterial({ map: mercuryTexture }),
      },
      {
        name: "Moon 2",
        angle: 0,
        rotationalSpeed: 0.06,
        speed: 0.053,
        radius: 0.85,
        distance: 14,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
      {
        name: "Moon 3",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.043,
        radius: 0.55,
        distance: 16,
        material: new THREE.MeshBasicMaterial({ map: erisTexture }),
      },
    ],
  },
  {
    name: "Saturn",
    angle: 0,
    rotationalSpeed: 0.05,
    speed: 0.03,
    radius: 6.5,
    distance: 215,
    material: new THREE.MeshBasicMaterial({ map: saturnTexture }),
    ring: {
      innerRadius: 2.5,
      outerRadius: 3.8,
      texture: saturnRingTexture,
    },
    moon: [
      {
        name: "Moon 1",
        angle: 0,
        rotationalSpeed: 0.05,
        speed: 0.036,
        radius: 0.25,
        distance: 12,
        material: new THREE.MeshBasicMaterial({ map: mercuryTexture }),
      },
      {
        name: "Moon 2",
        angle: 0,
        rotationalSpeed: 0.06,
        speed: 0.053,
        radius: 0.85,
        distance: 14,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
      {
        name: "Moon 3",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.043,
        radius: 0.55,
        distance: 16,
        material: new THREE.MeshBasicMaterial({ map: erisTexture }),
      },
      {
        name: "Moon 4",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.0063,
        radius: 0.5,
        distance: 20,
        material: new THREE.MeshBasicMaterial({ map: haumeaTexture }),
      },
    ],
  },
  {
    name: "Uranus",
    angle: 0,
    rotationalSpeed: 0.025,
    speed: 0.04,
    radius: 5,
    distance: 280,
    material: new THREE.MeshBasicMaterial({ map: uranusTexture }),
    moon: [
      {
        name: "Moon 1",
        angle: 0,
        rotationalSpeed: 0.065,
        speed: 0.036,
        radius: 0.25,
        distance: 7,
        material: new THREE.MeshBasicMaterial({ map: mercuryTexture }),
      },
      {
        name: "Moon 2",
        angle: 0,
        rotationalSpeed: 0.05,
        speed: 0.053,
        radius: 0.85,
        distance: 10,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
    ],
  },
  {
    name: "Neptune",
    angle: 0,
    rotationalSpeed: 0.005,
    speed: 0.03,
    radius: 5.5,
    material: new THREE.MeshBasicMaterial({ map: neptuneTexture }),
    distance: 320,
    moon: [
      {
        name: "Moon 1",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.036,
        radius: 0.25,
        distance: 10,
        material: new THREE.MeshBasicMaterial({ map: mercuryTexture }),
      },
      {
        name: "Moon 2",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.053,
        radius: 0.85,
        distance: 12,
        material: new THREE.MeshBasicMaterial({ map: makemakeTexture }),
      },
      {
        name: "Moon 3",
        angle: 0,
        rotationalSpeed: 0.025,
        speed: 0.053,
        radius: 0.65,
        distance: 16,
        material: new THREE.MeshBasicMaterial({ map: erisTexture }),
      },
    ],
  },
];
const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
planetsAndMoons.forEach((planet) => {
  const planetMesh = new THREE.Mesh(sphereGeometry, planet.material);
  planetMesh.scale.setScalar(planet.radius);
  scene.add(planetMesh);
  planet.mesh = planetMesh;

  if (planet.ring) {
    const ringGeometry = new THREE.RingGeometry(
      planet.ring.innerRadius,
      planet.ring.outerRadius,
      64,
    );
    const ringMaterial = new THREE.MeshStandardMaterial({
      map: planet.ring.texture,
      side: THREE.DoubleSide,
      transparent: true,
      roughness: 0.8,
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.rotation.x = Math.PI / 2;
    planetMesh.add(ringMesh);
  }

  planet.moon?.forEach((moon) => {
    const moonMesh = new THREE.Mesh(sphereGeometry, moon.material);
    moonMesh.scale.setScalar(moon.radius);
    scene.add(moonMesh);
    moon.mesh = moonMesh;
  });
});

// Step 3. Create Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.01,
  1000,
);

camera.position.z = 50;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);
controls.update();

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

window.onresize = function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

function animate() {
  sun.rotation.y += 0.01;
  planetsAndMoons.forEach((planet) => {
    planet.mesh.rotation.y += planet.rotationalSpeed;
    planet.angle += planet.speed;
    planet.mesh.position.x = Math.cos(planet.angle) * planet.distance;
    planet.mesh.position.z = Math.sin(planet.angle) * planet.distance;

    planet.moon?.forEach((moon) => {
      moon.mesh.rotation.y += moon.rotationalSpeed;
      moon.angle += moon.speed;
      moon.mesh.position.x =
        planet.mesh.position.x + Math.cos(moon.angle) * moon.distance;
      moon.mesh.position.z =
        planet.mesh.position.z + Math.sin(moon.angle) * moon.distance;
    });
  });
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();
