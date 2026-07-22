(async function() {
  const storeInfo = getStoreInfo();
  
  if (!storeInfo) {
    return {
      meta: { isShopifyStore: false }
    };
  }

  const flexyCheckout = detectFlexyCheckout();
  const flexyPass = detectFlexyPass();
  const flexyCart = detectFlexyCart();
  const disabledIntegrations = await detectDisabledIntegrations();
  const thirdPartyApps = detectThirdPartyApps();
  const storefrontFeatures = detectStorefrontFeatures();

  return {
    meta: {
      url: window.location.href,
      scannedAt: new Date().toISOString(),
      isShopifyStore: true,
      warnings: []
    },
    storeInfo,
    flexypeProducts: {
      checkout: flexyCheckout,
      flexyPass: flexyPass,
      flexyCart: flexyCart
    },
    disabledIntegrations,
    thirdPartyApps,
    storefrontFeatures
  };
})();
