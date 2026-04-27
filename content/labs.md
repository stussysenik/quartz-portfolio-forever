---
title: Labs — WebGPU, WASM & Computer Vision Experiments
description: Sandboxed experiments in GPU compute, fluid dynamics, fractal mathematics, and real-time graphics.
cssclasses:
  - portfolio-page
---

> Sandboxed WebGPU/WASM experiments. Real-time compute shaders, physics simulations, and computer vision prototypes.

---

## Stable

### WGSL Raymarcher

**Status:** Stable · Memory Budget: 128MB

Real-time raymarched 3D scene entirely in WebGPU compute shaders. Includes SDF primitives, soft shadows, and ambient occlusion.

**Requirements:** WebGPU

**Tags:** raymarching · webgpu · sdf · compute

---

### GPU Particle System

**Status:** Stable · Memory Budget: 256MB

100,000+ particles with physics simulation running entirely on GPU compute. Includes attractor fields and collision detection.

**Requirements:** WebGPU · Shared Array Buffer

**Tags:** particles · physics · compute · simulation

---

### Audio Worklet Visualizer

**Status:** Stable · Memory Budget: 64MB

Real-time FFT analysis using Audio Worklet with GPU-accelerated visualization. Feed it any audio source.

**Requirements:** Audio Worklet · WebGL2

**Tags:** audio · fft · visualization · worklet

---

## Beta

### WASM Fluid Simulation

**Status:** Beta · Memory Budget: 384MB

Navier-Stokes fluid dynamics solver compiled from Rust to WebAssembly. Rendered with WebGL2 for maximum compatibility.

**Requirements:** WASM · WebGL2

**Tags:** fluid · physics · wasm · rust

---

## Experimental

### Mandelbrot Zoom

**Status:** Experimental · Memory Budget: 512MB

Infinite zoom into the Mandelbrot set with arbitrary precision arithmetic. Switch between GPU and CPU renderers.

**Requirements:** WebGPU

**Tags:** fractal · math · precision · compute

---

## Archived

### ASCII 3D Renderer

**Status:** Archived · Memory Budget: 32MB

Classic 3D objects rendered as ASCII art. Uses WebGL for actual rendering, then converts to text output.

**Requirements:** WebGL2

**Tags:** ascii · 3d · webgl · retro

---

## Experiment Status Distribution

```mermaid
pie
    title Labs by Status
    "Stable" : 3
    "Beta" : 1
    "Experimental" : 1
    "Archived" : 1
```

---

## Feature Requirements

| Feature             | Experiments Using It |
| ------------------- | -------------------- |
| WebGPU              | 3                    |
| WebGL2              | 3                    |
| WASM                | 1                    |
| Shared Array Buffer | 1                    |
| Audio Worklet       | 1                    |

---

> These labs represent my ongoing exploration of the browser as a high-performance compute platform. From [raymarched SDFs](#wgsl-raymarcher) to [GPU particle physics](#gpu-particle-system) to [WASM fluid dynamics](#wasm-fluid-simulation), each experiment tests the boundary of what's possible without leaving the browser.
