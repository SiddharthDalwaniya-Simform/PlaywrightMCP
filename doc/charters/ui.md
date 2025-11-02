# Charter: UI & Visual

Mission

- Investigate typography, cross-browser inconsistencies, image loading failures, and responsive layout issues.

Scope

- Typography differences, image placeholder behavior, cross-browser layout differences, and responsive/mobile regressions.
- Artifacts:
  - `test-results/KAN-3-ui-Flipkart-Home-Pag-0cc96--and-Typography-Consistency-chromium/`
  - `test-results/KAN-3-ui-Flipkart-Home-Pag-dcb69-Cross-Browser-Compatibility-chromium/`
  - `test-results/KAN-3-ui-Flipkart-Home-Pag-e5097-5-Image-Loading-and-Display-chromium/`
  - `test-results/KAN-3-ui-Flipkart-Home-Pag-f6e31--Responsive-Design---Mobile-chromium/`

Setup (Chrome)

- Use Chrome desktop and device emulation for mobile.
- Use the Rendering and Layers tools in DevTools to inspect paint and layout issues.

Test ideas

- Compare baseline screenshots with current renderings; use 2-3 viewport sizes.
- Inspect image network requests and naturalWidth to ensure proper loading.
- Check fonts loading and fallbacks for typography inconsistencies.
- Test cross-browser differences where feasible, but focus on Chrome-specific investigation first.

Heuristics/Oracles

- Visual differences beyond small pixel tolerances indicate potential issues.
- Images should load (naturalWidth > 0) within expected timeframe.

Exit Criteria

- Document at least one reproducible visual failure with supporting screenshots and environment details.
