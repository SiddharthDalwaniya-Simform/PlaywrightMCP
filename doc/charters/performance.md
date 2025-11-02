# Charter: Performance

Mission

- Investigate slow page load, Lighthouse score regressions, and API response latency observed in automated tests.

Scope

- Page load timings, network waterfall, large resources, render-blocking scripts, and API endpoints used on page load.
- Artifacts:
  - `test-results/KAN-3-performance-Flipkart-7b9d3--TC-PERF-001-Page-Load-Time-chromium/`
  - `test-results/KAN-3-performance-Flipkart-ca410-ighthouse-Performance-Score-chromium/`
  - `test-results/KAN-3-performance-Flipkart-e3cab--PERF-003-API-Response-Time-chromium/`

Setup (Chrome)

- Use Chrome DevTools > Network and Performance tabs.
- Run Lighthouse audits in DevTools (Desktop and Mobile perspectives).
- Optionally run Chrome tracing and HAR exports for deeper analysis.

Test ideas

- Run a cold load (clear cache) and record the full network waterfall.
- Use Performance panel to record a page load and look for long tasks and layout thrashing.
- Run Lighthouse to capture performance score deviations and prioritize large assets.
- For API latency: reproduce API calls using the Network panel and check server response times.

Heuristics/Oracles

- Page interactive time should be below the project's threshold (e.g., 5s desktop).
- No single resource should block render excessively; large JS bundles or blocking CSS should be flagged.

Exit Criteria

- Capture 2-3 traces showing consistent slowness or regressions.
- Provide prioritized list of candidate issues (e.g., large image, render-blocking script).
