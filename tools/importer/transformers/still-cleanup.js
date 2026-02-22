/* eslint-disable */
/* global WebImporter */

/**
 * Transformer for STILL website cleanup
 * Purpose: Remove non-content elements (cookie consent, chat widget, splash overlay, navigation, footer)
 * Applies to: www.still.de (all templates)
 * Generated: 2026-02-22
 *
 * SELECTORS EXTRACTED FROM:
 * - Captured DOM during migration workflow (cleaned.html)
 * - CSS classes identified: ccm-root (cookie), chat-consent-gate (chat), content-splash-teaser (overlay)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove cookie consent manager
    // EXTRACTED: Found <div id="ccm-root"> and <div class="ccm-control-panel"> in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '#ccm-root',
      '[id^="ccm-"]',
      '[class^="ccm-"]',
    ]);

    // Remove chat consent widget
    // EXTRACTED: Found <div class="chat-consent-gate chat-consent-gate--visible"> in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '[class*="chat-consent-gate"]',
    ]);

    // Remove splash teaser overlay (contact form modal)
    // EXTRACTED: Found <div class="content-splash-teaser__modal"> in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '[class*="content-splash-teaser"]',
    ]);

    // Remove header/navigation (handled by dedicated block)
    // EXTRACTED: Found header element in captured DOM
    WebImporter.DOMUtils.remove(element, [
      'header',
      'nav',
    ]);

    // Remove footer (handled by dedicated block)
    // EXTRACTED: Found footer element in captured DOM
    WebImporter.DOMUtils.remove(element, [
      'footer',
    ]);

    // Re-enable scrolling if cookie banner locks it
    if (element.style && element.style.overflow === 'hidden') {
      element.setAttribute('style', 'overflow: scroll;');
    }
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove remaining non-content elements
    WebImporter.DOMUtils.remove(element, [
      'noscript',
      'iframe',
      'link',
    ]);

    // Clean up slick-cloned carousel slides (duplicates created by Slick.js)
    // EXTRACTED: Found class="slick-cloned" on duplicated carousel slides in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '.slick-cloned',
    ]);
  }
}
