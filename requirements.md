# Orbit IDE requirements

## Product

- Replace the previous Vintage Clothing Store application in the same repository with a new VS Code-inspired 3D IDE website.
- The first release is a polished interactive showcase/prototype rather than a real cloud compiler or collaboration backend.
- The interface should feel clean, spatial, premium, and human-designed — not overly AI-styled and not a wall of generic cards.

## Experience

- Show a dark desktop code workspace with a file explorer, editor tabs, editable code, terminal, extension browser, status bar, and a living 3D workspace.
- Support common IDE-like interactions: file switching, editable code, terminal commands, extension filtering, command palette, theme control, and 3D orbit/zoom.
- Represent broad language support with language-aware sample files and a language catalog in the extension browser.
- Motion must be visible by default: floating 3D panels drift continuously, with user-controlled camera orbit and zoom.

## Delivery

- Replace the old tracked application files while preserving the existing Git history.
- Push the new project to the connected GitHub repository's `main` branch.
- Build and smoke-test the app before deployment.
- Deploy the new static frontend to the existing Vercel project after the build and runtime checks pass.
