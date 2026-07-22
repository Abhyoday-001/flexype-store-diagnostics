import { getStatusBadge } from './status-badge.js';

export function renderResults(data) {
  renderStoreInfo(data.storeInfo);
  renderFlexyPeProducts(data.flexypeProducts);
  renderDisabledIntegrations(data.disabledIntegrations);
  renderThirdPartyApps(data.thirdPartyApps);
  renderStorefrontFeatures(data.storefrontFeatures);
}

function renderStoreInfo(info) {
  document.getElementById('val-store-url').textContent = info.storeUrl || 'Unknown';
  document.getElementById('val-shopify-domain').textContent = info.shopifyDomain || 'Unknown';
  document.getElementById('val-shop-name').textContent = info.shopName || 'Unknown';
  document.getElementById('val-currency').textContent = info.currency || 'Unknown';
  document.getElementById('val-country').textContent = info.country || 'Unknown';
  document.getElementById('val-locale').textContent = info.locale || 'Unknown';
  document.getElementById('val-theme-name').textContent = info.themeName || 'Unknown';
  document.getElementById('val-current-page').textContent = info.currentPage || 'Unknown';
}

function renderFlexyPeProducts(products) {
  const container = document.getElementById('products-list');
  container.innerHTML = '';

  const productNames = {
    checkout: 'FlexyPe Checkout',
    flexyPass: 'FlexyPass',
    flexyCart: 'FlexyCart'
  };

  for (const [key, product] of Object.entries(products)) {
    const item = document.createElement('div');
    item.className = 'list-item';

    const main = document.createElement('div');
    main.className = 'item-main';
    
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = productNames[key] || key;

    const signalsText = product.signals.length > 0 
      ? `Matches: ${product.signals.map(s => s.label).join(', ')}`
      : 'No signals found';
    
    const detail = document.createElement('span');
    detail.className = 'item-detail';
    detail.textContent = signalsText;

    main.appendChild(title);
    main.appendChild(detail);

    item.appendChild(main);
    item.appendChild(getStatusBadge(product.status));
    
    container.appendChild(item);
  }
}

function renderDisabledIntegrations(integrations) {
  const container = document.getElementById('disabled-list');
  container.innerHTML = '';

  if (!integrations || integrations.length === 0) {
    container.innerHTML = '<div class="list-item"><span class="item-detail">No disabled integrations found.</span></div>';
    return;
  }

  integrations.forEach(integration => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.style.flexDirection = 'column';

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.width = '100%';

    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = integration.product || 'Unknown Product';

    header.appendChild(title);
    header.appendChild(getStatusBadge(integration.status || 'disabled'));

    const expl = document.createElement('span');
    expl.className = 'item-detail';
    expl.style.marginTop = '4px';
    expl.textContent = `Reason: ${integration.explanation}`;

    const snippetBox = document.createElement('div');
    snippetBox.className = 'snippet-box';
    snippetBox.textContent = integration.snippet;

    item.appendChild(header);
    item.appendChild(expl);
    item.appendChild(snippetBox);

    container.appendChild(item);
  });
}

function renderThirdPartyApps(apps) {
  const container = document.getElementById('apps-list');
  container.innerHTML = '';

  if (!apps || apps.length === 0) {
    container.innerHTML = '<div class="list-item"><span class="item-detail">No third-party apps detected.</span></div>';
    return;
  }

  apps.forEach(app => {
    const item = document.createElement('div');
    item.className = 'list-item';

    const main = document.createElement('div');
    main.className = 'item-main';
    
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = app.name;

    const detail = document.createElement('span');
    detail.className = 'item-detail';
    detail.textContent = app.matchedOn ? `Matched on: ${app.matchedOn}` : 'External domain';

    main.appendChild(title);
    main.appendChild(detail);

    const confBadge = document.createElement('span');
    confBadge.className = 'badge';
    confBadge.style.backgroundColor = '#6f42c1';
    confBadge.textContent = app.category || 'App';

    item.appendChild(main);
    item.appendChild(confBadge);

    container.appendChild(item);
  });
}

function renderStorefrontFeatures(features) {
  const container = document.getElementById('features-grid');
  container.innerHTML = '';

  const featureLabels = {
    shopPay: 'Shop Pay',
    dynamicCheckout: 'Dynamic Checkout',
    multiCurrency: 'Multi-Currency',
    cartType: 'Cart Type',
    predictiveSearch: 'Predictive Search',
    subscriptions: 'Subscriptions'
  };

  for (const [key, value] of Object.entries(features)) {
    const item = document.createElement('div');
    item.className = 'feature-item';

    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = featureLabels[key] || key;

    const val = document.createElement('span');
    val.className = 'value';
    
    if (typeof value === 'boolean') {
      val.textContent = value ? 'Present' : 'Not Detected';
      val.style.color = value ? 'var(--color-success)' : 'var(--color-text-light)';
    } else {
      val.textContent = value || 'Unknown';
    }

    item.appendChild(label);
    item.appendChild(val);
    container.appendChild(item);
  }
}
