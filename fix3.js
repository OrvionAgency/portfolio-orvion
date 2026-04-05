const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf-8');

const sitesInfo = [
  { img: "ASSETS/Sites/maze.png", alt: "Maze Bank", iframe: '<iframe src="https://player.vimeo.com/video/1180168188?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" width="1920" height="1080" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Maze Bank \u2014 Transforme seu futuro financeiro hoje mesmo - Google Chrome 2026-04-04 20-50-51"></iframe>' },
  { img: "ASSETS/Sites/axion.png", alt: "Plataforma SaaS", iframe: '<iframe src="https://player.vimeo.com/video/1180168195?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" width="1920" height="1080" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Plataforma SaaS Empresarial - Rede Industrial - Google Chrome 2026-04-04 20-49-23"></iframe>' },
  { img: "ASSETS/Sites/lumina.png", alt: "Lumina", iframe: '<iframe src="https://player.vimeo.com/video/1180168217?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" width="1920" height="1080" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Rituais de pele Lumina - Google Chrome 2026-04-04 20-50-05"></iframe>' },
  { img: "ASSETS/Sites/sass pro.png", alt: "Soft Pro", iframe: '<iframe src="https://player.vimeo.com/video/1180168226?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" width="1920" height="1080" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Soft Pro - Modelo Framer para Produtos SaaS de Startups - Google Chrome 2026-04-04 20-52-39"></iframe>' },
  { img: "ASSETS/Sites/velora.png", alt: "Velora", iframe: '<iframe src="https://player.vimeo.com/video/1180168232?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" width="1920" height="1080" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Velora \u2014 Creative Intelligence - Google Chrome 2026-04-04 20-52-01"></iframe>' }
];

let playIcon = `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; background: rgba(234, 88, 12, 0.9); border-radius: 50%; display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 5; box-shadow: 0 0 20px rgba(234,88,12,0.5);"><svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="none" style="margin-left: 4px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg></div>`;

let newGalleryHtml = `\n`;
for(let set=1; set<=2; set++) {
    newGalleryHtml += `                            <!-- Set ${set} -->\n`;
    for(let site of sitesInfo) {
        let encodedIframe = Buffer.from(site.iframe).toString('base64');
        newGalleryHtml += `                            <div class="gallery-item" style="position: relative; display: inline-block;">\n`;
        newGalleryHtml += `                                <img src="${site.img}" alt="${site.alt}" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-iframe-b64="${encodedIframe}">\n`;
        newGalleryHtml += `                                ${playIcon}\n`;
        newGalleryHtml += `                            </div>\n`;
    }
}
newGalleryHtml += `                        `;

const regex = /<h3 class="category-title">PÁGINAS CRIADAS<\/h3>\s*<div class="gallery-wrapper no-gap">\s*<div class="gallery-track scroll-right" style="animation-duration: 35s;">[\s\S]*?<\/div>\s*<\/div>/;

const newSection = `<h3 class="category-title">PÁGINAS CRIADAS</h3>
                    <div class="gallery-wrapper no-gap">
                        <div class="gallery-track scroll-right" style="animation-duration: 35s;">${newGalleryHtml}</div>
                    </div>`;

html = html.replace(regex, newSection);

// Update Lightbox logic:
let lightboxOld1 = `                let content = '';
                if (img.dataset.video) {
                    content = \`<div class="video-iframe-wrapper" style="width: 85vw; height: 47.8vw; max-width: 1400px; max-height: 787px; border: none; overflow: hidden; position: relative; border-radius: 16px;">
                        <iframe src="\${img.dataset.video}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Video Player"></iframe>
                    </div>\`;
                } else {
                    content = \`<img src="\${img.src}" alt="\${img.alt}" class="lightbox-image">\`;
                }

                // Show expanded image in modal
                lightboxContent.innerHTML = content;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';

                if (img.dataset.video && typeof Vimeo !== 'undefined') {
                    const iframe = lightboxContent.querySelector('iframe');
                    const player = new Vimeo.Player(iframe);
                    player.play().catch(function(e) { console.log("Autoplay error", e); });
                }`;

let lightboxOld2 = `                let content = '';
                if (img.dataset.video) {
                    content = \`<div class="video-iframe-wrapper" style="width: 85vw; height: 47.8vw; max-width: 1400px; max-height: 787px; border: none; overflow: hidden; position: relative; border-radius: 16px;">
                        <iframe src="\${img.dataset.video}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Video Player"></iframe>
                    </div>\`;
                } else {
                    content = \`<img src="\${img.src}" alt="\${img.alt}" class="lightbox-image">\`;
                }

                // Show expanded image in modal
                lightboxContent.innerHTML = content;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                if (img.dataset.video && typeof Vimeo !== 'undefined') {
                    const iframe = lightboxContent.querySelector('iframe');
                    const player = new Vimeo.Player(iframe);
                    player.play().catch(function(e) { console.log("Autoplay error", e); });
                }`;

let newLogic = `                let content = '';
                if (img.dataset.iframeB64) {
                    let decodedIframe = atob(img.dataset.iframeB64);
                    content = \`<div class="video-iframe-wrapper" style="width: 85vw; height: 47.8vw; max-width: 1400px; max-height: 787px; border: none; overflow: hidden; position: relative; border-radius: 16px;">
                        \${decodedIframe}
                    </div>\`;
                } else if (img.dataset.video) {
                    content = \`<div class="video-iframe-wrapper" style="width: 85vw; height: 47.8vw; max-width: 1400px; max-height: 787px; border: none; overflow: hidden; position: relative; border-radius: 16px;">
                        <iframe src="\${img.dataset.video}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" style="position:absolute;top:0;left:0;width:100%;height:100%;" title="Video Player"></iframe>
                    </div>\`;
                } else {
                    content = \`<img src="\${img.src}" alt="\${img.alt}" class="lightbox-image">\`;
                }

                lightboxContent.innerHTML = content;
                
                // Ensure dynamic iframes fill the container
                const dynamicIframe = lightboxContent.querySelector('iframe');
                if (dynamicIframe) {
                    dynamicIframe.style.position = 'absolute';
                    dynamicIframe.style.top = '0';
                    dynamicIframe.style.left = '0';
                    dynamicIframe.style.width = '100%';
                    dynamicIframe.style.height = '100%';
                    
                    if (typeof Vimeo !== 'undefined') {
                        const player = new Vimeo.Player(dynamicIframe);
                        player.play().catch(function(e) { console.log("Autoplay error", e); });
                    }
                }

                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';`;

if (html.includes(lightboxOld2)) {
    html = html.replace(lightboxOld2, newLogic);
} else if (html.includes(lightboxOld1)) {
    html = html.replace(lightboxOld1, newLogic);
} else {
    // If not matching perfectly, use regex to replace everything from "let content = '';" up to the end of the event listener
    const logicRegex = /let content = '';[\s\S]*?document\.body\.style\.overflow = 'hidden';/s;
    if (regex.test(html)) {
        html = html.replace(logicRegex, newLogic);
    }
}
fs.writeFileSync(filePath, html, 'utf-8');
console.log("Fixed Páginas Criadas!");
