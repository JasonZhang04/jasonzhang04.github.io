// Where the site lives. A public build sets SITE_URL (the GitHub Pages workflow does this,
// including any repository subpath). Without it, the build is a private preview that asks
// search engines not to index it.
export const SITE_URL = (process.env.SITE_URL || 'https://chenjia-zhang.jhu.chatgpt.site').replace(/\/+$/, '');
export const IS_PUBLIC = Boolean(process.env.SITE_URL);
export const absolute = (path: string) => `${SITE_URL}${path}`;

// Anonymous visit counts through GoatCounter (no cookies, no personal data). Only public builds
// load the counter, so local previews never send anything. The dashboard at
// https://jzchenjia04.goatcounter.com is behind the site owner's login.
export const GOATCOUNTER_ENDPOINT = 'https://jzchenjia04.goatcounter.com/count';
