const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. Add "no-gap" to VÍDEOS EDITADOS gallery-wrapper
content = content.replace(
    /(<h3 class="category-title">VÍDEOS EDITADOS<\/h3>\s*)<div class="gallery-wrapper">/g,
    '$1<div class="gallery-wrapper no-gap">'
);

// 2. Add controls=0 to the VÍDEOS EDITADOS iframes to hide the central play button
content = content.replace(
    /src="https:\/\/player\.vimeo\.com\/video\/(1179884[0-9]{3})\?([^"]+)"/g,
    function(match, videoId, params) {
        if (!params.includes('controls=0')) {
            return `src="https://player.vimeo.com/video/${videoId}?${params}&amp;controls=0"`;
        }
        return match;
    }
);

// 3. Update the lightbox trigger JS to use Vimeo Player to force play
const lightboxJsStart = `lightboxContent.innerHTML = content;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';`;

const lightboxJsUpdated = `lightboxContent.innerHTML = content;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                if (img.dataset.video && typeof Vimeo !== 'undefined') {
                    const iframe = lightboxContent.querySelector('iframe');
                    const player = new Vimeo.Player(iframe);
                    player.play().catch(function(e) { console.log("Autoplay error", e); });
                }`;

if (content.includes(lightboxJsStart) && !content.includes('const player = new Vimeo.Player(iframe);')) {
    content = content.replace(lightboxJsStart, lightboxJsUpdated);
}

fs.writeFileSync(filePath, content, 'utf-8');
console.log("Updated correctly!");
