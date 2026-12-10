import { groups } from './catalog.js';
import { createPages, findPage as find, renderMarkdown as render, searchDocs as search } from './docs-core.js';

export { groups, APPLICATION_VERSION, RELEASE_URL, REPOSITORY, REVIEWED_SOURCE } from './catalog.js';
export { pageUrl, assetUrl, slugFromPath } from './navigation.js';
export { escapeHTML } from './docs-core.js';

const files = import.meta.glob('../content/*.md', { eager: true, query: '?raw', import: 'default' });
const sources = Object.fromEntries(Object.entries(files).map(([path, raw]) => [path.split('/').pop().slice(0, -3), raw]));
export const screenshotSizes = __SCREENSHOT_SIZES__;
export const pages = createPages(groups, sources);
export const findPage = slug => find(pages, slug);
export const renderMarkdown = (raw, root) => render(raw, root, pages, screenshotSizes);
export const searchDocs = query => search(pages, query);
