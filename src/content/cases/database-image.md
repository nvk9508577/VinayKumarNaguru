---
title: The app and the database that did not match
summary: A new Immich server refused to start against an old PostgreSQL image that lacked the extension it needed.
order: 2
button: Break the database
fault: postgres
message: "No vector extension found"
cause: My Compose file pinned an older PostgreSQL image. The newer Immich server expected a different vector extension, so it would not start.
fixButton: Swap the image
fix: I switched to the PostgreSQL image that the Immich project maintains, then recreated the database. That was safe because it held no data yet.
settled: postgres
---

## What happened

With storage sorted out, the containers started, but the Immich server failed with `No vector extension found`.

## How I narrowed it down

The previous change had been to Docker's storage, so it was natural to suspect that. The log said otherwise. It named a missing database extension, and that comes from the PostgreSQL image, not from the disk.

## The fix

I replaced the old image in the Compose file with the one built by the Immich project. The first start had already created a database with the wrong extension, so I cleared it and let it build again.

Clearing a database is only acceptable when it is empty. This was a fresh install with no photos in it.

## What I do now

I read the release notes for the app and its database together, and treat them as one upgrade.
