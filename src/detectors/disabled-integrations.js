// Relies on fetchPristineHtml and getCurrentOuterHTML being globally available

async function detectDisabledIntegrations() {
  const disabled = [];
  
  // 1. Detect hidden containers in the DOM
  // We check for elements with known FlexyPe IDs or data attributes that are hidden
  const knownSelectors = [
    '#flexy-pass-sidebar-wrapper',
    '#flexy-pass-header-wrapper',
    '[data-flexy-pass]',
    '[id*="flexype"]',
    '[class*="flexype"]'
  ];

  knownSelectors.forEach(selector => {
    try {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return; // Ignore script/style tags (Bug 3)
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || el.getAttribute('aria-hidden') === 'true') {
          const elName = el.id || el.getAttribute('data-flexy-pass') ? `FlexyPe Element (#${el.id || el.tagName.toLowerCase()})` : `FlexyPe Element (<${el.tagName.toLowerCase()}>)`;
          disabled.push({
            product: elName,
            status: 'present-but-hidden',
            snippet: el.outerHTML.substring(0, 150) + (el.outerHTML.length > 150 ? '...' : ''),
            explanation: `Element is present in the DOM but CSS-hidden (display:none, visibility:hidden, or aria-hidden="true"). Likely conditionally shown (e.g. for logged-in members).`
          });
        }
      });
    } catch(e) {
      // Ignore invalid selectors
    }
  });

  // 2. Detect disabled script tags (type="text/plain" or "text/disabled-javascript")
  const scripts = document.querySelectorAll('script');
  scripts.forEach(script => {
    const type = script.getAttribute('type');
    const content = script.textContent || script.innerHTML;
    const src = script.src;
    
    const hasFlexype = (content && content.toLowerCase().includes('flexype')) || (src && src.toLowerCase().includes('flexype'));
    
    if (hasFlexype) {
      if (type === 'text/plain' || type === 'text/disabled-javascript' || type === 'text/template') {
        disabled.push({
          product: 'FlexyPe Script (Disabled Type)',
          snippet: script.outerHTML.substring(0, 150) + '...',
          explanation: `Script type is "${type}" preventing execution.`
        });
      } else if (content.match(/^\s*\/\/\s*window\.FlexyPe/i) || content.match(/\/\*[\s\S]*flexype[\s\S]*\*\//i)) {
        disabled.push({
          product: 'FlexyPe Script (Commented Out)',
          snippet: content.trim().substring(0, 150) + '...',
          explanation: `Found commented-out JavaScript.`
        });
      }
    }
  });

  // 3. Detect HTML comments in both pristine and current DOM
  const pristineHtml = await fetchPristineHtml();
  const currentHtml = getCurrentOuterHTML();
  
  // Extract all HTML comments
  const commentRegex = /<!--([\s\S]*?)-->/g;
  
  const processHtml = (htmlSource, contextLabel) => {
    if (!htmlSource) return;
    let match;
    while ((match = commentRegex.exec(htmlSource)) !== null) {
      const commentContent = match[1];
      if (commentContent.toLowerCase().includes('flexype')) {
        disabled.push({
          product: `FlexyPe HTML Comment (${contextLabel})`,
          snippet: `<!-- ${commentContent.trim().substring(0, 100)}... -->`,
          explanation: `Found inside an HTML comment.`
        });
      }
    }
  };

  processHtml(currentHtml, 'Current DOM');
  processHtml(pristineHtml, 'Pristine HTML');

  // Deduplicate by snippet to avoid showing the same comment from both current and pristine HTML
  const uniqueDisabled = disabled.filter((item, index, self) => 
    index === self.findIndex((t) => t.snippet === item.snippet)
  );

  return uniqueDisabled;
}
