# Yuyu Studio, 2026

An interactive archive of everything Yuyu Studio shipped in 2026: games, game jam entries, hackathon projects and printables. Built for the DEV New Year Challenge (Build Your 2026 Archive).

**Live:** https://yuyu-2026-archive.yuyu-studio.workers.dev/

![Archive on desktop](screenshots/desktop.png)

## How it works

- `index.html`: one static page, no framework, no build step.
- `data.js`: every project is a plain object (weeks, kinds, links, a lesson, an optional margin note). The week strip, filter chips and counters are calculated from this list.
- `yuyu-track.js`: an anonymous visit counter. No cookies, no IP, nothing about the visitor. Off when the browser sends Do Not Track or Global Privacy Control.

To add a project, add one object to `data.js` and a 480x360 image to `img/`.

## AI

Built with AI (Claude). I decide what to make, set the direction and ask for changes. The text was drafted with AI from my notes and approved by me.

## License

Code: MIT. Screenshots and logo: © Yuyu Studio.
