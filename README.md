# Daniel’s Massage Therapy

The clinic homepage is a static Vite project. Run these commands from this directory.

```sh
npm ci
npm run dev
```

For a local review of the production build, run `npm run build` followed by `npm run preview`. Open the local address printed by Vite.

Edit the page copy and booking links in `index.html`, the responsive layout in `src/styles.css`, and the YouTube gallery in `src/gallery.js`. Original site media and gallery thumbnails are served from `public/media`.

## Future Vercel migration

Once Daniel approves the local site, import `jchizick/DMT` into Vercel Pro and use the repository root as the Root Directory. Use the Vite preset, `npm run build`, and the `dist` output directory. Review the preview deployment before configuring the live domain.

At cutover, make `www.danielchizickmassage.com` the primary domain and redirect the apex address to it. Verify HTTPS, both Jane booking links, YouTube playback, the social preview image and the existing GTM container on the live domain before retiring Webflow hosting. The domain check in `src/main.js` enables GTM only in a production build served on a clinic hostname.
