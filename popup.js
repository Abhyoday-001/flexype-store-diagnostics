import { renderResults } from './src/ui/render-results.js';

// Get active tab and inject our diagnostic script in the MAIN world
async function initialize() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab || !tab.url.startsWith('http')) {
    showError("Cannot run on this page. Please navigate to a valid web page.");
    return;
  }

  try {
    // Inject and execute our diagnostic suite in the MAIN world to access window globals
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: 'MAIN',
      files: [
        'src/lib/known-signals.js',
        'src/lib/signal-scanner.js',
        'src/lib/page-source.js',
        'src/detectors/store-info.js',
        'src/detectors/flexy-checkout.js',
        'src/detectors/flexy-pass.js',
        'src/detectors/flexy-cart.js',
        'src/detectors/disabled-integrations.js',
        'src/detectors/third-party-apps.js',
        'src/detectors/storefront-features.js',
        'src/lib/run-diagnostics.js'
      ]
    });

    if (results && results[0] && results[0].result) {
      handleDiagnosticsResult(results[0].result);
    } else {
      showError("Failed to retrieve diagnostics data.");
    }
  } catch (error) {
    console.error("Diagnostics injection failed:", error);
    showError("Could not execute script. Please refresh the page and try again.");
  }
}

function handleDiagnosticsResult(data) {
  document.getElementById('loader').classList.add('hidden');
  
  if (!data.meta.isShopifyStore) {
    showError("This doesn't look like a Shopify store.");
    return;
  }

  document.getElementById('content-container').classList.remove('hidden');
  renderResults(data);
  setupConfigFetcher(data);
}

function showError(msg) {
  document.getElementById('loader').classList.add('hidden');
  const errorContainer = document.getElementById('error-container');
  errorContainer.classList.remove('hidden');
  document.getElementById('error-message').textContent = msg;
}

function setupConfigFetcher(data) {
  const btn = document.getElementById('fetch-config-btn');
  const configSection = document.getElementById('section-configuration');
  const loader = document.getElementById('config-loader');
  const resultsDiv = document.getElementById('config-results');

  // Check if any flexype products are detected
  const hasDetected = Object.values(data.flexypeProducts).some(p => p.status === 'detected');
  if (!hasDetected) {
    return; // Don't show config section if nothing is detected
  }
  
  configSection.classList.remove('hidden');
  
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    loader.classList.remove('hidden');
    resultsDiv.classList.add('hidden');
    resultsDiv.innerHTML = '';

    const domain = data.storeInfo.shopifyDomain || data.storeInfo.storeUrl;
    
    try {
      const res = await fetch(`http://localhost:4000/api/config?shop=${encodeURIComponent(domain)}`);
      if (!res.ok) throw new Error('Failed to fetch config');
      const configData = await res.json();
      
      resultsDiv.textContent = JSON.stringify(configData, null, 2);
    } catch (e) {
      resultsDiv.textContent = "Error fetching configuration. Is the mock server running?\n" + e.message;
    } finally {
      btn.disabled = false;
      loader.classList.remove('hidden');
      resultsDiv.classList.remove('hidden');
    }
  });
}

document.addEventListener('DOMContentLoaded', initialize);
