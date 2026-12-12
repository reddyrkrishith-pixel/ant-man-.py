# Orbit IDE architecture and design

## Selected direction

**Neon instrument panel:** a dark, quiet developer workstation with luminous edge traces and one restrained electric-lime signature accent. Probability 0.06.

Alternative styles considered: **graphite editorial desk** — warm neutral studio with paper-like code panes. Probability 0.05. **Prismatic developer cockpit** — saturated gradient surfaces and holographic depth. Probability 0.04.

## Design movement

Orbit IDE borrows from late-2000s industrial design, modern editor chrome, and astronomical instrumentation. It uses generous negative space, fine rules, smoked glass, and a single confident accent rather than a collection of novelty effects.

## Core principles

1. **Depth is useful:** the 3D layer communicates workspace state and responds to the pointer; it is not a background video.
2. **Quiet chrome:** panes are separated by hairline rules and tonal shifts instead of heavy cards and gradients.
3. **Text is the product:** readable monospace code, restrained labels, and clear states carry the interface.
4. **Motion earns its place:** slow drift, cursor blink, and focus transitions provide life without distracting from editing.

## Color philosophy

Almost-black blue graphite creates a calm work surface. Bone-white text is softer than pure white. Muted steel blue handles secondary structure. Electric lime is reserved for active state, build success, and the spatial orbit mark so it stays ownable.

## Layout paradigm

An offset instrument console: a narrow vertical tool spine, a wide editor plane, a slimmer spatial viewport, and a low terminal shelf. The viewport peels away from the editor rather than forming a centered marketing grid.

## Signature elements

- The orbital “O” mark and its slow rotating ring.
- Thin lime focus rails that appear only on active surfaces.
- A 3D floating code shard hovering above a wireframe floor.

## Interaction philosophy

Controls should feel like physical toggles in a real workstation. File names change the center surface, extension filters reveal capability instead of ads, and the 3D viewport can be grabbed and explored. No interaction is hidden behind an ornamental animation.

## Animation

The scene drifts on a 7–10 second loop with small independent rotations. UI transitions use 160–260ms ease-out curves. Cursor blinking and terminal output are subtle. Respect `prefers-reduced-motion` by stopping the scene drift while preserving camera controls.

## Typography system

Use Inter/system sans for interface labels and IBM Plex Mono/system monospace for code, metadata, and telemetry. Headlines are compact, medium-weight, and sentence case; labels are uppercase only for small instrument readouts.

## Brand essence

Orbit IDE is a tactile spatial workspace for developers who want their tools to feel as considered as their code. Personality: precise, composed, curious.

## Brand voice

Short, direct, quietly confident. Example lines: “Make the surface yours.” and “Every language. One orbit.”

## Wordmark and logo

A compact O-shaped orbit with a single offset lime node, paired with the wordmark `ORBIT / IDE` in a wide mono face.

## Signature brand color

Orbit Lime `#c8ff35` — an instrument-green that is bright enough to read as an active signal but not loud enough to become a gaming neon.

## Architecture

Static Vite + React + TypeScript frontend. React state powers editor, terminal, extensions, and command palette interactions. React Three Fiber/Three.js powers the self-contained spatial viewport. No network API or database is required for the first release, which avoids the previous deployment mismatch where the frontend expected an Express/tRPC backend on Vercel. Vite outputs to `dist/public` to match the existing Vercel project configuration.
