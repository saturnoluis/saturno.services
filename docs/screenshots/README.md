# Screenshot archive

Full-page captures of every routed view, generated from the production build
and published to the `screenshots-latest` GitHub release.

Files use the taxonomy `{size}-{theme}-{view}.jpg`, where `size` is `mobile`,
`tablet`, or `desktop`; `theme` is `dark` or `light`; and `view` is the route
name.

| View             | Mobile                                                                        | Tablet                                                                        | Desktop                                                                         |
| ---------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Home             | [dark][mobile-dark-home] · [light][mobile-light-home]                         | [dark][tablet-dark-home] · [light][tablet-light-home]                         | [dark][desktop-dark-home] · [light][desktop-light-home]                         |
| About me         | [dark][mobile-dark-about-me] · [light][mobile-light-about-me]                 | [dark][tablet-dark-about-me] · [light][tablet-light-about-me]                 | [dark][desktop-dark-about-me] · [light][desktop-light-about-me]                 |
| Contact          | [dark][mobile-dark-contact] · [light][mobile-light-contact]                   | [dark][tablet-dark-contact] · [light][tablet-light-contact]                   | [dark][desktop-dark-contact] · [light][desktop-light-contact]                   |
| Services         | [dark][mobile-dark-services] · [light][mobile-light-services]                 | [dark][tablet-dark-services] · [light][tablet-light-services]                 | [dark][desktop-dark-services] · [light][desktop-light-services]                 |
| Portfolio        | [dark][mobile-dark-portfolio] · [light][mobile-light-portfolio]               | [dark][tablet-dark-portfolio] · [light][tablet-light-portfolio]               | [dark][desktop-dark-portfolio] · [light][desktop-light-portfolio]               |
| Wallpaper editor | [dark][mobile-dark-wallpaper-editor] · [light][mobile-light-wallpaper-editor] | [dark][tablet-dark-wallpaper-editor] · [light][tablet-light-wallpaper-editor] | [dark][desktop-dark-wallpaper-editor] · [light][desktop-light-wallpaper-editor] |

Captured with a 2× device scale factor, Spanish copy, and the default wallpaper.
The viewports are 390×844 (mobile), 768×1024 (tablet), and 1440×1000 (desktop).
Scrollable views are expanded to their full content height before capture.

Local runs write the images into this folder, which is gitignored. The links
above point to the published release archive. Regenerate and publish them with:

```bash
npm run screenshots:install   # once, downloads Playwright Chromium
npm run screenshots           # build, preview, and overwrite the local images
```

Then run the **Screenshot archive** workflow from the GitHub Actions tab to
upload the new images to the release.

[mobile-dark-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-home.jpg
[mobile-light-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-home.jpg
[tablet-dark-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-home.jpg
[tablet-light-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-home.jpg
[desktop-dark-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-home.jpg
[desktop-light-home]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-home.jpg
[mobile-dark-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-about-me.jpg
[mobile-light-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-about-me.jpg
[tablet-dark-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-about-me.jpg
[tablet-light-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-about-me.jpg
[desktop-dark-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-about-me.jpg
[desktop-light-about-me]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-about-me.jpg
[mobile-dark-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-contact.jpg
[mobile-light-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-contact.jpg
[tablet-dark-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-contact.jpg
[tablet-light-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-contact.jpg
[desktop-dark-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-contact.jpg
[desktop-light-contact]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-contact.jpg
[mobile-dark-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-services.jpg
[mobile-light-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-services.jpg
[tablet-dark-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-services.jpg
[tablet-light-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-services.jpg
[desktop-dark-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-services.jpg
[desktop-light-services]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-services.jpg
[mobile-dark-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-portfolio.jpg
[mobile-light-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-portfolio.jpg
[tablet-dark-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-portfolio.jpg
[tablet-light-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-portfolio.jpg
[desktop-dark-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-portfolio.jpg
[desktop-light-portfolio]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-portfolio.jpg
[mobile-dark-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-dark-wallpaper-editor.jpg
[mobile-light-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/mobile-light-wallpaper-editor.jpg
[tablet-dark-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-dark-wallpaper-editor.jpg
[tablet-light-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/tablet-light-wallpaper-editor.jpg
[desktop-dark-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-dark-wallpaper-editor.jpg
[desktop-light-wallpaper-editor]: https://github.com/saturnoluis/saturno.services/releases/download/screenshots-latest/desktop-light-wallpaper-editor.jpg
