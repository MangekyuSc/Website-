# Strike Zone:Blitz — Netlify version

This converts the supplied Flask/Render release page into a Netlify static site with a Netlify Function and Netlify Blobs for persistent release storage.

## Deploy

1. Extract this ZIP.
2. Push the contents to a GitHub repository.
3. In Netlify, choose **Add new site → Import an existing project** and connect that repository.
4. Netlify should detect `netlify.toml`. The publish directory is `public`; the function is in `netlify/functions`.
5. In **Site configuration → Environment variables**, add:
   - `ADMIN_PASSWORD` — set this to `Kyerg` (as requested). Note: this is a weak password; use a longer, unique password before making the site public.
   - `SITE_TITLE` — optional; the page currently displays `Strike Zone:Blitz`.
6. Deploy the site. Netlify Blobs stores releases persistently; no `releases.json` file or Render disk is needed.

## Discord

The website includes a **Join Discord** link to https://discord.gg/dN3etY7TcA.

## Notes

- The old Flask `app.py`, `render.yaml`, and `requirements.txt` are not used by Netlify.
- The public page lists releases. Adding and deleting require `ADMIN_PASSWORD`.
- The first deployment may need to finish before the function and Blobs store are available.
