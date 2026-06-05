const fs = require('fs');
const path = require('path');
const { parse } = require('node-html-parser');

const htmlPath = path.resolve(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf-8');

let root;

beforeAll(() => {
  root = parse(html);
});

describe('HTML Document Structure', () => {
  test('should have correct doctype declaration', () => {
    expect(html).toMatch(/<!DOCTYPE html>/i);
  });

  test('should have lang attribute set to ru', () => {
    const htmlEl = root.querySelector('html');
    expect(htmlEl).not.toBeNull();
    expect(htmlEl.getAttribute('lang')).toBe('ru');
  });

  test('should have a charset meta tag set to UTF-8', () => {
    const meta = root.querySelector('meta[charset]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('charset')).toBe('UTF-8');
  });

  test('should have a title element with content', () => {
    const title = root.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.text.length).toBeGreaterThan(0);
  });

  test('should link to style.css stylesheet', () => {
    const link = root.querySelector('link[rel="stylesheet"]');
    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('style.css');
  });

  test('should have a header with an h1', () => {
    const header = root.querySelector('header');
    expect(header).not.toBeNull();
    const h1 = header.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1.text.length).toBeGreaterThan(0);
  });

  test('should have a footer element', () => {
    const footer = root.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(footer.text.trim().length).toBeGreaterThan(0);
  });

  test('should have a grid container div', () => {
    const grid = root.querySelector('.grid');
    expect(grid).not.toBeNull();
  });
});

describe('Item Cards Structure', () => {
  let cards;

  beforeAll(() => {
    cards = root.querySelectorAll('.card');
  });

  test('should have at least 10 item cards', () => {
    expect(cards.length).toBeGreaterThanOrEqual(10);
  });

  test('each card should contain an image element', () => {
    cards.forEach((card) => {
      const img = card.querySelector('img');
      expect(img).not.toBeNull();
    });
  });

  test('each card should have a card-content section', () => {
    cards.forEach((card) => {
      const content = card.querySelector('.card-content');
      expect(content).not.toBeNull();
    });
  });

  test('each card-content should have an h2 heading', () => {
    cards.forEach((card) => {
      const h2 = card.querySelector('.card-content h2');
      expect(h2).not.toBeNull();
      expect(h2.text.length).toBeGreaterThan(0);
    });
  });

  test('each card-content should have a paragraph description', () => {
    cards.forEach((card) => {
      const p = card.querySelector('.card-content p');
      expect(p).not.toBeNull();
      expect(p.text.trim().length).toBeGreaterThan(0);
    });
  });

  test('all card h2 headings should be unique', () => {
    const headings = cards.map(
      (card) => card.querySelector('.card-content h2').text
    );
    const unique = new Set(headings);
    expect(unique.size).toBe(headings.length);
  });
});
