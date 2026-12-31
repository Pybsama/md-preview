/**
 * Debounce function to limit how often a function is called
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Escape HTML for safe insertion into the DOM
 */
export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Calls `func` at most once every `limit` ms. A call that arrives while waiting runs at the end
 * of the wait, with the latest arguments, so the last call is never dropped.
 */
export function throttle(func, limit) {
  let waiting = false;
  let pendingArgs = null;
  const endWait = () => {
    if (!pendingArgs) {
      waiting = false;
      return;
    }
    const args = pendingArgs;
    pendingArgs = null;
    func(...args);
    setTimeout(endWait, limit);
  };
  return function executedFunction(...args) {
    if (waiting) {
      pendingArgs = args;
      return;
    }
    func(...args);
    waiting = true;
    setTimeout(endWait, limit);
  };
}

/**
 * Count lines in a string without allocating a split array
 */
export function countLines(text) {
  if (!text) return 1;
  let count = 1;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) count++;
  }
  return count;
}

export function cleanExportName(filename) {
  // Keep marks with their base. Removing a symbol like ❤️ must also
  // remove its invisible variation selector.
  const parts = String(filename).match(/[\p{L}\p{N}]\p{M}*|[_\s.-]+/gu);
  return parts?.join('').trim() || 'export';
}

export function slugifyFilename(filename) {
  return slugifyTitle(filename.replace(/\.[^.]+$/, ''));
}

export function slugifyTitle(title) {
  const slug = cleanExportName(title.toLowerCase()).replaceAll('.', '').replace(/\s+/g, '-');
  // Keep the limit without cutting a supplementary character in half.
  return [...slug].slice(0, 50).join('') || 'export';
}

// Chromium reports "macOS" in userAgentData and "MacIntel" in navigator.platform, and the two can
// disagree when the user agent is emulated, so any Apple signal counts.
const isApplePlatform = [navigator.userAgentData?.platform, navigator.platform].some((value) =>
  /mac|iphone|ipad/i.test(value ?? '')
);

/** Whether the platform's shortcut modifier (Cmd on Apple devices, Ctrl elsewhere) is held. */
export function hasShortcutModifier(event) {
  return isApplePlatform ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
}

/** Display form of a shortcut key for tooltips, such as "⌘O" or "Ctrl+O". */
export function formatShortcut(key) {
  return isApplePlatform ? `⌘${key}` : `Ctrl+${key}`;
}

/** Value for `aria-keyshortcuts`, such as "Meta+O" or "Control+O". */
export function ariaShortcut(key) {
  return `${isApplePlatform ? 'Meta' : 'Control'}+${key}`;
}
