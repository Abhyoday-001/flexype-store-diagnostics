// Relies on evaluateSignals and THIRD_PARTY_APPS being globally available
//

function detectThirdPartyApps() {
  const apps = [];
  const foundNames = new Set();
  const currentHost = window.location.hostname;

  // 1. Detect known apps using signal scoring
  const uniqueNames = [...new Set(THIRD_PARTY_APPS.map(a => a.name))];
  
  uniqueNames.forEach(appName => {
    const signals = THIRD_PARTY_APPS.filter(a => a.name === appName);
    const result = evaluateSignals(signals, null); // targetProduct is null because we filtered manually
    
    if (result.score > 0) {
      apps.push({
        name: appName,
        category: signals[0].category,
        confidence: result.score >= 3 ? 'High' : 'Low',
        matchedOn: result.signals.map(s => s.label).join(', ')
      });
      foundNames.add(appName);
    }
  });

  // 2. Generic detector for non-Shopify CDNs in script tags
  const scripts = document.querySelectorAll('script[src]');
  const ignoredDomains = [
    'cdn.shopify.com',
    'shopifycdn.com',
    currentHost,
    'static.flexype.in', // FlexyPe is already handled
    'grade.flexype.net'
  ];

  scripts.forEach(script => {
    try {
      const url = new URL(script.src);
      const host = url.hostname;
      
      const isIgnored = ignoredDomains.some(d => host.includes(d));
      
      if (!isIgnored) {
        // If we haven't already associated this domain with a known app
        const isKnown = THIRD_PARTY_APPS.some(a => a.type === 'scriptSrc' && host.includes(a.match));
        
        if (!isKnown) {
          const appName = `Unknown App (${host})`;
          if (!foundNames.has(appName)) {
            apps.push({
              name: host, // Surface the domain even if we can't name the app
              category: 'Unknown',
              confidence: 'N/A',
              matchedOn: null
            });
            foundNames.add(appName);
          }
        }
      }
    } catch(e) {
      // Ignore invalid URLs
    }
  });

  return apps;
}
