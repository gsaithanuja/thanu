# Hosting Fun World

This project is prepared to deploy as a Node.js web service on Render. The Render Blueprint is in `render.yaml`.

## Important data note

The current local SQLite file in `data/` is intentionally ignored by Git. The hosted app will start with a new, empty database on its persistent disk. Existing student accounts and progress are not copied. This prevents local student data from being uploaded with the source. Migrate that database only through a separately approved, secure transfer.

## Deploy

1. Push the project source and `render.yaml` to a private GitHub repository. Do not force-add or upload the `data/` folder, `.env` files, or credentials.
2. In the Render dashboard, create a Blueprint from that repository and review the service and disk before applying it.
3. The service uses Node.js, runs `npm start`, serves the `PORT` supplied by Render, and mounts a 1 GB persistent disk at `data/` so SQLite survives restarts and deployments.
4. Keep one service instance for this SQLite setup. Render disks attach to a single instance; do not scale this service horizontally.
5. After deployment, open the HTTPS service URL and test registration, login, progress saving after restart, voice/tap answering, and PWA installation.
6. Share the HTTPS URL with students and friends. They can open it in a browser and install Fun World from the browser menu.

Render requires a paid web service to attach a persistent disk. Check the current plan and storage prices in the Render dashboard before applying the Blueprint. A free instance without persistent storage can lose the learning database when it restarts or redeploys.
