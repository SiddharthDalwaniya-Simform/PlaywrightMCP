# Exploratory Testing Charters (Master)

Generated: November 2, 2025
Target browser: Google Chrome (stable). Use DevTools and Lighthouse where appropriate.

This master document links to focused charters for areas surfaced by recent automated failures. Each charter contains: mission, scope, setup (Chrome-specific), test ideas, heuristics, and exit criteria.

Charters created:

- Functional - Navigation and Menu: `functional-navigation.md`
- Functional - Interactions (banners, quick view, filters): `functional-interactions.md`
- Performance: `performance.md`
- Security: `security.md`
- UI & Visual: `ui.md`

How to use these charters

1. Open the charter file for the area you want to explore.
2. Use Chrome (desktop) and Chrome DevTools. For mobile-specific charters, use DevTools device emulation and set the UA and viewport accordingly.
3. Follow the mission and scope to guide your investigation. Record notes, observations, reproducible steps, and attach screenshots/video into the bug ticket or the local `artifacts/` folder.

Useful Chrome tools and settings

- DevTools > Network to capture slow resources and XHR timings.
- DevTools > Performance > Record for CPU and network profile.
- Lighthouse (in DevTools) for performance audits.
- Console and Security panels for JS errors and certificate issues.
- Device emulation for mobile/responsive testing (toggle device toolbar).

Reporting

For any interesting discovery, create a clear bug note with:
- Steps to reproduce
- Environment (Chrome version, OS)
- Screenshots/video
- Artifact path (place into `test-results/` or `artifacts/`)

---

Please open any charter file below to begin exploration.
