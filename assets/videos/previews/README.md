# Video previews

Put short, **free promotional** teaser clips here (MP4/H.264, ideally under 5–10 MB each).

Then add them to `assets/js/config.js → gallery.items`, for example:

```js
{ type: "video", src: "assets/videos/previews/teaser.mp4", poster: "assets/images/gallery/thumbs/teaser.jpg",
  width: 1080, height: 1920, category: "Videos", alt: "Short teaser clip", caption: "Teaser" },
```

⚠️ Everything in this folder is publicly downloadable. Never upload paid or subscriber-only videos.
GitHub rejects single files larger than 100 MB.
