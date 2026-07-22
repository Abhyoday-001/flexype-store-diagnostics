# FlexyPe Reference Store Investigation

This document details the signals discovered during the investigation of the two reference stores provided in the assignment brief. These findings form the ground-truth basis for the detection logic in this extension.

## Methodology
The investigation was performed by:
1. Fetching the raw HTML for both `aseemshakti.com` and `zouraofficial.com`.
2. Inspecting the page source for terms like "flexype", "cart", and "pass".
3. Diffing the two sites to determine which signals are generic/checkout-specific (present on both) versus product-specific (present only on zouraofficial.com, which runs all three products).

## Findings

### 1. FlexyPe Checkout
Since FlexyPe Checkout is the only product present on both reference stores, any signal found on *both* stores is attributed to the Checkout product.

| Signal | Type | Store(s) | Assigned Weight | Reasoning |
|---|---|---|---|---|
| `https://static.flexype.in/scripts/flexype-v2.min.js` | Script SRC | Both | 3 (Strong) | Dedicated FlexyPe script responsible for the core checkout experience. |
| `window.flexypeCheckoutFailed`, `window.flexypeCheckoutReady` | Global Variable | zouraofficial | 3 (Strong) | Explicit window globals controlling checkout state. |
| `window.flexypeRegion`, `window.flexypeMid` | Global Variable | aseemshakti | 3 (Strong) | Explicit window globals containing merchant information. |
| `flexype:checkout-ready`, `flexype:checkout-failed` | Events | zouraofficial | 2 (Medium) | Document events dispatched when checkout is ready or fails. |
| `https://grade.flexype.net/api/v1/metric` | Network / Fetch | aseemshakti | 2 (Medium) | Metrics reporting endpoint for FlexyPe. |

### 2. FlexyPass
FlexyPass is present only on `zouraofficial.com`. Searches for "pass" and "flexypass" revealed extensive configuration related to a consent flow, user accounts, and a sidebar/header widget.

| Signal | Type | Store(s) | Assigned Weight | Reasoning |
|---|---|---|---|---|
| `window.flexyPassActive`, `window.flexyPassUser`, `window.flexyPassConsent`, `window.flexyPassNewFlow`, `window.flexyPassAxentraConfig` | Global Variable | zouraofficial | 3 (Strong) | Core configuration objects for the FlexyPass feature. |
| `flexy-pass-sidebar-wrapper`, `flexy-pass-header-wrapper` | DOM ID / Attribute | zouraofficial | 2 (Medium) | Dedicated HTML containers injected into the DOM. |
| `shopify://apps/flexypass/blocks/app-embed/...` | HTML Comment | zouraofficial | 1 (Weak) | Identifies the Shopify app embed block being injected into the theme. |
| `flexy_pass_consent` | LocalStorage | zouraofficial | 1 (Weak) | Client-side state indicating user consent for the pass. |

### 3. FlexyCart
FlexyCart is present only on `zouraofficial.com`. Searches for "cart" near "flexype" revealed the cart drawer integration.

| Signal | Type | Store(s) | Assigned Weight | Reasoning |
|---|---|---|---|---|
| `window.FlexyPeCart` | Global Variable | zouraofficial | 3 (Strong) | Core global namespace for the cart configuration. |
| `flexype-cart-entry.min.js` | Script SRC | zouraofficial | 3 (Strong) | The primary script entrypoint for the FlexyCart feature loaded via Shopify CDN. |
