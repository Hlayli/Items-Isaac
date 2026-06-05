/**
 * Shared utilities for building item cards.
 *
 * Usage:
 *   renderCards(ITEMS, document.getElementById("items-grid"));
 */

/**
 * Create a single card DOM element from an item descriptor.
 *
 * @param {{ image: string, alt: string, title: string, description: string }} item
 * @returns {HTMLDivElement}
 */
function createCard(item) {
    var card = document.createElement("div");
    card.className = "card";

    var img = document.createElement("img");
    img.src = item.image;
    img.alt = item.alt;

    var content = document.createElement("div");
    content.className = "card-content";

    var heading = document.createElement("h2");
    heading.textContent = item.title;

    var paragraph = document.createElement("p");
    paragraph.innerHTML = item.description;

    content.appendChild(heading);
    content.appendChild(paragraph);
    card.appendChild(img);
    card.appendChild(content);

    return card;
}

/**
 * Render an array of items into the given container element.
 *
 * @param {Array<{ image: string, alt: string, title: string, description: string }>} items
 * @param {HTMLElement} container
 */
function renderCards(items, container) {
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
        fragment.appendChild(createCard(items[i]));
    }
    container.appendChild(fragment);
}
