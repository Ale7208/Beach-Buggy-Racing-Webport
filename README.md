# Beach Buggy Racing Webport

> A browser-based port of Beach Buggy Racing. Play through a modern web browser without installing the original game.

## Play Online

**[Play Beach Buggy Racing](https://bb-racing-webport.pages.dev)**

This is the online build hosted by this repository. The repository is maintained as a webport mirror based on the original project.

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
https://bb-racing-webport.pages.dev/?res=native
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

Both versions support offline play, but **both require an initial online load**. Open the version you want to use while connected to the Internet and let it finish loading and caching its required files. Only after this first online setup can the cached content be reused offline.

- **Hosted version:** The service worker (`sw.js`) caches game assets in the background. After the first online load has completed and the required files have been cached, the hosted version can be opened again without an Internet connection.
- **Single-file version:** Open [single-file.html](single-file.html) online and let the game download its files. It uses the browser's Cache Storage to save downloaded files from jsDelivr, including the game script, WASM fragments and data blocks. It does not require a separate service worker.
- **Same browser and origin:** Cached files belong to the browser profile and website origin that stored them. They are not automatically shared with other browsers or devices.
- **Only downloaded files are available offline:** The single-file version downloads game data on demand. Files or data blocks that have never been requested will not be available offline until they have been downloaded.
- **Storage limits:** Offline availability depends on the browser retaining the cache. Storage quotas, low device storage, private browsing or browser cleanup may prevent caching or remove cached files.
- **Initial setup:** Both versions need an Internet connection for their first load so the browser can store the required files. The single-file version must be served from HTTPS or localhost for its persistent browser cache to work; opening it directly as a `file://` page is not supported for reliable offline caching.
- **Updates:** Cached files may remain from an earlier version. If an update causes problems, reconnect to the Internet and clear the site's stored data/cache before loading the latest version again.

Offline play is not guaranteed if required files have not been downloaded or the browser removes its stored cache. Any game feature that needs an online service will still require an Internet connection.

## Game Information

| Feature | Details |
|---|---|
| Name | Beach Buggy Racing |
| Type | Webport |
| Platform | Web browser |
| Game version | Microsoft Store version |
| Technologies | HTML5, JavaScript, WebAssembly, WebGPU |
| Original game | Beach Buggy Racing |

## Credits and Disclaimer

* **Vector Unit:** Creator of the original Beach Buggy Racing.
* **8hrwallah:** Publisher of the original webport repository.
* **Ale7208:** Maintainer of this repository.

Beach Buggy Racing and its related assets belong to their respective rights holders. This is an unofficial browser port and is not affiliated with, endorsed by, or supported by Vector Unit. This repository is based on the original webport project; credit for the original work remains with its creator.
