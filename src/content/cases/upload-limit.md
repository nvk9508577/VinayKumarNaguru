---
title: The upload limit I chose to keep
summary: Large family videos failed to upload. The cause was a limit outside my server, and the best answer was not a technical one.
order: 3
button: Upload a huge video
fault: cloudflare
message: "413: file is too large"
cause: The request never reached my server. Cloudflare's free plan rejects any single upload over 100 MB, and Immich sends each video in one piece.
fixButton: See what I decided
fix: I kept the tunnel. A VPN would remove the limit, but my parents would have to manage it. Photos work as normal, and very large files can go through Nextcloud, which uploads in chunks.
settled: nextcloud
---

## What happened

Photos uploaded normally, but large videos from phones failed. One was 103 MB, and the app reported `413: file is too large`.

## How I narrowed it down

The error came from Cloudflare's network, before the request got to my server. Its free plan caps a single request at 100 MB. Nothing I changed on the server could affect that.

## The options

- **VPN on every phone.** Removes the limit, but my parents would need to run and understand it.
- **A cloud server in front.** Also works, but it is one more machine to patch and look after.
- **Keep the tunnel.** Costs nothing and stays simple. Very large videos will not upload from outside the house.

## The decision

I kept the tunnel. Nextcloud on the same server already splits large files into chunks, so there is another route for the occasional big one.

## What I took from it

The people using a system are part of its design. A known limit that everyone understands can be better than a fix nobody can operate.
