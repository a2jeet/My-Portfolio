# Portfolio media

The complete media collection is stored directly in this repository, not as Git LFS pointers or external links. Downloading this branch as a ZIP includes the complete media collection.

- `social/post-01` through `post-30`: original social images, with their original JPG/PNG formats.
- `carousels/carousel-01` through `carousel-03`: original PDF/JPG files and generated JPG slides for web display.
- `videos/video-01.mp4` through `video-04.mp4`: playable video files, plus JPG preview posters. Videos 1 and 2 are web-optimized copies to fit the upload connector limit; Videos 3 and 4 retain the original bytes.
- `manifest.json`: original names mapped to the new paths, byte sizes and SHA-256 checksums.

Images, PDFs, and Videos 3 and 4 are renamed copies with unchanged bytes. Videos 1 and 2 retain the original 1920×1080 resolution, full duration and audio with re-encoding; their original and repository checksums are recorded in the manifest. Matching or duplicate artwork has been retained so every supplied file is included. Run the portfolio through a static web server for the best playback experience.
