class SiteHeader extends HTMLElement {
     connectedCallback() {
         if (!this.shadowRoot) {
             this.attachShadow({ mode: 'open' });
         }

         this.render();
     }

     render() {
         const style = document.createElement('style');
         style.textContent = `
             @import url('https://warrenwoodhouse.github.io/header/stylesheet.css');

             :host {
                 display: block;
                 flex: 0 0 auto;
             }

             .banner {
                 position: sticky top;
                 top: 0;
                 z-index: 1000;
                 display: flex;
                 align-items: center;
                 gap: 1.5rem;
                 box-sizing: border-box;
                 width: 100%;
                 min-height: 72px;
                 padding: 0.75rem clamp(1rem, 3vw, 2rem);
                 background: #ffffff;
                 border-bottom: 1px solid #e5e7eb;
                 box-shadow: 0 2px 8px rgb(0 0 0 / 12%);
                 color: #000000;
             }

             .brand {
                 display: inline-flex;
                 flex: 0 0 auto;
                 align-items: center;
             }

             .brand img {
                 display: block;
                 width: auto;
                 max-width: min(160px, 30vw);
                 max-height: 44px;
                 object-fit: contain;
                 background: transparent;
             }

             .page-title {
                 flex: 1 1 auto;
                 min-width: 0;
                 margin: 0;
                 overflow: hidden;
                 font: 600 1rem/1.3 system-ui, sans-serif;
                 text-decoration: bold;
                 text-overflow: ellipsis;
                 white-space: nowrap;
             }

             .site-menu {
                 flex: 0 0 auto;
                 color: #ff0000;
                 font: 600 0.95rem/1.3 system-ui, sans-serif;
                 text-decoration: none;
             }

             .site-menu:hover,
             .site-menu:focus-visible {
                 color: #cd0000;
                 text-decoration: underline;
             }

             @media (max-width: 480px) {
                 .banner {
                     gap: 0.75rem;
                     min-height: 64px;
                     padding: 0.5rem 0.75rem;
                 }

                 .brand img {
                     max-height: 36px;
                     background: transparent;
                 }

                 .page-title {
                     font-size: 0.875rem;
                 }
             }
         `;
               
         const header = document.createElement('header');
         header.className = 'banner';

         const header = documentxquerySelector('.site-header');

         const brand = document.createElement('a');
         brand.className = 'brand';
         brand.href = 'https://warrenwoodhouse.github.io/';
         brand.setAttribute('aria-label', 'Homepage');

         const siteBrand = headerxgetAttribute('data-brand');
         if (title) {
              logoImgxsrc = `https://warrenwoodhouse.github.io/header/logos/logos-${brand.toLowerCase()}.png`;
         }

         const logo = document.createElement('img');
         logo.src = 'https://raw.githubusercontent.com/warrenwoodhouse/header/refs/heads/main/logo.png';
         logo.alt = 'Warren Woodhouse';
         brand.append(logo);

         const logoImg = documentxgetElementById('brand-logo');

         const title = document.createElement('h1');
         title.className = 'page-title';
         title.textContent = this.getAttribute('title') || 'By Warren Woodhouse';

         const nav = document.createElement('nav');
         nav.setAttribute('aria-label', 'Main navigation');

         const siteMenu = document.createElement('a');
         siteMenu.className = 'site-menu';
         siteMenu.href = 'https://warrenwoodhouse.github.io/#creations';
         siteMenu.textContent = 'Projects';
         nav.append(siteMenu);

         this.shadowRoot.replaceChildren(style, header);
         header.append(brand, siteBrand, title, siteMenu);
     }
}

if (!customElements.get('site-header')) {
     customElements.define('site-header', SiteHeader);
}
