/**
 * build.js - Injects shared navbar & footer into all HTML pages.
 *
 * Usage:  node js/build.js
 *
 * Source of truth:
 *   components/navbar.html
 *   components/footer.html
 *
 * Edit those files, then re-run this script to update every page.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const navbar = fs.readFileSync(path.join(ROOT, 'components', 'navbar.html'), 'utf8').trim();
const footer = fs.readFileSync(path.join(ROOT, 'components', 'footer.html'), 'utf8').trim();

const pages = [
  'index.html',
  'services.html',
  'about.html',
  'testimonials.html',
  'contact.html'
];

/* Marker comments wrap the injected HTML so the script can find
   and replace it on subsequent runs. */
const NAVBAR_START = '<!-- COMPONENT:navbar -->';
const NAVBAR_END   = '<!-- /COMPONENT:navbar -->';
const FOOTER_START = '<!-- COMPONENT:footer -->';
const FOOTER_END   = '<!-- /COMPONENT:footer -->';

const navbarBlock = NAVBAR_START + '\n' + navbar + '\n  ' + NAVBAR_END;
const footerBlock = FOOTER_START + '\n' + footer + '\n  ' + FOOTER_END;

function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

const navbarBlockRe = new RegExp(esc(NAVBAR_START) + '[\\s\\S]*?' + esc(NAVBAR_END));
const footerBlockRe = new RegExp(esc(FOOTER_START) + '[\\s\\S]*?' + esc(FOOTER_END));

pages.forEach(function (page) {
  var filePath = path.join(ROOT, page);
  var html = fs.readFileSync(filePath, 'utf8');

  // Navbar: replace placeholder div OR existing marker block
  if (html.indexOf('<div id="navbar-placeholder"></div>') !== -1) {
    html = html.replace('<div id="navbar-placeholder"></div>', navbarBlock);
  } else if (html.indexOf(NAVBAR_START) !== -1) {
    html = html.replace(navbarBlockRe, navbarBlock);
  }

  // Footer: replace placeholder div OR existing marker block
  if (html.indexOf('<div id="footer-placeholder"></div>') !== -1) {
    html = html.replace('<div id="footer-placeholder"></div>', footerBlock);
  } else if (html.indexOf(FOOTER_START) !== -1) {
    html = html.replace(footerBlockRe, footerBlock);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log('  Built: ' + page);
});

console.log('\nDone. All pages updated with latest navbar & footer.');
