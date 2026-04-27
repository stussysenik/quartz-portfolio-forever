---
title: Computer Vision — Research & Applications
description: Deep-dive into computer vision work spanning AR filters, camera monitoring systems, edge AI, and real-time graphics pipelines.
cssclasses:
  - portfolio-page
---

> From camera monitoring hardware to AR face filters to WebGPU compute shaders — a trajectory through visual computing.

---

## The Trajectory

My path into computer vision was not academic in the traditional sense. It began with **hardware** — translating technical documentation for AI/ML camera monitoring systems at [Dahua Technology](cv.md#dahua-technology). That exposure to edge AI deployment, chip technology, and real-time video pipelines sparked a self-directed deep dive into the field.

At [Cooper Union](cv.md#education), I dropped out junior year to focus on **deep learning, computer vision, and systems engineering**. Since then, the work has oscillated between creative applications (AR filters, generative visuals) and systems-level experiments (GPU compute, WASM pipelines).

---

## Applications

### AR Face Filters

Real-time facial landmark detection and WebGL compositing for interactive experiences.

- [Spinning Wheel AR Face Filter Lottery](works.md#spinning-wheel-ar-face-filter-lottery) — Gamified lottery using facial tracking
- [AR B-Boy Filter](works.md#ar-b-boy-filter) — Street-dance pose overlay via facial geometry

**Stack:** JavaScript · WebGL · ARKit · Facial Landmark Detection

---

### Camera Monitoring & Edge AI

B2B AI/ML camera monitoring systems and chip technology — my entry point into the field.

- [Dahua Technology](cv.md#dahua-technology) — Technical translation for 100+ attendees at AI/ML surveillance tech event
- Exposure to: edge inference, thermal imaging, chip-level acceleration

---

### Physics Visualization

Making abstract phenomena tangible through real-time graphics.

- [PH-213 — Electricity & Magnetism Viz](works.md#ph-213-electricity-current-and-magnetism-concepts-viz) — Interactive electromagnetic field simulation

**Stack:** Three.js · WebGL · Physics Simulation

---

## Research Experiments

### GPU Compute for Vision

| Experiment                                         | Description                                  | Status       |
| -------------------------------------------------- | -------------------------------------------- | ------------ |
| [WGSL Raymarcher](labs.md#wgsl-raymarcher)         | SDF-based scene rendering in compute shaders | Stable       |
| [GPU Particle System](labs.md#gpu-particle-system) | 100K+ particles with physics on GPU          | Stable       |
| [Mandelbrot Zoom](labs.md#mandelbrot-zoom)         | Arbitrary precision fractal exploration      | Experimental |

---

## The Pipeline Vision

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Capture   │────▶│   Detect    │────▶│   Render    │
│  (Camera)   │     │  (ML Model) │     │  (WebGPU)   │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
  Edge Inference      Facial Landmarks    Real-time SDF
  Thermal Imaging     Object Detection    Particle Systems
  Chip Acceleration   Scene Understanding Raymarched Scenes
```

---

## Skills in this Domain

| Skill                       | Level        | Context                                     |
| --------------------------- | ------------ | ------------------------------------------- |
| WebGL/Three.js              | Expert       | AR filters, physics viz, particle systems   |
| WebGPU Compute              | Advanced     | Raymarching, GPU physics, fractals          |
| ARKit/Face Tracking         | Proficient   | Face filters, real-time compositing         |
| Edge AI Deployment          | Familiar     | Camera monitoring, chip acceleration        |
| Deep Learning (Self-taught) | Intermediate | CV fundamentals, model architecture         |
| WASM/Rust                   | Intermediate | Fluid simulation, performance-critical code |

---

## Next Steps

1. **WebGPU-based real-time semantic segmentation** in the browser
2. **Neural radiance fields (NeRF)** for lightweight 3D scene reconstruction
3. **Edge-optimized object detection** for embedded camera systems
4. **Diffusion model integration** for generative AR experiences

---

> "The camera is a tool for seeing, not just recording. Computer vision is teaching machines to understand what they see."
