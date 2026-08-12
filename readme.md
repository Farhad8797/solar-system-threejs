# 3D Solar System Simulation

An interactive, real-time 3D simulation of our solar system built using **Three.js** and **WebGL**. This project renders textured celestial bodies, custom trigonometric orbital paths, and smooth interactive camera navigation.

---

## Features

- **Interactive 3D Viewport:** Full 360 degree camera navigation (orbit, pan, zoom) powered by `OrbitControls`.
- **Trigonometric Orbital Mechanics:** Smooth circular planet and moon orbits calculated using trigonometric functions.
- **Custom Texture Mapping:** High-resolution planet maps with `sRGB` color space optimization for realistic rendering.
- **Textured Saturn Rings:** Double-sided `RingGeometry` parented directly to Saturn's mesh to maintain relative position during orbits.
- **Dynamic Scene Lighting:** Centralized `PointLight` source placed within the Sun to realistically illuminate surrounding planets and moons.
- **Responsive Viewport:** Auto-resizing canvas listener adjusting aspect ratio and projection matrix dynamically.

---

## Tech Stack

- **Three.js:** 3D WebGL library
- **JavaScript (ES6+):** Application logic and orbit calculations
- **Vite / HTML5 / CSS3:** Build tooling and viewport container

---

## Project Structure

```text
├── public/
│   └── textures/          # Planet, moon, and space textures (2K JPEGs/PNGs)
├── src/
│   ├── main.js            # Three.js scene setup, meshes, and animation loop
│   └── style.css          # Canvas layout styles
├── index.html             # Entry HTML document
└── package.json           # Project dependencies and scripts
```

## Getting started

---

### Clone the repo

```bash
git clone https://github.com/Farhad8797/solar-system-threejs
```

### Install the dependencies

```bash
npm install
```

### Start dev server

```bash
npm run dev
```

---

## Acknowledgements

Thanks to [Zero To Mastery](https://www.youtube.com/@ZeroToMastery) for his course : [Three.js 101 Crash Course: Beginner’s Guide to 3D Web Design (7 HOURS!)](https://www.youtube.com/watch?v=KM64t3pA4fs&t=23361s)
