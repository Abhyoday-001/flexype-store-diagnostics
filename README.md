# FlexyPe Store Diagnostics

Chrome extension that scans the current Shopify tab and reports FlexyPe product status, disabled integrations, other installed apps, and storefront features. Built so FlexyPe Sales/Support don't have to dig through dev tools by hand.

## Setup

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked** and select this directory (`flexype-store-diagnostics`)

### Mock Config Server (Optional)

Runs a local server to test the configuration viewer feature.

```bash
cd mock-config-server
node server.js
```

## Detection Approach

The extension uses a weighted multi-signal scoring system to detect integrations. It evaluates DOM elements, `window` globals, and network resource timings. Signals are weighted by confidence; a score of 3 or higher indicates an active installation. See `SIGNALS.md` for the exact ground-truth signals extracted from the reference stores.

## Architectural Decisions

- **Permissions**: Uses `activeTab` and `scripting` to avoid broad `<all_urls>` requirements.
- **Execution**: The content script is injected into the `MAIN` world to access both the DOM and the page's `window` object (needed for Shopify and FlexyPe globals).
- **Tech Stack**: Vanilla JavaScript, HTML, and CSS (Manifest V3). No build step required.

## Known Limitations

- **Liquid Comments**: The extension detects disabled integrations in HTML comments (`<!-- -->`), disabled script tags, and CSS-hidden elements. However, Shopify Liquid comment blocks (`{% comment %}...{% endcomment %}`) are processed server-side and stripped before reaching the browser, making them undetectable client-side.
- **Unpublished Themes**: A store may have FlexyPe configured on a duplicated theme. If that theme is not live, this client-side inspector will report "Not Detected" because the integration does not exist on the viewed page.
- **Heuristic Features**: Third-party app and storefront feature detection relies on common heuristics (e.g., CDN domains, custom elements) rather than exhaustive API queries.
