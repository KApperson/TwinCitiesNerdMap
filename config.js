// ========== CONFIGURATION ENTRY POINT ==========
// Change normal city, branding, map, filter, icon, pin, and tag settings here.
// Keys in filter, icon, and pin sections must match the corresponding CSV column names.
// =============================================================
window.SITE_CONFIG = (() => {
    const palette = {
        primaryBlue: '#82bed5',
        darkBlue: '#003d69',
        orange: '#ffab48',
        black: '#040707',
        white: '#ffffff'
    };

    return {
    // Palette values are referenced by UI and pin settings below.
    palette,

    // Interface colors. Most UI color changes can be made here without editing styles.css.
    ui: {
        sidebarBackground: palette.darkBlue,
        sidebarText: palette.white,
        sidebarAccent: palette.primaryBlue,
        websiteLink: palette.primaryBlue,
        sidebarToggleBackground: palette.black,
        sidebarToggleHover: '#0d4d78',
        zoomControlText: palette.darkBlue,
        zoomControlHoverBackground: palette.primaryBlue,
        zoomControlHoverText: palette.black,
        attributionText: palette.darkBlue,
        sidebarBorder: 'rgba(130, 190, 213, 0.32)',
        sidebarShadow: 'rgba(4, 7, 7, 0.38)',
        filterNestedBorder: 'rgba(130, 190, 213, 0.38)',
        storePinHover: 'rgba(130, 190, 213, 0.16)',
        storePinShadow: 'rgba(4, 7, 7, 0.55)',
        storePinCenter: palette.white,
        storePinOutline: palette.black,
        selectedFilter: palette.orange,
        selectedFilterText: palette.black,
        directionsButtonBackground: palette.orange,
        directionsButtonText: palette.black,
        mapBackground: palette.primaryBlue,
        storeTagText: palette.black
    },
    // Browser tab identity.
    page: {
        title: 'Twin Cities Nerd Map',
        favicon: 'favicon.svg',
        infoIcon: 'images/info-circle.svg'
    },

    // Initial map center and zoom level.
    // Tile settings should follow the provider's current usage policy.
    map: {
        center: { latitude: 45.0, longitude: -93.15 },
        zoom: 9,
        tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        tileAttribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        tileMaxZoom: 19
    },

    // Filter icons are organized by selector type. Keys must match CSV/filter field names.
    // SVGs scale automatically. PNGs should be square and transparent; both render at 32x32 CSS pixels.
    filterIcons: {
        // Apply white to configured image icons. Set false to preserve the source image colors.
        forceWhite: true,

        // Used when no field-specific icon is configured.
        // Set to null to use the built-in SVG fallback for the field name.
        default: null,

        // Primary category selectors.
        primaryCategories: {
            arcade: 'images/joystick-svgrepo-com.svg',
            escaperoom: null,
            '3rdspace': 'images/people-svgrepo-com.svg',
            bookstore: null,
            comics: 'images/speech-bubble-10-svgrepo-com.svg',
            toysAndCollectables: null
        },

        // Food-option selectors.
        foodOptions: {
            foodinhouse: null,
            outsidefood: null
        },

        // The expandable Game Stores selector.
        gameStores: {
            gamestores: 'images/controller-svgrepo-com.svg'
        },

        // Game Store subcategory selectors.
        subcategories: {
            tcg: 'images/cards-svgrepo-com.svg',
            ttrpg: 'images/dice-25-svgrepo-com.svg',
            boardgames: 'images/meeple-svgrepo-com.svg',
            videogames: 'images/video-game-console-svgrepo-com.svg',
            miniatures: 'images/measuring-tape-svgrepo-com.svg',
            playspace: 'images/table-svgrepo-com.svg',
            used: 'images/recycle-svgrepo-com.svg',
            snacksAndDrinks: null
        }
    },

    // Pin and matching filter tile colors.
    // defaultColor is used when a store matches no configured category or subcategory.
    // selectedColor is used for matching pins while the corresponding selector is active.
    // Store lookup priority: primary categories, food options, subcategories, Game Stores, then defaultColor.
    // Keys must match their CSV/filter field names.
    pins: {
        defaultColor: palette.primaryBlue,
        selectedColor: palette.orange,
        gameStores: palette.primaryBlue,
        categories: {
            arcade: palette.primaryBlue,
            escaperoom: palette.darkBlue,
            '3rdspace': palette.black,
            bookstore: palette.white,
            comics: palette.primaryBlue,
            toysAndCollectables: palette.darkBlue
        },
        additional: {
            foodinhouse: palette.black,
            outsidefood: palette.primaryBlue
        },
        subcategories: {
            tcg: palette.primaryBlue,
            ttrpg: palette.primaryBlue,
            boardgames: palette.primaryBlue,
            videogames: palette.primaryBlue,
            miniatures: palette.primaryBlue,
            playspace: palette.primaryBlue,
            used: palette.primaryBlue,
            snacksAndDrinks: palette.primaryBlue
        }
    },

    // Filter groups shown in the sidebar.
    // Primary categories are independent selectors. Game Store subfilters narrow the Game Stores group.
    filters: {
        categories: [
            { field: 'arcade', label: 'Arcade' },
            { field: 'escaperoom', label: 'Escape Room' },
            { field: '3rdspace', label: '3rd Space' },
            { field: 'bookstore', label: 'Book Store' },
            { field: 'comics', label: 'Comic Shop' },
            { field: 'toysAndCollectables', label: 'Toys and Collectables' }
        ],
        // Food options remain independent from primary categories.
        additional: {
            label: 'Food Options',
            fields: [
                { field: 'foodinhouse', label: 'Food In-House' },
                { field: 'outsidefood', label: 'Outside Food' }
            ]
        },
        gameStores: {
            label: 'Game Stores',
            // A store belongs to this group when any field in this array is TRUE.
            fields: ['tcg', 'ttrpg', 'boardgames', 'videogames', 'miniatures', 'playspace'],
            subFilters: {
                // Set to null to discover subfilters from CSV columns.
                // Set to an array of field names to use an explicit subfilter allowlist.
                fields: null
            }
        }
    },

    // Popup tag labels and exclusion rules.
    // Keys must match CSV columns. Unlisted columns receive a readable label automatically.
    tags: {
        // CSV fields excluded from automatic popup tag rendering.
        excludedFields: ['summary', 'logo'],
        // Tag box colors use the matching pin colors from this config.
        labels: {
            tcg: 'TCG',
            ttrpg: 'TTRPG',
            boardgames: 'Board Games',
            videogames: 'Video Games',
            miniatures: 'Miniatures',
            playspace: 'Playspace',
            comics: 'Comics',
            bookstore: 'Bookstore',
            used: 'Used',
            escaperoom: 'Escape Room',
            '3rdspace': '3rd Space',
            snacksAndDrinks: 'Snacks and Drinks',
            foodinhouse: 'Food In-House',
            outsidefood: 'Outside Food'
        }
    }
    };
})();
