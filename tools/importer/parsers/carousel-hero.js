/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-hero block
 *
 * Source: https://www.still.de/
 * Base Block: carousel
 *
 * Block Structure (from markdown example):
 * - Each row: image | heading + text + CTA link
 * - Multiple rows for multiple slides
 *
 * Source HTML Pattern (EXTRACTED from captured DOM):
 * <section class="content-stage-slideshow slick-initialized slick-slider slick-dotted">
 *   <article class="content-stage-slideshow__slide content-stage-slideshow__slide--image slick-slide">
 *     <div class="content-stage-slideshow__slide-img-wrap">
 *       <img src="..." alt="...">
 *     </div>
 *     <div class="content-stage-slideshow__slide-content">
 *       <div class="content-stage-slideshow__slide-content-inner">
 *         <h2 class="content-stage-slideshow__slide-headline">...</h2>
 *         <p class="content-stage-slideshow__slide-text">...</p>
 *         <a class="...">CTA</a>
 *       </div>
 *     </div>
 *   </article>
 * </section>
 *
 * Generated: 2026-02-22
 */
export default function parse(element, { document }) {
  const cells = [];

  // Select all non-cloned slides (slick-cloned are duplicates)
  // VALIDATED: Found article.content-stage-slideshow__slide in captured DOM
  const slides = element.querySelectorAll(
    'article.content-stage-slideshow__slide:not(.slick-cloned)',
  );

  slides.forEach((slide) => {
    // Extract image from slide
    // VALIDATED: Found .content-stage-slideshow__slide-img-wrap img in captured DOM
    const img = slide.querySelector('.content-stage-slideshow__slide-img-wrap img')
      || slide.querySelector('img');

    // Extract heading
    // VALIDATED: Found h2.content-stage-slideshow__slide-headline in captured DOM
    const heading = slide.querySelector('.content-stage-slideshow__slide-headline')
      || slide.querySelector('h2, h1, h3');

    // Extract description text
    // VALIDATED: Found p.content-stage-slideshow__slide-text in captured DOM
    const text = slide.querySelector('.content-stage-slideshow__slide-text')
      || slide.querySelector('p');

    // Extract CTA link
    // VALIDATED: Found a elements inside .content-stage-slideshow__slide-content-inner in captured DOM
    const cta = slide.querySelector('.content-stage-slideshow__slide-content-inner a')
      || slide.querySelector('a[href]');

    // Build image cell (column 1)
    const imageCell = document.createElement('div');
    if (img) {
      const clonedImg = img.cloneNode(true);
      imageCell.appendChild(clonedImg);
    }

    // Build content cell (column 2): heading + text + CTA
    const contentCell = document.createElement('div');
    if (heading) contentCell.appendChild(heading.cloneNode(true));
    if (text) contentCell.appendChild(text.cloneNode(true));
    if (cta) contentCell.appendChild(cta.cloneNode(true));

    // Each slide = one row with 2 columns: image | content
    cells.push([imageCell, contentCell]);
  });

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Carousel-Hero', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
