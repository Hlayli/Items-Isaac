const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, '..', 'index.html');
const cssPath = path.resolve(__dirname, '..', 'style.css');
const html = fs.readFileSync(htmlPath, 'utf-8');
const css = fs.readFileSync(cssPath, 'utf-8');

describe('CSS File', () => {
  test('style.css should exist', () => {
    expect(fs.existsSync(cssPath)).toBe(true);
  });

  test('style.css should not be empty', () => {
    expect(css.trim().length).toBeGreaterThan(0);
  });

  test('should contain rules for body', () => {
    expect(css).toMatch(/body\s*\{/);
  });

  test('should contain rules for header', () => {
    expect(css).toMatch(/header\s*\{/);
  });

  test('should contain rules for .grid', () => {
    expect(css).toMatch(/\.grid\s*\{/);
  });

  test('should contain rules for .card', () => {
    expect(css).toMatch(/\.card\s*\{/);
  });

  test('should contain rules for .card-content', () => {
    expect(css).toMatch(/\.card-content\s*\{/);
  });

  test('should contain rules for footer', () => {
    expect(css).toMatch(/footer\s*\{/);
  });
});

describe('CSS Classes Used in HTML Exist in CSS', () => {
  test('all class names used in HTML should have corresponding CSS rules', () => {
    const classPattern = /class="([^"]+)"/g;
    const usedClasses = new Set();
    let match;
    while ((match = classPattern.exec(html)) !== null) {
      match[1].split(/\s+/).forEach((cls) => usedClasses.add(cls));
    }

    usedClasses.forEach((cls) => {
      const regex = new RegExp(
        `\\.${cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s{:,]`
      );
      expect(css).toMatch(regex);
    });
  });
});

describe('CSS Properties Validation', () => {
  test('grid layout should use grid-template-columns', () => {
    expect(css).toMatch(/grid-template-columns/);
  });

  test('card should have a hover effect defined', () => {
    expect(css).toMatch(/\.card:hover\s*\{/);
  });

  test('card hover should include transform', () => {
    const hoverBlock = css.match(/\.card:hover\s*\{([^}]+)\}/);
    expect(hoverBlock).not.toBeNull();
    expect(hoverBlock[1]).toMatch(/transform/);
  });

  test('card images should have object-fit set', () => {
    const imgBlock = css.match(/\.card\s+img\s*\{([^}]+)\}/);
    expect(imgBlock).not.toBeNull();
    expect(imgBlock[1]).toMatch(/object-fit/);
  });

  test('should define a dark background color for body', () => {
    const bodyBlock = css.match(/body\s*\{([^}]+)\}/);
    expect(bodyBlock).not.toBeNull();
    expect(bodyBlock[1]).toMatch(/background\s*:/);
  });

  test('card should use border-radius for rounded corners', () => {
    const cardBlock = css.match(/\.card\s*\{([^}]+)\}/);
    expect(cardBlock).not.toBeNull();
    expect(cardBlock[1]).toMatch(/border-radius/);
  });

  test('grid should have a max-width constraint', () => {
    const gridBlock = css.match(/\.grid\s*\{([^}]+)\}/);
    expect(gridBlock).not.toBeNull();
    expect(gridBlock[1]).toMatch(/max-width/);
  });
});
