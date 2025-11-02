# Charter: Security - HTTPS/SSL Verification

Mission

- Investigate SSL/HTTPS certificate validation failures and environment trust issues reported by automated tests.

Scope

- Certificate chain, mixed content, TLS versions, and environment differences in test runner vs. local Chrome.
- Artifact: `test-results/KAN-3-security-Flipkart-Ho-469da--001-HTTPS-SSL-Verification-chromium/`

Setup (Chrome)

- Open site in Chrome and view DevTools > Security panel.
- Check Console for mixed content or certificate warnings.
- Use `chrome://net-internals/` or OS tools to verify certificate chain if needed.

Test ideas

- Visit the site and inspect the security panel to see certificate path and validity.
- Compare behavior in CI/test-runner environment vs. local Chrome.
- Check for intermediate certificate issues or host name mismatches.

Heuristics/Oracles

- No certificate warnings in Chrome Security panel for expected production hosts.
- Mixed content should be identified and documented.

Exit Criteria

- Provide a reproducible case showing certificate validation failure with screenshots and certificate chain details.
