/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-teaser block
 *
 * Source: https://www.still.de/
 * Base Block: columns
 *
 * Block Structure (from markdown example):
 * - Single row: image | heading + text + CTA link
 *
 * Source HTML Patterns (EXTRACTED from captured DOM):
 *
 * Pattern 1 - Campaign Teaser:
 * <div class="content-campaign-teaser content-campaign-teaser--text-left content-element">
 *   <div class="content-campaign-teaser__img-wrap">
 *     <img src="..." alt="...">
 *   </div>
 *   <div class="content-campaign-teaser__body-wrap">
 *     <h3 class="content-campaign-teaser__body-headline h3-style">...</h3>
 *     <div class="content-campaign-teaser__body-text">...</div>
 *     <div class="content-campaign-teaser__btn-wrap">
 *       <a href="...">CTA</a>
 *     </div>
 *   </div>
 * </div>
 *
 * Pattern 2 - News Feed Item (via content-teaser-2):
 * <div class="content-teaser-2">
 *   <div class="content-teaser-2__img-wrap">
 *     <img src="..." alt="...">
 *   </div>
 *   <div class="content-teaser-2__body">
 *     <span class="news-feed__item-tag">date • category</span>
 *     <h3>title</h3>
 *     <p class="news-feed__item-text">excerpt</p>
 *     <a class="news-feed__item-link">Mehr lesen</a>
 *   </div>
 * </div>
 *
 * Generated: 2026-02-22
 */
export default function parse(element, { document }) {
  const cells = [];

  // Extract image - handles both campaign-teaser and news-feed patterns
  // VALIDATED: Found .content-campaign-teaser__img-wrap img and .content-teaser-2__img-wrap img
  const img = element.querySelector('.content-campaign-teaser__img-wrap img')
    || element.querySelector('.content-teaser-2__img-wrap img')
    || element.querySelector('[class*="img-wrap"] img')
    || element.querySelector('img');

  // Extract heading
  // VALIDATED: Found .content-campaign-teaser__body-headline (campaign) and h3 (news)
  const heading = element.querySelector('.content-campaign-teaser__body-headline')
    || element.querySelector('.content-teaser-2__body h3')
    || element.querySelector('h3, h2, h4');

  // Extract description text
  // VALIDATED: Found .content-campaign-teaser__body-text (campaign) and .news-feed__item-text (news)
  const text = element.querySelector('.content-campaign-teaser__body-text')
    || element.querySelector('.news-feed__item-text')
    || element.querySelector('[class*="body-text"]')
    || element.querySelector('p');

  // Extract CTA link
  // VALIDATED: Found .content-campaign-teaser__btn-wrap a (campaign) and .news-feed__item-link (news)
  const cta = element.querySelector('.content-campaign-teaser__btn-wrap a')
    || element.querySelector('.news-feed__item-link')
    || element.querySelector('a[href]:not([class*="img"])')
    || element.querySelector('a[href]');

  // Extract optional metadata (date/category for news items)
  // VALIDATED: Found .news-feed__item-tag in captured DOM
  const meta = element.querySelector('.news-feed__item-tag');

  // Build image cell (column 1)
  const imageCell = document.createElement('div');
  if (img) {
    const clonedImg = img.cloneNode(true);
    imageCell.appendChild(clonedImg);
  }

  // Build content cell (column 2): optional meta + heading + text + CTA
  const contentCell = document.createElement('div');

  if (meta) {
    const metaText = document.createTextNode(meta.textContent.trim());
    contentCell.appendChild(metaText);
    contentCell.appendChild(document.createElement('br'));
  }

  if (heading) {
    const strong = document.createElement('strong');
    strong.textContent = heading.textContent.trim();
    contentCell.appendChild(strong);
  }

  if (text) {
    contentCell.appendChild(document.createElement('br'));
    const textNode = document.createTextNode(text.textContent.trim());
    contentCell.appendChild(textNode);
  }

  if (cta) {
    contentCell.appendChild(document.createElement('br'));
    const clonedCta = cta.cloneNode(true);
    contentCell.appendChild(clonedCta);
  }

  // Single row with 2 columns: image | content
  cells.push([imageCell, contentCell]);

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Columns-Teaser', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
