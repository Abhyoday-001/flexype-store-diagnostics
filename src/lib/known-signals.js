/**
 * Ground-truth signals discovered from the reference stores.
 * Easy to update without modifying detection logic.
 */
var FLEXY_SIGNALS = [
  // Checkout
  { product: 'checkout', type: 'scriptSrc', match: 'static.flexype.in/scripts/flexype-v2.min.js', weight: 3, label: 'FlexyPe V2 Script' },
  { product: 'checkout', type: 'global', match: 'flexypeRegion', weight: 3, label: 'window.flexypeRegion' },
  { product: 'checkout', type: 'global', match: 'flexypeMid', weight: 3, label: 'window.flexypeMid' },
  { product: 'checkout', type: 'global', match: 'flexypeCheckoutFailed', weight: 3, label: 'window.flexypeCheckoutFailed' },
  { product: 'checkout', type: 'global', match: 'flexypeCheckoutReady', weight: 3, label: 'window.flexypeCheckoutReady' },
  { product: 'checkout', type: 'resource', match: 'grade.flexype.net/api/v1/metric', weight: 2, label: 'API Call (grade.flexype.net/api/v1/metric)' },
  { product: 'checkout', type: 'event', match: 'flexype:checkout-ready', weight: 2, label: 'Event: flexype:checkout-ready' },
  { product: 'checkout', type: 'event', match: 'flexype:checkout-failed', weight: 2, label: 'Event: flexype:checkout-failed' },

  // FlexyPass
  { product: 'flexyPass', type: 'global', match: 'flexyPassActive', weight: 3, label: 'window.flexyPassActive' },
  { product: 'flexyPass', type: 'global', match: 'flexyPassUser', weight: 3, label: 'window.flexyPassUser' },
  { product: 'flexyPass', type: 'global', match: 'flexyPassConsent', weight: 3, label: 'window.flexyPassConsent' },
  { product: 'flexyPass', type: 'global', match: 'flexyPassNewFlow', weight: 3, label: 'window.flexyPassNewFlow' },
  { product: 'flexyPass', type: 'global', match: 'flexyPassAxentraConfig', weight: 3, label: 'window.flexyPassAxentraConfig' },
  { product: 'flexyPass', type: 'domId', match: 'flexy-pass-sidebar-wrapper', weight: 2, label: 'Sidebar Wrapper' },
  { product: 'flexyPass', type: 'domId', match: 'flexy-pass-header-wrapper', weight: 2, label: 'Header Wrapper' },
  { product: 'flexyPass', type: 'domAttr', match: 'data-flexy-pass', weight: 2, label: 'data-flexy-pass' },
  { product: 'flexyPass', type: 'localStorage', match: 'flexy_pass_consent', weight: 1, label: 'Consent LocalStorage' },

  // FlexyCart
  { product: 'flexyCart', type: 'global', match: 'FlexyPeCart', weight: 3, label: 'window.FlexyPeCart' },
  { product: 'flexyCart', type: 'scriptSrc', match: 'flexype-cart-entry.min.js', weight: 3, label: 'Cart Entry Script' }
];

var THIRD_PARTY_APPS = [
  { name: 'Klaviyo', category: 'Marketing', type: 'global', match: 'klaviyo', weight: 3 },
  { name: 'Klaviyo', category: 'Marketing', type: 'scriptSrc', match: 'static.klaviyo.com', weight: 3 },
  { name: 'Judge.me', category: 'Reviews', type: 'global', match: 'jdgm', weight: 3 },
  { name: 'Judge.me', category: 'Reviews', type: 'scriptSrc', match: 'cdn.judge.me', weight: 3 },
  { name: 'Yotpo', category: 'Reviews', type: 'global', match: 'yotpo', weight: 3 },
  { name: 'Recharge', category: 'Subscriptions', type: 'global', match: 'Recharge', weight: 3 },
  { name: 'Recharge', category: 'Subscriptions', type: 'scriptSrc', match: 'static.rechargecdn.com', weight: 3 },
  { name: 'Gorgias', category: 'Support', type: 'scriptSrc', match: 'config.gorgias.chat', weight: 3 },
  { name: 'Google Tag Manager', category: 'Analytics', type: 'scriptSrc', match: 'www.googletagmanager.com', weight: 3 },
  { name: 'Meta Pixel', category: 'Marketing', type: 'scriptSrc', match: 'connect.facebook.net', weight: 3 },
  { name: 'Omnisend', category: 'Marketing', type: 'scriptSrc', match: 'omnisnippet1.com', weight: 3 },
  { name: 'Microsoft Clarity', category: 'Analytics', type: 'scriptSrc', match: 'clarity.ms', weight: 3 },
  { name: 'Ads Agent', category: 'Marketing', type: 'scriptSrc', match: 'adsagentclientafd-b7hqhjdrf3fpeqh2.b01.azurefd.net', weight: 3 }
];
