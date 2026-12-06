<div align="center">

# Evo Dev Solutions

**Engineering the extraordinary.**

Fifteen open-source web experiences that make complex systems visible, all under one URL.

[**▶ evo-dev-solutions.netlify.app**](https://evo-dev-solutions.netlify.app/) · [GitHub organization](https://github.com/evo-dev-solutions)

[![CI](https://github.com/evo-dev-solutions/evo-dev-solutions/actions/workflows/ci.yml/badge.svg)](https://github.com/evo-dev-solutions/evo-dev-solutions/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-7cf0d2.svg)](LICENSE)

<img src="docs/portal.jpg" alt="The Evo Dev Solutions portal listing the fifteen projects" width="100%">

</div>

## Projects

| #   | Project                                                                  | Status             | Demo                                                                          |
| --- | ------------------------------------------------------------------------ | ------------------ | ----------------------------------------------------------------------------- |
| 01  | [CodeCity](https://github.com/evo-dev-solutions/codecity)                | ✅ Live            | [/codecity/](https://evo-dev-solutions.netlify.app/codecity/)                 |
| 02  | [DevDNA](https://github.com/evo-dev-solutions/devdna)                    | ✅ Live            | [/devdna/](https://evo-dev-solutions.netlify.app/devdna/)                     |
| 03  | [SystemLab](https://github.com/evo-dev-solutions/systemlab)              | ✅ Live            | [/systemlab/](https://evo-dev-solutions.netlify.app/systemlab/)               |
| 04  | [AgentOffice](https://github.com/evo-dev-solutions/agentoffice)          | ✅ Live            | [/agentoffice/](https://evo-dev-solutions.netlify.app/agentoffice/)           |
| 05  | [NetVision](https://github.com/evo-dev-solutions/netvision)              | ✅ Live            | [/netvision/](https://evo-dev-solutions.netlify.app/netvision/)               |
| 06  | EvoOS                                                                    | 🛠 In the workshop | —                                                                             |
| 07  | AI Inside                                                                | 🛠 In the workshop | —                                                                             |
| 08  | [ComputerInside](https://github.com/evo-dev-solutions/computer-inside)   | ✅ Live            | [/computer-inside/](https://evo-dev-solutions.netlify.app/computer-inside/)   |
| 09  | [EarthTimeline](https://github.com/evo-dev-solutions/earth-timeline)     | ✅ Live            | [/earth-timeline/](https://evo-dev-solutions.netlify.app/earth-timeline/)     |
| 10  | [PhysicsUniverse](https://github.com/evo-dev-solutions/physics-universe) | ✅ Live            | [/physics-universe/](https://evo-dev-solutions.netlify.app/physics-universe/) |
| 11  | [GitUniverse](https://github.com/evo-dev-solutions/git-universe)         | ✅ Live            | [/git-universe/](https://evo-dev-solutions.netlify.app/git-universe/)         |
| 12  | [SQL X-Ray](https://github.com/evo-dev-solutions/sql-xray)               | ✅ Live            | [/sql-xray/](https://evo-dev-solutions.netlify.app/sql-xray/)                 |
| 13  | [TrafficLab](https://github.com/evo-dev-solutions/trafficlab)            | ✅ Live            | [/trafficlab/](https://evo-dev-solutions.netlify.app/trafficlab/)             |
| 14  | [Web X-Ray](https://github.com/evo-dev-solutions/web-xray)               | ✅ Live            | [/web-xray/](https://evo-dev-solutions.netlify.app/web-xray/)                 |
| 15  | [AlgoVerse](https://github.com/evo-dev-solutions/algoverse)              | ✅ Live            | [/algoverse/](https://evo-dev-solutions.netlify.app/algoverse/)               |

Every demo opens in English and switches to French in one click (`?lang=fr`); the choice is shared across the portal and all projects.

## How this site is built

One Netlify site serves everything:

- `/` is this portal (plain HTML, CSS and a few lines of JavaScript, no framework).
- `/<slug>/` is each live project, built from its own repository by [`scripts/assemble.mjs`](scripts/assemble.mjs).
- Each project's security headers (CSP included) are re-scoped under its path in the root `_headers`.

```bash
npm run build   # clones or reuses ../<slug>, builds each live project, writes site/
npm run check   # sanity checks on the assembled site
```

To add a project, set its `status` to `live` in [`projects.json`](projects.json).

## Release policy

Fixes and new projects are tested on branches through free Netlify Deploy Previews. The production site is only updated from validated releases on `main`, to keep build credits for real traffic.

## License

[MIT](LICENSE) © Evo Dev Solutions
