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
                position: sticky;
                top: 0;
                z-index: 1000;
            }

            .banner {
                display: flex;
                align-items: center;
                gap: clamp(0.5rem, 2vw, 1.5rem);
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

            .brand img,
            .project-brand {
                display: block;
                width: auto;
                max-width: min(160px, 30vw);
                max-height: 44px;
                object-fit: contain;
                background: transparent;
            }

            .project-brand {
                max-width: min(110px, 22vw);
            }

            .page-title {
                flex: 1 1 auto;
                min-width: 0;
                margin: 0;
                overflow: hidden;
                font: 600 1rem/1.3 system-ui, sans-serif;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .site-menu {
                flex: 0 0 auto;
                max-width: min(220px, 35vw);
                padding: 0.5rem 0.75rem;
                border: 1px solid #d1d5db;
                border-radius: 0.375rem;
                background: #ffffff;
                color: #111827;
                font: 500 0.95rem/1.3 system-ui, sans-serif;
            }

            .site-menu:focus-visible {
                outline: 2px solid #2563eb;
                outline-offset: 2px;
            }

            @media (max-width: 480px) {
                .banner {
                    gap: 0.5rem;
                    min-height: 64px;
                    padding: 0.5rem 0.75rem;
                }

                .brand img,
                .project-brand {
                    max-height: 36px;
                }

                .brand img {
                    max-width: min(110px, 22vw);
                }

                .page-title {
                    font-size: 0.875rem;
                }

                .site-menu {
                    max-width: 30vw;
                    padding: 0.4rem;
                    font-size: 0.8rem;
                }
            }
        `;

        const header = document.createElement('header');
        header.className = 'banner';

        const brand = document.createElement('a');
        brand.className = 'brand';
        brand.href = 'https://warrenwoodhouse.github.io/';
        brand.setAttribute('aria-label', 'Warren Woodhouse homepage');

        const logo = document.createElement('img');
        logo.src = 'https://warrenwoodhouse.github.io/header/logo.png';
        logo.alt = 'Warren Woodhouse';
        brand.append(logo);

        const brandName = this.getAttribute('data-brand')?.trim();
        const brandSlug = brandName?.toLowerCase().replace(/[^a-z0-9-]/g, '');
        if (brandName && brandSlug) {
            const projectLogo = document.createElement('img');
            projectLogo.className = 'project-brand';
            projectLogo.src = `https://warrenwoodhouse.github.io/header/logos/logos-${brandSlug}.png`;
            projectLogo.alt = `${brandName} logo`;
            header.append(projectLogo);
        }

        const title = document.createElement('h1');
        title.className = 'page-title';
        title.textContent = this.getAttribute('title')?.trim() || document.title.trim() || 'Untitled page';

        const nav = document.createElement('nav');
        nav.setAttribute('aria-label', 'Creations');

        const siteMenu = document.createElement('select');
        siteMenu.className = 'site-menu';
        siteMenu.setAttribute('aria-label', 'Choose a creation');
        siteMenu.add(new Option('Loading creations…', ''));
        siteMenu.disabled = true;
        siteMenu.addEventListener('change', () => {
            if (siteMenu.value) {
                window.location.assign(siteMenu.value);
            }
        });
        nav.append(siteMenu);

        brand.append(logo);
        header.prepend(brand);
        header.append(title, nav);
        this.shadowRoot.replaceChildren(style, header);

        this.loadCreations(siteMenu);
    }

    async loadCreations(siteMenu) {
        const homepageUrl = 'https://warrenwoodhouse.github.io/';

        try {
            const response = await fetch(homepageUrl, { cache: 'no-cache' });
            if (!response.ok) {
                throw new Error(`Homepage request failed with status ${response.status}`);
            }

            const homepage = new DOMParser().parseFromString(await response.text(), 'text/html');
            const creationsHeading = homepage.querySelector('#creations');
            const creationsSection = creationsHeading?.closest('section');
            const links = creationsSection?.querySelectorAll('ul a[href]');
            if (!links?.length) {
                throw new Error('No creation links were found in the homepage #creations section');
            }

            siteMenu.replaceChildren(new Option('Choose a creation…', ''));
            for (const link of links) {
                const label = link.textContent.trim();
                if (label) {
                    siteMenu.add(new Option(label, new URL(link.getAttribute('href'), homepageUrl).href));
                }
            }
            siteMenu.disabled = siteMenu.options.length < 2;
        } catch (error) {
            siteMenu.replaceChildren(new Option('Creations unavailable', ''));
            siteMenu.disabled = true;
            console.error('Unable to load the homepage Creations list for the site header.', error);
        }
    }
}

if (!customElements.get('site-header')) {
    customElements.define('site-header', SiteHeader);
}
