# Share card

From the repository root on Linux with Playwright 1.64.0’s Chromium installed, run

```sh
npx -y playwright@1.64.0 screenshot --browser chromium --viewport-size 1200,630 "file://$PWD/design/share-card.html" static/share-card.png
```

The desktop screenshot uses a device scale factor of 1. Keep the 1200 × 630 viewport so the centered headline also fits a square crop.
