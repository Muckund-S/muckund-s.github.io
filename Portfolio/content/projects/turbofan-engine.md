---
title: Turbofan Engine 3D Model
subtitle: Rotatable model with a cutaway view
description: A 3D model of a turbofan engine that I created for fun, to learn more about the various components that make up a turbofan and how it functions.
category: Aerospace
summary: "A turbofan engine you can rotate and look inside, created for fun to learn about its components and how it functions."
order: 4.5
dates: Dec 2026
image: turbofan-exterior.jpg
model: turbofan.glb
tags: ["CAD", "Turbofan", "Propulsion", "Turbomachinery"]
---

## Why I made it

I created this for fun, and to learn more about the various components that make up a turbofan engine and how it functions.

<div class="fig-row">
<figure>
<img src="/img/turbofan-exterior.jpg" alt="Isometric view of the turbofan engine, showing the fan, the outer case and the exhaust" loading="lazy" />
<figcaption>Isometric view of the full engine.</figcaption>
</figure>
<figure>
<img src="/img/turbofan-section.jpg" alt="Section view of the turbofan engine, showing the fan, compressor, combustor, turbine and exhaust inside the casings" loading="lazy" />
<figcaption>Section view. Compressor blades are teal, fuel injectors are yellow and turbine blades are green.</figcaption>
</figure>
</div>

## How it functions

- **Fan:** pulls air in and pushes it back. Most of it goes around the core as bypass air, which makes most of the thrust in a high-bypass engine.
- **Compressor:** squeezes the air that enters the core. The model has five rotor stages, with fixed stator vanes between them that straighten the flow.
- **Combustor:** fuel injectors spray fuel into the compressed air, and burning it adds the energy that drives the engine.
- **Turbine:** five rotor stages take energy from the hot gas and turn the shaft that drives the compressor and the fan.
- **Exhaust:** the lobed mixer blends the hot core flow with the cooler bypass air before it leaves the engine.

In this model everything that spins shares one shaft. Most real turbofans use two or three, so the fan can turn slower than the core.
