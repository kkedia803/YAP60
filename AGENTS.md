# YAP60 implementation instructions

## Stack

- React, TypeScript and Vite
- Use the existing styling system and dependencies.
- Do not add dependencies without checking whether they are necessary.

## Design fidelity

- Treat the supplied Figma frames as the visual source of truth.
- Match typography, spacing, borders, colors, shadows and responsive behaviour.
- Do not introduce gradients, glassmorphism or generic landing-page styling.
- Preserve the editorial cyan, cream, black, lime, purple and pink direction.
- Build reusable components instead of duplicating each screen.
- Use exported Figma assets for icons and graphics.

## Interaction

- Flow: Home → Category → Topic → Prep → Speaking → Completion.
- Prep timer starts at 15 seconds.
- Speaking timer starts at 60 seconds.
- Timers must support pause, resume and restart.
- Use timestamps to prevent interval drift.
- Respect reduced-motion preferences.
- Sound must follow the user's mute setting.

## Verification

- Run the build and tests after implementation.
- Capture each screen at its exact Figma frame dimensions.
- Compare screenshots against Figma and correct visible differences.
- Verify desktop, tablet and mobile layouts.
- Do not finish with placeholders or non-functional controls.