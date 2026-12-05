# Strike Zone:Blitz — Netlify version

This converts the supplied Flask/Render release page into a Netlify static site with a Netlify Function and Netlify Blobs for persistent release storage.

## Deploy

1. Extract this ZIP.
2. Push the contents to a GitHub repository.
3. In Netlify, choose **Add new site → Import an existing project** and connect that repository.
4. Netlify should detect `netlify.toml`. The publish directory is `public`; the function is in `netlify/functions`.
5. Deploy the site. The admin password is already written in `netlify/functions/releases.mjs` as `Kyerg`; you do not need to add an environment variable. Netlify Blobs stores releases persistently; no `releases.json` file or Render disk is needed.

## Discord

The website includes a **Join Discord** link to https://discord.gg/dN3etY7TcA.

## Notes

- The old Flask `app.py`, `render.yaml`, and `requirements.txt` are not used by Netlify.
- The public page lists releases. Adding and deleting require the password `Kyerg`, which is hardcoded in `netlify/functions/releases.mjs`.
- For better security on a public website, change `ADMIN_PASSWORD` in that file to a long, unique password before deploying.
- The first deployment may need to finish before the function and Blobs store are available.
