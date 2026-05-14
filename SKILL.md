---
name: vision-financiera-mx-design
description: Use this skill to generate well-branded interfaces and assets for Visión Financiera Mx (asesoría intermediaria de seguros), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files (`ICONOGRAPHY.md`, `colors_and_type.css`, `assets/`, `ui_kits/website/`, `preview/`).

This is the design system for **Visión Financiera Mx** — a Mexican insurance advisory practice. Brand DNA: minimalist editorial (think Zara), warm and humane (think family advisor, not call center), in Spanish (tuteo, not usted). Five-color palette: ink, bone, olive (military green, brand primary), gold (accent), navy (depth). Typography: Cormorant Garamond display + Manrope body.

When creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Pull components and styles from `ui_kits/website/` and tokens from `colors_and_type.css`. If working on production code, you can copy assets and read the rules in `README.md` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions about audience and scope, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

### Key rules to enforce
- Spanish-language copy, tuteo, no false urgency, no emoji on-site.
- Sharp corners (radius 0) by default — pill only for the WhatsApp FAB and avatars.
- No gradients backgrounds, no shadows on cards (use hairlines), no AI-slop tropes.
- The 7 pillars (Justicia, Juicio, Equidad, Sabiduría, Prudencia, Inteligencia, Amor) are sacred — present them numbered, in serif display, on olive.
