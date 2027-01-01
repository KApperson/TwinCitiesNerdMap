// ========== CUSTOMIZATION BOUNDARY ==========
// Edit the title and section values below; add another object to sections to create a section.
// Replace city-specific descriptions, maintainers, links, and credits here.
// ============================================
// Text is rendered as plain text, so URLs and markup remain literal rather than becoming HTML.
window.SITE_INFORMATION = {
    title: 'Info',
    sections: [
        {
            title: 'What is this?',
            text: 'A community map of Twin Cities locations that would be interesting to nerds! Based off of the Chicago map created by Goblin Market.'
        },
        {
            title: 'Who made this?',
            text: 'Created and maintained by KApperson and ',
            linkText: '10,000 Lakes Gaming',
            linkUrl: 'https://10klakesgaming.org/',
            logo: 'images/10k-lakes-gaming-logo.svg'
        },
        {
            title: 'Similar Maps',
            text: 'Nerdy ',
            linkText: 'Chicago',
            linkUrl: 'https://nerdychicago.com/'
        },
        {
            title: 'Suggestions and Additions',
            text: 'Have a store to add or a correction? Contact ',
            linkText: 'kapperson.pfs+nerdmap@gmail.com',
            linkUrl: 'mailto:kapperson.pfs+nerdmap@gmail.com'
        },
        {
            title: 'Map and Source Credits',
            links: [
                { prefix: 'Map data and tiles: © OpenStreetMap contributors - ', text: 'openstreetmap.org/copyright', url: 'https://www.openstreetmap.org/copyright' },
                { prefix: 'Map interface: Leaflet - ', text: 'leafletjs.com', url: 'https://leafletjs.com/' },
                { prefix: 'CSV parsing: Papa Parse - ', text: 'papaparse.com', url: 'https://www.papaparse.com/' },
                { prefix: 'Filter icons: SVG Repo - ', text: 'svgrepo.com', url: 'https://www.svgrepo.com/' },
                { prefix: 'Full project attribution list: ', text: 'ATTRIBUTIONS.md', url: 'ATTRIBUTIONS.md' }
            ]
        }
    ]
};
