import { defineConfig } from 'vite';
import type { Plugin, UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import fs from 'node:fs';

// Live address (content/site.json → site_url). VITE_SITE_URL overrides it; set it to '' to use the
// address the page was opened from instead.
const siteJson = JSON.parse(fs.readFileSync(new URL('./content/site.json', import.meta.url), 'utf8')) as { site_url?: string | null };
const SITE_URL = process.env.VITE_SITE_URL ?? siteJson.site_url ?? '';

// Pre-launch switch (SX_PRE_LAUNCH, default on): keeps search engines away while the site is tested.
// Adds <meta name="robots" content="noindex, nofollow"> to every page and a robots.txt with Disallow: /.
// Turn it off at launch with SX_PRE_LAUNCH=0 (see PUT-IT-ON-GITHUB.md).
const PRE_LAUNCH = !/^(0|false|off|no)$/i.test((process.env.SX_PRE_LAUNCH ?? '1').trim());
const ROBOTS_META = '<meta name="robots" content="noindex, nofollow" />';

function preLaunch(): Plugin {
  return {
    name: 'sx-pre-launch',
    apply: 'build',
    transformIndexHtml: { order: 'pre', handler: (html) => (PRE_LAUNCH ? html.replace('<!--sx:robots-->', ROBOTS_META) : html.replace('<!--sx:robots-->', '')) },
    generateBundle() {
      if (PRE_LAUNCH) this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nDisallow: /\n' });
    },
  };
}

// Base path for static hosting under a repository subpath, e.g. VITE_BASE=/skills-exchange/
function normalizeBase(b: string): string {
  if (b === './') return b;
  return ('/' + b + '/').replace(/\/+/g, '/');
}

// GitHub Pages has no SPA fallback. 404.html sends unknown paths back to the app as ?__p=…,
// and a tiny inline script in index.html restores the original URL before React starts.
function githubPagesFallback(base: string): Plugin {
  const redirect = `<!doctype html><html lang="en"><head><meta charset="utf-8">${PRE_LAUNCH ? ROBOTS_META : ''}<title>The Skills Exchange</title>
<script>
(function () {
  var base = ${JSON.stringify(base)};
  var l = window.location;
  var rest = l.pathname.indexOf(base) === 0 ? l.pathname.slice(base.length) : l.pathname.replace(/^\\//, '');
  l.replace(l.protocol + '//' + l.host + base + '?__p=' + encodeURIComponent('/' + rest + l.search) + l.hash);
})();
</script></head><body></body></html>`;
  const restore = `<script>
(function () {
  var m = window.location.search.match(/[?&]__p=([^&]*)/);
  if (!m) return;
  var p = decodeURIComponent(m[1]);
  window.history.replaceState(null, '', ${JSON.stringify(base)} + p.replace(/^\\//, '') + window.location.hash);
})();
</script>`;
  return {
    name: 'sx-github-pages-fallback',
    apply: 'build',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--sx:restore-->', restore) },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '404.html', source: redirect });
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
    },
  };
}

// file:// pages cannot load ES modules or CORS-mode assets, so the portable build ships one
// classic deferred script and plain stylesheet links.
function portableHtml(): Plugin {
  return {
    name: 'sx-portable-html',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html
          .replace('<!--sx:restore-->', '')
          .replace(/<script type="module" crossorigin/g, '<script defer')
          .replace(/<link rel="modulepreload"[^>]*>/g, '')
          .replace(/ crossorigin/g, ''),
    },
  };
}

function localAliases(ext: string) {
  const map: Record<string, string> = {
    react: 'react/index.js',
    'react/jsx-runtime': 'react/jsx-runtime.js',
    'react/jsx-dev-runtime': 'react/jsx-dev-runtime.js',
    'react-dom': 'react-dom/index.js',
    'react-dom/client': 'react-dom/client.js',
    'react-router-dom': 'react-router-dom/dist/index.mjs',
    'react-markdown': 'react-markdown/index.js',
    'remark-gfm': 'remark-gfm/index.js',
    'lucide-react': 'lucide-react/dist/esm/lucide-react.mjs',
    fflate: 'fflate/esm/browser.js',
    tailwindcss: 'tailwindcss',
    '@fontsource-variable/geist/wght.css': '@fontsource-variable/geist/wght.css',
  };
  return Object.entries(map).map(([find, file]) => ({
    find: new RegExp(`^${find.replace(/[/.]/g, (c) => '\\' + c)}$`),
    replacement: path.join(ext, file),
  }));
}

export default defineConfig(({ mode }) => {
  const portable = mode === 'portable';
  const base = portable ? './' : normalizeBase(process.env.VITE_BASE ?? '/');
  const ext = process.env.SX_NODE_MODULES;

  const config: UserConfig = {
    base,
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(SITE_URL) },
    plugins: [
      react(),
      tailwindcss(),
      preLaunch(),
      portable ? portableHtml() : githubPagesFallback(base),
    ],
    // Local-only (scripts/toolchain/run.sh): map direct dependencies to exact files in an external
    // node_modules. Aliases also apply inside node_modules, so every importer shares one copy (one React).
    resolve: ext ? { alias: localAliases(ext) } : {},
    build: portable
      ? {
          outDir: 'dist-portable',
          emptyOutDir: true,
          modulePreload: false,
          assetsInlineLimit: 200_000,
          cssCodeSplit: false,
          rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
        }
      : { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 800 },
    server: { fs: { allow: ['.', ...(ext ? [ext] : [])] } },
  };
  return config;
});
