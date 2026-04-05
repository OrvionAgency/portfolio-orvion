const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf-8');

// The items without data-iframe-b64, just plain images that trigger lightbox as images.
// "esqueça os videos nas paginas" -> remove video attributes.
const sitesInfo = [
  { img: "ASSETS/Sites/maze.png", alt: "Maze Bank" },
  { img: "ASSETS/Sites/axion.png", alt: "Plataforma SaaS" },
  { img: "ASSETS/Sites/lumina.png", alt: "Lumina" },
  { img: "ASSETS/Sites/sass pro.png", alt: "Soft Pro" },
  { img: "ASSETS/Sites/velora.png", alt: "Velora" }
];

let newGalleryHtml = `\n`;
for(let set=1; set<=2; set++) {
    newGalleryHtml += `                            <!-- Set ${set} -->\n`;
    for(let site of sitesInfo) {
        newGalleryHtml += `                            <div class="gallery-item"><img src="${site.img}" alt="${site.alt}" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>\n`;
    }
}
newGalleryHtml += `                        `;

const regex = /<h3 class="category-title">PÁGINAS CRIADAS<\/h3>\s*<div class="gallery-wrapper no-gap">\s*<div class="gallery-track scroll-right" style="animation-duration: 35s;">[\s\S]*?<\/div>\s*<\/div>/;

const newSection = `<h3 class="category-title">PÁGINAS CRIADAS</h3>
                    <div class="gallery-wrapper no-gap">
                        <div class="gallery-track scroll-right" style="animation-duration: 35s;">${newGalleryHtml}</div>
                    </div>`;

html = html.replace(regex, newSection);

fs.writeFileSync(filePath, html, 'utf-8');
console.log("Reverted Paginas Criadas to plain images without stylized player.");
