---
dates: Oct 2026 – Dec 2026
title: Helios M2 Raked Wingtip Study
subtitle: Waterloo Aerial Robotics Group
description: A wingtip-device study for the Helios M2 VTOL aircraft, followed by the design and 3D printing of the raked tip it recommended. The tips flew on the aircraft in December 2026.
category: Aerospace
summary: "Compared five wingtip devices, then designed and 3D-printed the raked tip that flew on the Helios M2 in December 2026."
role: "Study author and tip designer, Waterloo Aerial Robotics Group."
featured: true
order: 3
image: helios-cover.jpg
coverCenter: { x: 49.8, y: 49.9 }
problem:
  - Decide whether a wingtip device is worth adding to the Helios M2 VTOL aircraft.
  - Fit a GPS module inside the tip under a flush, removable lid.
approach:
  - Compared five tip shapes using induced-drag theory and XFLR5, then checked against wind-tunnel data.
  - Modeled a 131 mm raked tip in SolidWorks with a GPS bay and flush M3 lid.
  - 3D-printed it in PA6 nylon over several iterations.
result:
  - No tip changed wing drag by more than about 0.17 N (at most 4.8%) at cruise, so structure, printability and risk drove the choice.
  - The team accepted the raked tip, which had the lowest minimum drag in the NASA test and was the simplest to print.
  - Flew on the Helios M2 in December 2026.
metrics:
  - value: "≤ 4.8%"
    label: Change in wing drag, any tip
  - value: "5"
    label: Tip devices compared
  - value: "131 mm"
    label: Raked tip length
  - value: "Dec 2026"
    label: Flown on the aircraft
tags: ["SolidWorks", "XFLR5", "Aerodynamics", "3D Printing", "PA6 Nylon", "Design Study"]
---

## The study

The Helios M2 wing has a 2.42 m span, an aspect ratio of 8.5 and a NACA 4412 section, and flies at Re ≈ 300k. I compared a winglet, raked tip, Hoerner tip, rounded tip and endplate against the baseline wing.

- Modeled induced drag with CDi = CL² / (π·e·AR), assuming an Oswald efficiency of 0.9. It makes up 24% of wing drag at 7 kg and 39.5% at 10 kg.
- Charged each device for its added profile drag against CD0 = 0.01021 from XFLR5, and bounded every saving with a best case and a conservative case.
- Checked the estimates against NASA Langley wind-tunnel data (Lazos & Visser), University of São Paulo winglet tests and a CFD study.

At the cruise CL of 0.28–0.40, no device changed wing drag by more than about **0.17 N, or 4.8%**. Drag alone could not justify any of them, so I based the choice on structure, printability and risk.

## Raked tip design

I sized the tip from NASA rule-of-thumb ranges and modeled it in SolidWorks: 131 mm long, tapering from a 200 mm to a 90 mm chord, with 54° of leading-edge sweep. A bay inside holds a GPS module under a flush lid fastened with M3 screws.

<figure>
<img src="/img/helios-cad.jpg" alt="SolidWorks model of the raked wingtip with the outline of the flush GPS lid on its upper surface" loading="lazy" />
<figcaption>The raked tip in SolidWorks, with its flush GPS lid.</figcaption>
</figure>

## Printing and fit

I printed the tips in PA6 nylon, chosen for its toughness and flexibility, and refined them over several FDM iterations.

<div class="fig-row">
<figure>
<img src="/img/helios-wing-frame.jpg" alt="Helios M2 wing frame on its moulds, with a black printed raked tip at each end" loading="lazy" />
<figcaption>Printed PA6 tips on the Helios M2 wing frame.</figcaption>
</figure>
<figure>
<img src="/img/helios-tip-closeup.jpg" alt="Close-up of the printed tip and its flush GPS lid against the carbon-fiber wing skin" loading="lazy" />
<figcaption>The printed tip and GPS lid against the finished wing skin.</figcaption>
</figure>
</div>

## Flight

The Helios M2 flew with the raked tips in December 2026, including the transition to forward flight.

<figure>
<img src="/img/helios-flight.jpg" alt="Helios M2 just above the pavement during flight testing" loading="lazy" />
<figcaption>Helios M2 off the ground during flight testing, December 2026.</figcaption>
</figure>
