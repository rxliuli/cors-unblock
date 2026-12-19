import { defineConfig, type UserManifest } from 'wxt'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  modules: ['@wxt-dev/module-solid', '@extport/wxt'],
  extport: {
    extension: 'ext_YgZY3y575conAeZLN6Gf',
    safari: {
      appCategory: 'public.app-category.developer-tools',
      bundleIdentifier: 'com.rxliuli.CORS-Unblock',
      developmentTeam: 'N2X78TUUFG',
      issuerId: '48f39427-c063-4e33-98d2-31de80aad0be',
      keyId: '8N27UWG9RG',
      projectType: 'macos',
      openProject: false,
    },
  },
  manifestVersion: 3,
  zip: {
    name: 'cors-unblock',
  },
  manifest: (env) => {
    const manifest: UserManifest = {
      name: 'CORS Unblock',
      description:
        'Web apps cross-origin access with precise domain control and simple permissions.',
      permissions: ['storage', 'tabs', 'declarativeNetRequest'],
      host_permissions: ['https://*/*', 'http://*/*'],
      author: {
        email: 'rxliuli@gmail.com',
      },
      homepage_url: 'https://github.com/rxliuli/cors-unblock',
      web_accessible_resources: [
        {
          resources: ['inject.js'],
          matches: ['<all_urls>'],
        },
      ],
    }
    if (env.browser === 'firefox') {
      manifest.browser_specific_settings = {
        gecko: {
          id: 'cors-unblock@rxliuli.com',
          data_collection_permissions: {
            required: ['none'],
          },
        },
        // Empty = compatible with Firefox for Android at AMO's default
        // minimum — compatibility is a property of the build, not a
        // submission-time checkbox.
        gecko_android: {},
      }
      // https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/author
      // @ts-expect-error
      manifest.author = 'rxliuli'
    }
    return manifest
  },
  webExt: {
    disabled: true,
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
})
