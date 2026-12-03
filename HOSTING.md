# Share Fun World at no hosting cost

This setup uses the existing Node.js server and SQLite database on your computer, then gives it a temporary HTTPS link through a Cloudflare Quick Tunnel. The app and student database stay on your computer; the database is not copied to a hosting provider.

## One-time setup

1. Install `cloudflared` for Windows from Cloudflare's official [downloads page](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/). Add it to PATH, or run the command from the folder containing `cloudflared.exe`.
2. Keep the computer connected to the internet while friends use the app.

## Start sharing

1. In VS Code, open a terminal in this project and run `npm start`. Leave it running.
2. Open a second terminal in the project and run `npm run share`. If `cloudflared.exe` is not on PATH, run `cloudflared tunnel --url http://localhost:3000` from its folder instead.
3. Copy the `https://…trycloudflare.com` address printed by the tunnel and send it to your friends.
4. To stop sharing, press `Ctrl+C` in the tunnel terminal. The app server can then be stopped with `Ctrl+C` in its terminal.

## Limits of the free link

- The computer and both terminal processes must remain running and online.
- The temporary link changes whenever a new tunnel starts. Quick Tunnels have no uptime guarantee.
- Anyone who gets the link can reach the site. Students still need their Fun World account to access saved progress.
- This keeps the existing SQLite file local, so accounts and progress remain in that local database. Friends all use that same server and database while the tunnel is running.
- This is for demos and sharing, not always-on production hosting.
