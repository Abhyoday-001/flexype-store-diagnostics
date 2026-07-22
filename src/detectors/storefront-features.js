function detectStorefrontFeatures() {
  const features = {
    shopPay: false,
    dynamicCheckout: false,
    multiCurrency: false,
    cartType: 'Page', // Default
    predictiveSearch: false,
    subscriptions: false
  };

  // 1. Shop Pay & Dynamic Checkout
  if (document.querySelector('shop-pay-button')) {
    features.shopPay = true;
  }
  
  if (document.querySelector('.shopify-payment-button')) {
    features.dynamicCheckout = true;
  }

  // 2. Multi-currency
  const shopify = window.Shopify;
  if (shopify && shopify.currency) {
    if (shopify.currency.active !== shopify.currency.rate) { // Actually compare with base, but sometimes only active is available
       features.multiCurrency = true;
    }
  }
  if (document.querySelector('form[action*="/localization"]')) {
    features.multiCurrency = true;
  }

  // 3. Cart type
  // Heuristic: If there's an element looking like a cart drawer/popup
  if (document.querySelector('[id*="cart-drawer"], [class*="cart-drawer"], [id*="cart-popup"], [class*="cart-popup"]')) {
    features.cartType = 'Drawer/Popup';
  }

  // 4. Predictive search
  if (document.querySelector('predictive-search') || document.querySelector('[data-predictive-search]')) {
    features.predictiveSearch = true;
  }
  
  // Also check network requests for /search/suggest.json
  const resources = performance.getEntriesByType('resource');
  if (resources.some(r => r.name.includes('/search/suggest.json'))) {
    features.predictiveSearch = true;
  }

  // 5. Subscriptions
  if (document.querySelector('[name="selling_plan"], [data-selling-plan]')) {
    features.subscriptions = true;
  }

  return features;
}
