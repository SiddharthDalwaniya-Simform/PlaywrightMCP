# Charter: Functional - Interactions (Banners, Quick View, Filters)

Mission

- Explore interaction issues around product banners, quick view modal, and filter/sort functionality.

Scope

- Product banners (click behavior), product quick view modals, filter and sort UI and their network interactions.
- Artifacts:
  - `test-results/KAN-3-functional-Flipkart--03d8b-U-005-Product-Banner-Clicks-chromium/`
  - `test-results/KAN-3-functional-Flipkart--a3a2b-C-FU-008-Product-Quick-View-chromium/`
  - `test-results/KAN-3-functional-Flipkart--c32af-007-Filter-and-Sort-Options-chromium/`

Setup (Chrome)

- Desktop Chrome with DevTools open.
- Monitor Network panel; filter to XHR/Fetch to ensure filters fire expected requests.
- Use 'Elements' to inspect clickable areas and z-index issues.

Test ideas

- Click banners repeatedly and observe navigation; check for JS errors in Console.
- Right-click > Inspect banner element to confirm click target and event listeners.
- Try synthetic slow network to cause timing differences.
- Click quick view on multiple products and observe whether modal appears; capture overlay/backdrop behavior.
- Use Network tab to verify filter API calls, and check responses for errors or slow responses.

Heuristics/Oracles

- Clicks should result in expected navigation/state change within Y seconds.
- Quick view should display modal and be dismissable.
- Filter/sort should result in an API call and updated product list.

Notes/Exit Criteria

- Provide reproducible steps for at least one failure per interaction type.
- Attach DOM snapshots and XHR logs for failing cases.
