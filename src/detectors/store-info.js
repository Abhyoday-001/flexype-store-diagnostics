function getStoreInfo() {
  const shopify = window.Shopify;
  
  if (!shopify || !shopify.shop) {
    return null; // Not a Shopify store
  }

  const storeUrl = window.location.hostname;
  const shopifyDomain = shopify.shop;
  
  // Extract Shop Name
  let shopName = 'Unknown';
  const ogSiteName = document.querySelector('meta[property="og:site_name"]');
  if (ogSiteName && ogSiteName.content) {
    shopName = ogSiteName.content;
  } else {
    // Fallback 1: LD+JSON
    const ldJsons = document.querySelectorAll('script[type="application/ld+json"]');
    for (const script of ldJsons) {
      try {
        const data = JSON.parse(script.textContent);
        if (data && data['@type'] === 'Organization' && data.name) {
          shopName = data.name;
          break;
        }
      } catch (e) {
        // Ignore JSON parse errors
      }
    }
    // Fallback 2: Document title
    if (shopName === 'Unknown') {
      shopName = document.title;
    }
  }

  const currency = shopify.currency ? shopify.currency.active : 'Unknown';
  const country = shopify.country || 'Unknown';
  const locale = shopify.locale || document.documentElement.lang || 'Unknown';
  // Theme name: prefer schema_name (base theme) over name (merchant's custom label)
  const rawName = shopify.theme && typeof shopify.theme.name === 'string' ? shopify.theme.name.trim() : '';
  const schemaName = shopify.theme && typeof shopify.theme.schema_name === 'string' ? shopify.theme.schema_name.trim() : '';
  console.log('[FlexyPe Diagnostics] Raw theme.name:', rawName, '| theme.schema_name:', schemaName);

  let themeName = 'Unknown';
  if (schemaName) {
    // schema_name is the real base theme (e.g. "Dawn", "Prestige", "Jhango")
    themeName = rawName && rawName !== schemaName
      ? `${schemaName} ("${rawName}")`   // Show both: base theme + merchant label
      : schemaName;
  } else if (rawName) {
    themeName = rawName;
  }

  // Extract Current Page
  let currentPage = 'Unknown';
  if (window.ShopifyAnalytics && window.ShopifyAnalytics.meta && window.ShopifyAnalytics.meta.page) {
    currentPage = window.ShopifyAnalytics.meta.page.pageType || 'Unknown';
  } else {
    // Fallbacks for page type
    const path = window.location.pathname;
    if (path === '/') currentPage = 'index';
    else if (path.startsWith('/products/')) currentPage = 'product';
    else if (path.startsWith('/collections/')) currentPage = 'collection';
    else if (path.startsWith('/cart')) currentPage = 'cart';
    else {
      // Check body classes
      const templateClass = Array.from(document.body.classList).find(c => c.startsWith('template-'));
      if (templateClass) {
        currentPage = templateClass.replace('template-', '');
      }
    }
  }

  return {
    storeUrl,
    shopifyDomain,
    shopName,
    currency,
    country,
    locale,
    themeName,
    currentPage
  };
}
