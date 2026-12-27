---
title: The install that filled the disk
summary: Immich would not install because Docker was storing its images on a partition that had no room for them.
order: 1
button: Fill the disk
fault: ssd
message: "no space left on device"
cause: Docker keeps its image layers on the system partition by default. Immich needs several large images, and the partition ran out halfway through.
fixButton: Move the storage
fix: I moved the Docker and containerd data directories to the larger disk. The Compose files stayed exactly as they were.
settled: hdd
---

## What happened

I was bringing up Immich, a private photo library, on a Dell Vostro 3558 running Fedora Server. The image download stopped partway with `no space left on device`.

## How I narrowed it down

The path in the error pointed to containerd's own directory, not to my photo storage. So the system partition was full, not the 500 GB data disk.

## The fix

I stopped Docker and containerd, changed the storage location for both, and started them again. Both needed changing, because containerd keeps the image layers in its own directory.

My Compose files needed no edits. They describe the services, and where the engine keeps its images is a separate setting.

## What I do now

I decide where container storage will live before the first image is pulled, and keep configuration on the SSD and bulk data on the hard disk.
