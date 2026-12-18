# Beach Buggy Racing Webport

> A browser-based port of Beach Buggy Racing. Play through a modern web browser without installing the original game.

## Play Online

**[Play Beach Buggy Racing](https://8hrwallah.github.io/beach-buggy-web-port/)**

This is the online build hosted by the original webport repository. This repository is a separate mirror; it does not currently have its own hosted version.

## About This Repository

This repository contains a copy of the webport originally published by [8hrwallah](https://github.com/8hrwallah/beach-buggy-web-port).

The game is loaded in the browser using WebAssembly. Its files are downloaded as needed, so the first load can take a while and requires a stable Internet connection.

## Requirements

* A modern, up-to-date web browser.
* JavaScript and WebAssembly enabled.
* WebGPU support enabled in the browser and available on the device.
* A device with enough memory and graphics performance to run the game.
* An Internet connection to load the game files.

Performance and compatibility depend on your browser, operating system, graphics hardware and available memory. Phones, tablets and lower-powered computers may have reduced performance or may not be compatible.

## Resolution and Performance

The game starts at **1280 × 720** by default. You can change the render resolution through the URL:

| Parameter | Description |
|---|---|
| `?res=native` | Uses the browser window's size, capped to avoid excessively large render targets. |
| `?res=1920x1080` | Sets a custom render resolution. Replace the dimensions with the resolution you want. |
| `?fps=1` | Shows the FPS and frame-time counter. |
| `?fps=0` | Hides the FPS counter. |

Example:

```
https://8hrwallah.github.io/beach-buggy-web-port/?res=native
```

You can also press **Ctrl + Shift + F** to toggle the FPS counter. The setting is remembered by the browser unless `?fps=1` or `?fps=0` overrides it.

If the game runs slowly, try a lower custom resolution, close other applications, and make sure your browser is using hardware acceleration.

## Updating

The online version may receive updates independently of this mirror.

To get the latest files from this repository, pull the latest changes or download the repository again. A downloaded copy or fork does not update automatically.

## Troubleshooting

**The game stays on the loading screen:** Check your Internet connection and reload the page. The game downloads a large amount of data, especially on the first visit.

**The game fails to start:** Update your browser and check that JavaScript, WebAssembly and WebGPU are available and enabled.

**Low FPS or stuttering:** Try `?res=1280x720` or a lower resolution, close background applications, and check that hardware acceleration is enabled.

**The game displays an error while downloading files:** Reload the page and check your connection. Some networks, browsers or hosting configurations may block required file requests.

**Changes are not showing up:** Force a reload with Ctrl + F5, or clear the cached site data and load the game again.

## Offline Mode and Limitations

This webport downloads game code and data from the hosting server while it runs. The repository does not currently include a documented offline mode or a service worker that guarantees offline play.

An Internet connection is therefore required to load the game files. Do not assume that previously downloaded files or saved browser data are enough to run the game offline.

## Game Information

| Feature | Details |
|---|---|
| Name | Beach Buggy Racing |
| Type | Webport |
| Platform | Web browser |
| Technologies | HTML5, JavaScript, WebAssembly, WebGPU |
| Original game | Beach Buggy Racing |

## Credits and Disclaimer

* **Vector Unit:** Creator of the original Beach Buggy Racing.
* **8hrwallah:** Publisher of the original webport repository.
* **Ale7208:** Maintainer of this repository mirror.

Beach Buggy Racing and its related assets belong to their respective rights holders. This is an unofficial browser port and is not affiliated with, endorsed by, or supported by Vector Unit. This repository is a mirror of the original webport project; credit for the original work remains with its creator.
