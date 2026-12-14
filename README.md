# Deen Teachings — video showcase website

A kid-friendly static site (Roboto font, no build step) that showcases Deen Teachings reels.
Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`.

## Add a new video

1. Make a web-sized copy and a poster image (from the folder with your reel):
   ```bash
   ffmpeg -i my_reel.mp4 -vf scale=720:1280 -c:v libx264 -crf 27 -c:a aac -b:a 96k -movflags +faststart videos/my-new-story.mp4
   ffmpeg -ss 4 -i my_reel.mp4 -frames:v 1 -vf scale=480:854 -q:v 4 posters/my-new-story.jpg
   ```
   Keep each video well under GitHub's 100 MB file limit (720p is usually 1–5 MB).
2. Add an entry to the `videos` list in `videos.json` (newest first is a good habit):
   ```json
   {
     "id": "my-new-story",
     "title": "My New Story",
     "subtitle": "Hadith · Sahih Muslim",
     "language": "Urdu",
     "categories": ["hadith", "urdu"],
     "file": "videos/my-new-story.mp4",
     "poster": "posters/my-new-story.jpg",
     "duration": 30
   }
   ```
3. Commit and push — the site updates in about a minute:
   ```bash
   git add -A && git commit -m "Add My New Story" && git push
   ```

## Social links

Put your channel URLs in `site.channels` in `videos.json` (YouTube, Instagram, Facebook,
WhatsApp channel). Empty ones show as “Coming soon”.

## Preview locally

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.
