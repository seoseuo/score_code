# Project instructions

- Before making any requested UI, layout, or interaction change, ask whether the target is the PC screen or the mobile screen. Ask every time, even when the request or prior context appears to imply a platform. Wait for the user's answer before changing files.
- Keep PC and mobile implementations scoped separately whenever practical. Do not change the other platform unless the user explicitly requests both.
- Review prior requests and current behavior before changing a shared component, state, or CSS rule. Check the other viewport for regressions whenever shared code must change.
- For Services, preserve the separate desktop and mobile implementations. Desktop starts with no previous products on the left, then shows passed products and wraps the product sequence; mobile shows the active product and supports cyclic swipe transitions. Only the desktop active product has a box; edge previews are half transparent.
- For Work, preserve the reverse transition: the previously departed card returns to the front while the rest shift back. Desktop uses the mouse wheel; mobile uses vertical dragging.
- For Archive, preserve the desktop and mobile wheel geometry independently. Mobile Animate rotates clockwise and Scroll supports dragging with inertia. Check actual motion, not just CSS values or successful builds.
- When a user supplies a visual reference, inspect the relevant desktop or mobile reference before changing layout or animation; compare the rendered result where feasible. Do not add unrelated effects.
- Keep single-screen mobile pages within the visible viewport; retain scrolling on pages with content that needs it, such as project details. Verify mobile interactions and mention when a real device or deployed site was not checked.
