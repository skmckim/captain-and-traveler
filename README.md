# The Captain & the Traveler

Use a personal GitHub account. A public repository exposes the family message, names and catalog. Review index.html before publishing. Never put secrets or private pictures in the repository.

1. Create a public repository named captain-and-traveler.
2. Unzip the package. Upload the files together to the root of main. Check that index.html is at the top level.
3. In Settings → Pages choose Deploy from a branch, main and /(root). Save and use the published URL once ready.
4. Open the site in Chrome on each phone. Select the right profile and use Add to Home screen. Test a video and a camera. Bookmarks and stamps are local to each browser. The standalone file and website have separate storage.

## Editing catalog.json

Edit the entry's source and commit to main. Keep each numeric id stable to preserve saved stamps. Use an 11-character video ID for regular YouTube videos and keep note empty. For a camera use a full HTTPS URL, a nonempty note and a time zone like Europe/Paris or America/Chicago. Set collections to the exact existing collection names. Add new entries at the end with the next id. Keep 13 as the recorded Notre-Dame tour and 41 as the camera with that fallback. Reload after Pages finishes publishing.

The site needs internet access. Use the separate standalone HTML file for local testing without a server. For local testing of this folder run python3 -m http.server 8000 --bind 127.0.0.1 and open http://127.0.0.1:8000.
