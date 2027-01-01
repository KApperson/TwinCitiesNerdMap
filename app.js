// ========== CUSTOMIZATION BOUNDARY ==========
// Normal branding, city, filter, icon, pin, and tag changes belong in config.js.
// Store records belong in stores.csv.
// Sidebar text belongs in information.js.
// Changes below implement shared runtime behavior and normally do not need editing.
// ============================================

// App entry point. index.html loads config.js, information.js, Leaflet, and Papa Parse first.
// Startup is handled at the bottom by initializeApp().

// Runtime state and shared display helpers
let storesData = [];
let storeTagFields = [];
let storeFeatureFields = [];

// Built-in SVG fallbacks; configured PNG paths in SITE_CONFIG.filterIcons take precedence.
const filterIcons = {
    arcade: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12V8m0 4-3 2H7a3 3 0 0 0-3 3v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2a3 3 0 0 0-3-3h-2l-3-2Z"/><circle cx="12" cy="5.5" r="2.5"/><circle cx="8" cy="17" r=".8"/><circle cx="16" cy="17" r=".8"/></svg>',
    escaperoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17M3 21h18M9 21V7h6v14"/><circle cx="13" cy="14" r=".6"/></svg>',
    '3rdspace': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2h-4"/></svg>',
    bookstore: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1m0-14c2-2 5-2 9-1v14c-4-1-7-1-9 1m0-14v14"/></svg>',
    comics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h12v15H8zM5 6v15h12M2 9v12h12"/><path d="M11 7h6m-6 3h6m-9 3h6m-6 3h6"/></svg>',
    boardgames: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v6m0-5-6 4m6-4 6 4M6 12l4 4 2-3 2 3 4-4m-11 1-2 7m13-7 2 7"/></svg>',
    miniatures: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h4a3 3 0 0 1 3 3v11H9a3 3 0 0 1-3-3V5h8ZM6 9H3v7h6"/><path d="M6 9v3m3-3v2m3-2v3m3-3v2m3-2v3"/><circle cx="16" cy="14" r="2"/></svg>',
    playspace: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12v3H6zM8 10v11m8-11v11M2 13h3v4H2zm0-3v3m17 0h3v4h-3zm3-3v3"/></svg>',
    tcg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 8 10-4 5 12-10 4L4 8Zm4-4 10-2 4 12-4 1M8 11l5-2m-4 5 5-2"/></svg>',
    ttrpg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 7 3 3 7-4 8-6 2-6-2-4-8 3-7 7-3Z"/><path d="m5 5 7 6 7-6M2 12h20m-16 8 4-9 2 11 2-11 4 9"/></svg>',
    videogames: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l2 5H2l2-5Zm-2 5h20v10H2zM9 10v4h6v-4"/><path d="M7 16h.01m10 0h.01"/></svg>',
    toysandcollectables: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16v12H4zM2 5h20v4H2zM12 5v16m0-16c-5 0-5-5-2-5 2 0 2 3 2 5Zm0 0c5 0 5-5 2-5-2 0-2 3-2 5Z"/></svg>',
    foodinhouse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v7m-3-7v4a3 3 0 0 0 6 0V2M7 9v13m10-20v20m0-20c3 2 4 5 4 9h-4"/></svg>',
    outsidefood: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-2 13H6L4 8Zm-1 0 2-5h14l2 5M9 12v5m6-5v5"/></svg>',
    gamestores: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12a4 4 0 0 1 3.8 5l-1 4a2 2 0 0 1-3.2 1L14 15h-4l-3.6 3a2 2 0 0 1-3.2-1l-1-4A4 4 0 0 1 6 8Z"/><path d="M7 11v4m-2-2h4m7-1h.01m3 2h.01"/></svg>',
    default: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8v8H8z"/></svg>'
};

function formatTagLabel(field) {
    const configuredLabel = Object.entries(SITE_CONFIG.tags.labels)
        .find(([key]) => key.toLowerCase() === field.toLowerCase())?.[1];
    return configuredLabel || field
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .replace(/\b\w/g, character => character.toUpperCase());
}

function compareLabels(first, second) {
    return first.localeCompare(second, undefined, { sensitivity: 'base' });
}

function getStoreTagColor(field) {
    const pinColors = SITE_CONFIG.pins;
    const normalizedField = Object.keys(pinColors.categories)
        .find(key => key.toLowerCase() === field.toLowerCase());
    if (normalizedField) return pinColors.categories[normalizedField];

    const normalizedAdditional = Object.keys(pinColors.additional)
        .find(key => key.toLowerCase() === field.toLowerCase());
    if (normalizedAdditional) return pinColors.additional[normalizedAdditional];

    const normalizedSubcategory = Object.keys(pinColors.subcategories)
        .find(key => key.toLowerCase() === field.toLowerCase());
    if (normalizedSubcategory) return pinColors.subcategories[normalizedSubcategory];

    return pinColors.defaultColor;
}

function getTagTextColor(backgroundColor) {
    const hex = String(backgroundColor).replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(hex)) return SITE_CONFIG.palette.black;

    const red = parseInt(hex.slice(0, 2), 16);
    const green = parseInt(hex.slice(2, 4), 16);
    const blue = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
    return luminance > 0.62 ? SITE_CONFIG.palette.black : SITE_CONFIG.palette.white;
}

function getTagColorStyle(field) {
    const backgroundColor = getStoreTagColor(field);
    return ` style="background-color: ${escapeHtml(backgroundColor)}; color: ${getTagTextColor(backgroundColor)}"`;
}

function hasStoreTag(store, field) {
    return String(store[field] || '').trim().toUpperCase() === 'TRUE';
}

function getStorePinColor(store) {
    const pinColors = SITE_CONFIG.pins;
    const isConfiguredColor = color => typeof color === 'string' && color.trim() !== '';

    const selectedCategory = SITE_CONFIG.filters.categories.find(category =>
        hasStoreTag(store, category.field) &&
        document.querySelector(`#category-filters [data-category-field="${CSS.escape(category.field)}"]`)?.getAttribute('aria-pressed') === 'true'
    );
    if (selectedCategory) return pinColors.selectedColor;

    const selectedAdditional = SITE_CONFIG.filters.additional.fields.find(filter =>
        hasStoreTag(store, filter.field) &&
        document.querySelector(`#additional-filters [data-additional-field="${CSS.escape(filter.field)}"]`)?.getAttribute('aria-pressed') === 'true'
    );
    if (selectedAdditional) return pinColors.selectedColor;

    if (document.getElementById('filter-game-stores')?.getAttribute('aria-pressed') === 'true') {
        const recognizedFields = [
            ...SITE_CONFIG.filters.categories.map(category => category.field),
            ...SITE_CONFIG.filters.additional.fields.map(filter => filter.field),
            ...SITE_CONFIG.filters.gameStores.fields
        ];
        const isGameStore = !recognizedFields.some(field => hasStoreTag(store, field)) ||
            SITE_CONFIG.filters.gameStores.fields.some(field => hasStoreTag(store, field));
        const selectedFeature = storeFeatureFields.some(field =>
            hasStoreTag(store, field) &&
            document.querySelector(`#feature-filters [data-store-field="${CSS.escape(field)}"]`)?.getAttribute('aria-pressed') === 'true'
        );
        if (isGameStore && (selectedFeature || !document.querySelectorAll('#feature-filters [aria-pressed="true"]').length)) {
            return pinColors.gameStores;
        }
    }

    const configuredCategory = SITE_CONFIG.filters.categories
        .find(category => hasStoreTag(store, category.field) && isConfiguredColor(pinColors.categories[category.field]));

    if (configuredCategory) return pinColors.categories[configuredCategory.field];

    const configuredAdditionalFilter = SITE_CONFIG.filters.additional.fields
        .find(filter => hasStoreTag(store, filter.field) && isConfiguredColor(pinColors.additional[filter.field]));

    if (configuredAdditionalFilter) return pinColors.additional[configuredAdditionalFilter.field];

    const configuredSubcategory = storeFeatureFields
        .find(field => hasStoreTag(store, field) && isConfiguredColor(pinColors.subcategories[field]));

    if (configuredSubcategory) return pinColors.subcategories[configuredSubcategory];
    if (isConfiguredColor(pinColors.gameStores)) return pinColors.gameStores;
    return pinColors.defaultColor;
}

function getConfiguredFilterIcon(field) {
    const iconKey = String(field).toLowerCase();
    const iconGroups = [
        SITE_CONFIG.filterIcons.primaryCategories,
        SITE_CONFIG.filterIcons.foodOptions,
        SITE_CONFIG.filterIcons.gameStores,
        SITE_CONFIG.filterIcons.subcategories
    ];

    for (const group of iconGroups) {
        const match = Object.entries(group || {}).find(([key]) => key.toLowerCase() === iconKey);
        if (match?.[1]) return match[1];
    }
    return SITE_CONFIG.filterIcons.default;
}

function getFilterPinColor(field, group) {
    const pinColors = SITE_CONFIG.pins;
    if (group === 'category' && pinColors.categories[field]) return pinColors.categories[field];
    if (group === 'additional' && pinColors.additional[field]) return pinColors.additional[field];
    if (group === 'subcategory') {
        return pinColors.subcategories[field] || pinColors.gameStores || pinColors.defaultColor;
    }
    if (group === 'gameStores') return pinColors.gameStores || pinColors.defaultColor;
    return pinColors.defaultColor;
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function getSafeHttpUrl(value) {
    const url = String(value ?? '').trim();
    if (!url) return '';

    try {
        const resolvedUrl = new URL(url, document.baseURI);
        return ['http:', 'https:'].includes(resolvedUrl.protocol) ? url : '';
    } catch {
        return '';
    }
}

function createStorePinSvg(pinColor) {
    return `<svg viewBox="0 0 25 41" aria-hidden="true"><path d="M12.5 1C6.2 1 1 6.2 1 12.5c0 8.2 11.5 27 11.5 27s11.5-18.8 11.5-27C24 6.2 18.8 1 12.5 1Z" fill="${escapeHtml(pinColor)}" stroke="var(--store-pin-outline-color)" stroke-width="1.5"/><circle cx="12.5" cy="12.5" r="3.5" fill="var(--store-pin-center-color)"/></svg>`;
}

// Filter controls are buttons with aria-pressed state, allowing the same handler for every filter group.
function createFilterButton({ id, field, label, icon = field, pinColor, disabled = false, expandable = false }) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter-tile${expandable ? ' filter-tile-game-store' : ''}`;
    button.setAttribute('aria-pressed', 'false');
    button.disabled = disabled;
    button.style.setProperty('--filter-pin-color', pinColor || SITE_CONFIG.pins.defaultColor);
    if (id) button.id = id;

    const iconElement = document.createElement('span');
    iconElement.className = 'filter-tile-icon';
    const iconKey = icon.toLowerCase();
    const iconPath = getConfiguredFilterIcon(iconKey);
    if (iconPath) {
        const image = document.createElement('img');
        image.src = iconPath;
        image.alt = '';
        image.classList.toggle('filter-icon-white', SITE_CONFIG.filterIcons.forceWhite);
        image.onerror = () => {
            iconElement.innerHTML = filterIcons[iconKey] || filterIcons.default;
        };
        iconElement.appendChild(image);
    } else {
        iconElement.innerHTML = filterIcons[iconKey] || filterIcons.default;
    }

    const labelElement = document.createElement('span');
    labelElement.className = 'filter-tile-label';
    labelElement.textContent = label;
    button.append(iconElement, labelElement);

    if (expandable) {
        button.setAttribute('aria-expanded', 'false');
        const indicator = document.createElement('span');
        indicator.className = 'filter-expand-indicator';
        indicator.textContent = '+';
        button.appendChild(indicator);
    }
    return button;
}

// Build controls from config and CSV fields so new categories or features need minimal app changes.
function renderFeatureFilters() {
    const container = document.getElementById('feature-filters');
    container.replaceChildren();

    [...storeFeatureFields]
        .sort((first, second) => compareLabels(formatTagLabel(first), formatTagLabel(second)))
        .forEach(field => {
            const button = createFilterButton({
                field,
                label: formatTagLabel(field),
                pinColor: getFilterPinColor(field, 'subcategory'),
                disabled: document.getElementById('filter-game-stores').getAttribute('aria-pressed') !== 'true'
            });
            button.dataset.storeField = field;
            container.appendChild(button);
        });
}

function renderFilterControls() {
    const categoryContainer = document.getElementById('category-filters');
    [...SITE_CONFIG.filters.categories]
        .sort((first, second) => compareLabels(first.label, second.label))
        .forEach(category => {
            const button = createFilterButton({
                field: category.field,
                label: category.label,
                icon: category.field,
                pinColor: getFilterPinColor(category.field, 'category')
            });
            button.dataset.categoryField = category.field;
            categoryContainer.appendChild(button);
        });

    const additionalFilterContainer = document.getElementById('additional-filters');
    document.getElementById('additional-filter-title').textContent = SITE_CONFIG.filters.additional.label;
    [...SITE_CONFIG.filters.additional.fields]
        .sort((first, second) => compareLabels(first.label, second.label))
        .forEach(filter => {
            const button = createFilterButton({
                field: filter.field,
                label: filter.label,
                pinColor: getFilterPinColor(filter.field, 'additional')
            });
            button.dataset.additionalField = filter.field;
            additionalFilterContainer.appendChild(button);
        });

    document.getElementById('game-store-filter').appendChild(createFilterButton({
        id: 'filter-game-stores',
        label: SITE_CONFIG.filters.gameStores.label,
        icon: 'gamestores',
        pinColor: getFilterPinColor('', 'gameStores'),
        expandable: true
    }));
}

function syncFeatureFilters() {
    const gameStoresButton = document.getElementById('filter-game-stores');
    const enabled = gameStoresButton.getAttribute('aria-pressed') === 'true';
    document.querySelector('.game-store-filters').classList.toggle('expanded', enabled);
    document.getElementById('sidebar').classList.toggle('game-stores-active', enabled);
    gameStoresButton.setAttribute('aria-expanded', String(enabled));
    gameStoresButton.querySelector('.filter-expand-indicator').textContent = enabled ? '\u2212' : '+';

    document.querySelectorAll('#feature-filters .filter-tile').forEach(button => {
        button.disabled = !enabled;
        if (!enabled) button.setAttribute('aria-pressed', 'false');
    });
}

// Render editable Info content as text, not HTML.
function renderInformation() {
    document.getElementById('info-title').textContent = SITE_INFORMATION.title;
    const container = document.getElementById('info-sections');
    container.replaceChildren();

    SITE_INFORMATION.sections.forEach(section => {
        const article = document.createElement('article');
        article.className = 'info-section';
        const heading = document.createElement('h3');
        heading.textContent = section.title;
        article.appendChild(heading);

        if (section.text || section.linkText || section.links) {
            const text = document.createElement('p');
            text.className = 'info-section-text';

            if (section.text && section.linkUrl && !section.linkText) {
                const link = document.createElement('a');
                link.href = getSafeHttpUrl(section.linkUrl);
                link.textContent = section.text;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                text.appendChild(link);
            } else if (section.text) {
                text.append(document.createTextNode(section.text));
            }
            if (section.linkText) {
                const link = document.createElement('a');
                const isExternal = /^https?:\/\//.test(section.linkUrl);
                link.href = isExternal ? getSafeHttpUrl(section.linkUrl) : section.linkUrl;
                link.textContent = section.linkText;
                if (isExternal) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                text.appendChild(link);
            }

            section.links?.forEach((item, index) => {
                if (index > 0) text.append(document.createTextNode('\n'));
                if (item.prefix) text.append(document.createTextNode(item.prefix));

                const link = document.createElement('a');
                const isExternal = /^https?:\/\//.test(item.url);
                link.href = isExternal ? getSafeHttpUrl(item.url) : item.url;
                link.textContent = item.text;
                if (isExternal) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                text.appendChild(link);
            });
            article.appendChild(text);
        }

        if (section.logo) {
            const logo = document.createElement('img');
            logo.className = 'info-section-logo';
            logo.src = section.logo;
            logo.alt = section.linkText ? `${section.linkText} logo` : '';
            article.appendChild(logo);
        }
        container.appendChild(article);
    });
}

// Initialize the sidebar controls and Info view.
function initializeSidebar() {
    const ui = SITE_CONFIG.ui;
    const cssVariables = {
        '--sidebar-width': `${ui.sidebarWidth}px`,
        '--sidebar-info-width': `${ui.infoWidth}px`,
        '--sidebar-background-color': ui.sidebarBackground,
        '--sidebar-text-color': ui.sidebarText,
        '--sidebar-accent-color': ui.sidebarAccent,
        '--website-link-color': ui.websiteLink,
        '--sidebar-toggle-background-color': ui.sidebarToggleBackground,
        '--sidebar-toggle-hover-color': ui.sidebarToggleHover,
        '--sidebar-border-color': ui.sidebarBorder,
        '--sidebar-shadow-color': ui.sidebarShadow,
        '--filter-nested-border-color': ui.filterNestedBorder,
        '--store-pin-hover-color': ui.storePinHover,
        '--store-pin-shadow-color': ui.storePinShadow,
        '--store-pin-center-color': ui.storePinCenter,
        '--store-pin-outline-color': ui.storePinOutline,
        '--selected-filter-background-color': ui.selectedFilter,
        '--selected-filter-text-color': ui.selectedFilterText,
        '--directions-button-background-color': ui.directionsButtonBackground,
        '--directions-button-text-color': ui.directionsButtonText,
        '--store-tag-text-color': ui.storeTagText,
        '--map-background-color': ui.mapBackground,
        '--leaflet-zoom-text-color': ui.zoomControlText,
        '--leaflet-zoom-hover-background': ui.zoomControlHoverBackground,
        '--leaflet-zoom-hover-text': ui.zoomControlHoverText,
        '--leaflet-attribution-text': ui.attributionText,
        '--game-store-button-color': SITE_CONFIG.pins.gameStores
    };
    Object.entries(cssVariables).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
    document.getElementById('store-filter-title').textContent = SITE_CONFIG.page.title;
    document.getElementById('info-open-icon').src = SITE_CONFIG.page.infoIcon;
    renderFilterControls();
    renderInformation();

    const sidebarMain = document.getElementById('sidebar-main');
    const infoView = document.getElementById('info-view');
    const infoOpenButton = document.getElementById('info-open');
    const infoCloseButton = document.getElementById('info-close');

    const closeInformation = () => {
        document.body.classList.remove('info-view-open');
        infoView.hidden = true;
        sidebarMain.hidden = false;
        infoOpenButton.setAttribute('aria-expanded', 'false');
        infoOpenButton.focus();
    };

    infoOpenButton.addEventListener('click', () => {
        document.body.classList.add('info-view-open');
        sidebarMain.hidden = true;
        infoView.hidden = false;
        infoOpenButton.setAttribute('aria-expanded', 'true');
        infoCloseButton.focus();
    });
    infoCloseButton.addEventListener('click', closeInformation);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !infoView.hidden) closeInformation();
    });
}

// Create the Leaflet map and connect the collapsible sidebar to map resizing.
function initializeMap() {
    const map = L.map('map').setView(
        [SITE_CONFIG.map.center.latitude, SITE_CONFIG.map.center.longitude],
        SITE_CONFIG.map.zoom
    );
    L.tileLayer(SITE_CONFIG.map.tileUrl, {
        attribution: SITE_CONFIG.map.tileAttribution,
        maxZoom: SITE_CONFIG.map.tileMaxZoom
    }).addTo(map);

    const markerLayer = L.layerGroup().addTo(map);
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    sidebarToggle.addEventListener('click', () => {
        const isExpanded = sidebarToggle.getAttribute('aria-expanded') === 'true';
        document.body.classList.toggle('sidebar-collapsed', isExpanded);
        sidebarToggle.setAttribute('aria-expanded', String(!isExpanded));
        sidebarToggle.setAttribute('aria-label', isExpanded ? 'Show sidebar' : 'Hide sidebar');
        sidebarToggle.title = isExpanded ? 'Show sidebar' : 'Hide sidebar';
    });
    sidebar.addEventListener('transitionend', event => {
        if (event.propertyName === 'flex-basis') map.invalidateSize({ pan: false });
    });
    return { map, markerLayer };
}

function getActiveFilters() {
    return {
        categories: [...document.querySelectorAll('#category-filters [data-category-field][aria-pressed="true"]')]
            .map(button => button.dataset.categoryField),
        additional: [...document.querySelectorAll('#additional-filters [data-additional-field][aria-pressed="true"]')]
            .map(button => button.dataset.additionalField),
        gameStores: document.getElementById('filter-game-stores').getAttribute('aria-pressed') === 'true',
        features: [...document.querySelectorAll('#feature-filters [data-store-field][aria-pressed="true"]')]
            .map(button => button.dataset.storeField)
    };
}

/**
 * Match primary categories as alternatives, but require every selected Food Option.
 * Game Stores includes flagged or unclassified stores; selected feature filters narrow that group.
 */
function storeMatchesFilters(store, filters) {
    const hasFilters = filters.categories.length || filters.additional.length || filters.gameStores;
    if (!hasFilters) return true;

    const recognizedFields = [
        ...SITE_CONFIG.filters.categories.map(category => category.field),
        ...SITE_CONFIG.filters.additional.fields.map(filter => filter.field),
        ...SITE_CONFIG.filters.gameStores.fields
    ];
    const isUnclassified = !recognizedFields.some(field => hasStoreTag(store, field));
    const isGameStore = isUnclassified || SITE_CONFIG.filters.gameStores.fields.some(field => hasStoreTag(store, field));

    const matchesCategories = !filters.categories.length ||
        filters.categories.some(field => hasStoreTag(store, field));
    const matchesAdditional = filters.additional.every(field => hasStoreTag(store, field));
    const matchesGameStores = !filters.gameStores ||
        (isGameStore && filters.features.every(field => hasStoreTag(store, field)));

    return matchesCategories && matchesAdditional && matchesGameStores;
}

// Keep popup and sidebar item markup in separate builders to make store display changes local.
function createStorePopup(store) {
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${store.lat},${store.lng}`)}`;
    const summaryHtml = store.summary?.trim()
        ? `<div class="store-summary">${escapeHtml(store.summary)}</div>`
        : '';
    const addressHtml = store.address?.trim()
        ? `<div class="store-address">${escapeHtml(store.address)}</div>`
        : '';
    const websiteUrl = getSafeHttpUrl(store.website);
    const websiteLink = websiteUrl
        ? `<a class="popup-website-link" href="${escapeHtml(websiteUrl)}" target="_blank" rel="noopener noreferrer">Visit Website</a>`
        : '';
    const tagsHtml = storeTagFields
        .filter(field => hasStoreTag(store, field))
        .map(field => `<span class="store-tag"${getTagColorStyle(field)}>${formatTagLabel(field)}</span>`)
        .join('');
    const logoUrl = getSafeHttpUrl(store.logo);
    const logoHtml = logoUrl
        ? `<img class="store-popup-logo" src="${escapeHtml(logoUrl)}" alt="${escapeHtml(store.name)} logo">`
        : '';

    return `
        <div class="store-popup-layout">
            ${logoHtml}
            <div class="store-popup-details">
                <strong>${escapeHtml(store.name)}</strong><br>
                ${summaryHtml}
                ${websiteLink}
                ${addressHtml}
                ${tagsHtml ? `<div class="store-tags">${tagsHtml}</div>` : ''}
                <a class="directions-button" href="${directionsUrl}" target="_blank" rel="noopener noreferrer">Get Directions</a>
            </div>
        </div>
    `;
}

function renderStoreListItem(store, marker, pinColor, map) {
    const item = document.createElement('div');
    item.className = 'store-list-item';
    const summaryHtml = store.summary?.trim()
        ? `<span class="store-summary">${escapeHtml(store.summary)}</span>`
        : '';
    const websiteUrl = getSafeHttpUrl(store.website);
    const websiteLink = websiteUrl
        ? `<a href="${escapeHtml(websiteUrl)}" target="_blank" rel="noopener noreferrer">Website</a>`
        : '';

    item.innerHTML = `
        <div class="store-list-details">
            <strong>${escapeHtml(store.name)}</strong>
            ${summaryHtml}
            ${websiteLink}
        </div>
        <button type="button" class="store-pin-button" aria-label="Show ${escapeHtml(store.name)} on map" title="Show on map">
            ${createStorePinSvg(pinColor)}
        </button>
    `;
    item.querySelector('.store-pin-button').addEventListener('click', () => {
        map.setView(marker.getLatLng(), Math.max(map.getZoom(), 14));
        marker.openPopup();
    });
    return item;
}

// Rebuild markers and the alphabetized sidebar list after data loads or a filter changes.
function renderStores(map, markerLayer) {
    markerLayer.clearLayers();
    const listContainer = document.getElementById('store-list');
    listContainer.replaceChildren();
    const filters = getActiveFilters();

    [...storesData]
        .sort((first, second) => compareLabels(String(first.name || ''), String(second.name || '')))
        .forEach(store => {
            if (!storeMatchesFilters(store, filters) || !store.lat || !store.lng) return;

            const pinColor = getStorePinColor(store);
            const icon = L.divIcon({
                className: 'store-pin-icon',
                html: createStorePinSvg(pinColor),
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34]
            });
            const marker = L.marker([parseFloat(store.lat), parseFloat(store.lng)], { icon });
            marker.bindPopup(createStorePopup(store), { minWidth: 320, maxWidth: 420 });
            markerLayer.addLayer(marker);
            listContainer.appendChild(renderStoreListItem(store, marker, pinColor, map));
        });
}

function handleFilterButtonClick(event, map, markerLayer) {
    const button = event.target.closest('.filter-tile');
    if (!button || button.disabled) return;

    const isPressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!isPressed));
    if (button.id === 'filter-game-stores') {
        syncFeatureFilters();
    } else if (button.dataset.storeField && !isPressed) {
        document.getElementById('filter-game-stores').setAttribute('aria-pressed', 'true');
        syncFeatureFilters();
    }
    renderStores(map, markerLayer);
}

// Papa Parse supplies both the store records and header names used to derive tag/subfilter fields.
function loadStoreData(map, markerLayer) {
    Papa.parse('stores.csv', {
        download: true,
        header: true,
        complete(results) {
            storesData = results.data;
            const websiteIndex = results.meta.fields.indexOf('website');
            storeTagFields = results.meta.fields.slice(websiteIndex + 1)
                .filter(field => !SITE_CONFIG.tags.excludedFields.includes(field.toLowerCase()));
            const configuredFeatureFields = SITE_CONFIG.filters.gameStores.subFilters.fields;
            const excludedSubfilterFields = new Set([
                ...SITE_CONFIG.filters.categories.map(category => category.field.toLowerCase()),
                ...SITE_CONFIG.filters.additional.fields.map(filter => filter.field.toLowerCase())
            ]);
            storeFeatureFields = configuredFeatureFields === null
                ? storeTagFields.filter(field => !excludedSubfilterFields.has(field.toLowerCase()))
                : configuredFeatureFields.filter(field =>
                    storeTagFields.some(tag => tag.toLowerCase() === field.toLowerCase()) &&
                    !excludedSubfilterFields.has(field.toLowerCase())
                );

            renderFeatureFilters();
            renderStores(map, markerLayer);
        }
    });
}

// Wire UI, map, and data loading after all dependencies have loaded.
function initializeApp() {
    initializeSidebar();
    const { map, markerLayer } = initializeMap();

    document.querySelectorAll('.filter-grid').forEach(container => {
        container.addEventListener('click', event => handleFilterButtonClick(event, map, markerLayer));
    });
    loadStoreData(map, markerLayer);
}

initializeApp();
