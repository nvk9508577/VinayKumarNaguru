# vinaykumarnaguru.com

Built with Astro. You write text in Markdown and TypeScript, and the build makes a fast static site.

## Run it on your computer

Needs Node.js 22.23.4 or newer.

    npm install
    npm run dev

Open http://localhost:4321.

`npm install` may warn about css-what and domutils. They only run while the site is being built, and nothing from them reaches visitors.

## Before you go live

1. In `src/data/site.ts`, fill in `email`. The Email line stays hidden until you do.
2. In the same file, read the line marked `CHECK` and confirm the 2019 to 2026 job.
3. Add `public/photo.jpg` (square) to show your photo.
4. Add `public/resume.pdf` to show the resume button.
5. Add a `url` to each certificate you can verify.

6. `whatsapp` in the same file uses your phone number. Check that it opens a chat with you.

## Day and night colours

The site follows the visitor's device, and the button in the menu switches it. All colours are at the top of `src/styles/global.css`.

## Link preview picture

`public/share.png` (1200 by 630) shows when the site is shared. After going live, LinkedIn may still show the old one. Paste your address into LinkedIn's Post Inspector to refresh it.

## Put it live on GitHub Pages

    ./deploy.sh <address of your website repo>

This pushes a branch named `redesign`. Your live site stays as it is. Then:

1. On GitHub, open a pull request from `redesign` to `main` and merge it.
2. Go to Settings, Pages, and set Source to **GitHub Actions**.
3. Check that the custom domain there is still `vinaykumarnaguru.com`.
4. Open the Actions tab. If the first run failed because step 2 came later, run it again.

The workflow expects the main branch to be called `main`. After this, every push to it updates the site.

To go back, revert the pull request and set Source to "Deploy from a branch" again.

Not on GitHub Pages? Run `npm run build` and upload the `dist` folder to your host.

## Add a new problem write-up

Copy a file in `src/content/cases`, change the text and give it the next `order` number. It gets its own page and its own button in the drawing. `fault` and `settled` choose which box turns red and green. To use another box, add its name to the list in `src/content.config.ts`.

## The old Personal Portal page

This version leaves it out, so strangers do not get a list of your login pages. Bookmark the addresses instead.

Removing the page does not close the addresses. To take Cockpit off the internet, on the server:

    sudo cp /etc/cloudflared/config.yml /etc/cloudflared/config.yml.bak
    sudo nano /etc/cloudflared/config.yml      # delete the cockpit hostname and its service line
    sudo cloudflared tunnel --config /etc/cloudflared/config.yml ingress validate
    sudo systemctl restart cloudflared

Also delete the `cockpit` DNS record in Cloudflare. Then open Cockpit over Tailscale at `https://<tailscale-ip>:9090`. Test that before you delete anything.
