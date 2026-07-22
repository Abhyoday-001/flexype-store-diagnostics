function evaluateSignals(signalsDefinition, targetProduct = null) {
  let score = 0;
  const matchedSignals = [];
  let status = 'not-detected';

  const relevantSignals = targetProduct 
    ? signalsDefinition.filter(s => s.product === targetProduct)
    : signalsDefinition;

  const scripts = Array.from(document.querySelectorAll('script'));
  const outerHTML = document.documentElement.outerHTML;

  relevantSignals.forEach(signal => {
    let found = false;

    switch (signal.type) {
      case 'global':
        if (typeof window[signal.match] !== 'undefined') {
          found = true;
        }
        break;
      
      case 'scriptSrc':
        found = scripts.some(script => {
          const type = script.getAttribute('type');
          if (type === 'text/plain' || type === 'text/disabled-javascript' || type === 'text/template') return false;
          return script.src && script.src.includes(signal.match);
        });
        break;
      
      case 'resource':
        const resources = performance.getEntriesByType('resource');
        found = resources.some(r => r.name.includes(signal.match));
        break;
      
      case 'domId':
        if (document.getElementById(signal.match)) {
          found = true;
        }
        break;
      
      case 'domAttr':
        if (document.querySelector(`[${signal.match}]`)) {
          found = true;
        }
        break;
        
      case 'localStorage':
        try {
          if (localStorage.getItem(signal.match) !== null) {
            found = true;
          }
        } catch(e) {
          // Ignore access denied errors
        }
        break;
        
      case 'event':
        // We cannot reliably intercept past events here, so this relies on checking global states instead
        // Or if the script has registered a listener. For now, it's a weak fallback.
        break;
    }

    if (found) {
      score += signal.weight;
      matchedSignals.push({
        label: signal.label || signal.match,
        weight: signal.weight,
        detail: signal.type
      });
    }
  });

  if (score >= 3) {
    status = 'detected';
  } else if (score >= 1) {
    status = 'possibly-installed';
  }

  return { status, score, signals: matchedSignals };
}
