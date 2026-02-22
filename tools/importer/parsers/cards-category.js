/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-category block
 *
 * Source: https://www.still.de/
 * Base Block: cards
 *
 * Block Structure (from markdown example):
 * - Each row: image | heading + text (linked heading)
 * - Multiple rows for multiple cards
 *
 * Source HTML Pattern (EXTRACTED from captured DOM):
 * <div class="content-category-teaser content-category-teaser--text-top content-element">
 *   <a href="...">
 *     <div class="content-category-teaser__img-wrap">
 *       <div class="content-category-teaser__img-box">
 *         <img src="..." alt="...">
 *       </div>
 *     </div>
 *     <div class="content-category-teaser__body">
 *       <h3 class="content-category-teaser__body-headline">...</h3>
 *       <p>...</p>
 *     </div>
 *   </a>
 * </div>
 *
 * Generated: 2026-02-22
 */
export default function parse(element, { document }) {
  const cells = [];

  // The element is a single category teaser card
  // VALIDATED: Found .content-category-teaser__img-box img in captured DOM
  const img = element.querySelector('.content-category-teaser__img-box img')
    || element.querySelector('.content-category-teaser__img-wrap img')
    || element.querySelector('img');

  // Extract the link wrapping the entire card
  // VALIDATED: Found a[href] as direct child of .content-category-teaser in captured DOM
  const link = element.querySelector(':scope > a[href]')
    || element.querySelector('a[href]');

  // Extract heading
  // VALIDATED: Found h3.content-category-teaser__body-headline in captured DOM
  const heading = element.querySelector('.content-category-teaser__body-headline')
    || element.querySelector('h3, h2, h4');

  // Extract description text
  // VALIDATED: Found p inside .content-category-teaser__body in captured DOM
  const text = element.querySelector('.content-category-teaser__body p')
    || element.querySelector('p');

  // Build image cell (column 1)
  const imageCell = document.createElement('div');
  if (img) {
    const clonedImg = img.cloneNode(true);
    imageCell.appendChild(clonedImg);
  }

  // Build content cell (column 2): linked heading + text
  const contentCell = document.createElement('div');

  if (heading && link) {
    // Create linked heading (bold link)
    const strong = document.createElement('strong');
    const a = document.createElement('a');
    a.href = link.href || link.getAttribute('href');
    a.textContent = heading.textContent.trim();
    strong.appendChild(a);
    contentCell.appendChild(strong);
  } else if (heading) {
    contentCell.appendChild(heading.cloneNode(true));
  }

  if (text) {
    const br = document.createElement('br');
    contentCell.appendChild(br);
    const textNode = document.createTextNode(text.textContent.trim());
    contentCell.appendChild(textNode);
  }

  // Single row with 2 columns: image | content
  cells.push([imageCell, contentCell]);

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Cards-Category', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
