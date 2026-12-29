import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the quote block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const [quoteRow, authorRow] = [...block.children];

  if (quoteRow) {
    const cell = quoteRow.firstElementChild;
    if (cell) {
      const blockquote = document.createElement('blockquote');
      moveInstrumentation(cell, blockquote);
      while (cell.firstChild) blockquote.append(cell.firstChild);
      cell.replaceChildren(blockquote);
    }
    quoteRow.classList.add('quote-text');
  }

  if (authorRow) {
    authorRow.classList.add('quote-author');
  }
}
