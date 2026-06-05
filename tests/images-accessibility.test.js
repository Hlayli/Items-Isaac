const fs = require('fs');
const path = require('path');
const { parse } = require('node-html-parser');

const htmlPath = path.resolve(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf-8');
const projectRoot = path.resolve(__dirname, '..');

let root;

beforeAll(() => {
  root = parse(html);
});

describe('Image References', () => {
  let images;

  beforeAll(() => {
    images = root.querySelectorAll('.card img');
  });

  test('all card images should reference files that exist on disk', () => {
    images.forEach((img) => {
      const src = img.getAttribute('src');
      const filePath = path.resolve(projectRoot, src);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });

  test('all image src attributes should point to the images directory', () => {
    images.forEach((img) => {
      const src = img.getAttribute('src');
      expect(src.startsWith('\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438/')).toBe(true);
    });
  });

  test('all image files should have .png extension', () => {
    images.forEach((img) => {
      const src = img.getAttribute('src');
      expect(src.endsWith('.png')).toBe(true);
    });
  });

  test('number of card images should match the number of cards', () => {
    const cards = root.querySelectorAll('.card');
    expect(images.length).toBe(cards.length);
  });
});

describe('Accessibility', () => {
  let images;

  beforeAll(() => {
    images = root.querySelectorAll('.card img');
  });

  test('every image should have a non-empty alt attribute', () => {
    images.forEach((img) => {
      const alt = img.getAttribute('alt');
      expect(alt).not.toBeNull();
      expect(alt.trim().length).toBeGreaterThan(0);
    });
  });

  test('alt text should be descriptive (not just a filename)', () => {
    images.forEach((img) => {
      const alt = img.getAttribute('alt');
      expect(alt).not.toMatch(/\.(png|jpg|gif|svg)$/i);
    });
  });

  test('the page should have exactly one h1 element', () => {
    const h1s = root.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('heading hierarchy should not skip levels (h1 -> h2)', () => {
    const headings = root.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const levels = headings.map((h) =>
      parseInt(h.tagName.replace('H', ''), 10)
    );
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    }
  });

  test('document should have a lang attribute', () => {
    const htmlEl = root.querySelector('html');
    expect(htmlEl.getAttribute('lang')).toBeTruthy();
  });
});
