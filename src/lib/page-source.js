async function fetchPristineHtml() {
  try {
    const response = await fetch(window.location.href);
    if (!response.ok) return '';
    return await response.text();
  } catch (error) {
    console.error("Failed to fetch pristine HTML:", error);
    return '';
  }
}

function getCurrentOuterHTML() {
  return document.documentElement.outerHTML;
}
