const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

const regex = /<div class="work-category reveal fade-up delay-2">\s*<h3 class="category-title">3D CARTOON<\/h3>.*?<div class="work-category reveal fade-up delay-4">\s*<h3 class="category-title">VÍDEOS EDITADOS<\/h3>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/s;

const newWorks = `<div class="work-category reveal fade-up delay-2">
                    <h3 class="category-title">INTELIGÊNCIA ARTIFICIAL</h3>
                    <div class="gallery-wrapper no-gap">
                        <div class="gallery-track scroll-right" style="animation-duration: 40s;">
                            <!-- Set 1 -->
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao1.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao2.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao3.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio 5.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio1.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio2.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio3.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio4.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/framev1.png" alt="Realismo IA 1" class="gallery-img lightbox-trigger bw-interactive"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/frame2.png" alt="Realismo IA 2" class="gallery-img lightbox-trigger bw-interactive"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/frame3.png" alt="Realismo IA 3" class="gallery-img lightbox-trigger bw-interactive"></div>
                            <!-- Set 2 -->
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao1.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao2.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/animacao/animacao3.png" alt="3D Cartoon" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio 5.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio1.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio2.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio3.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/ensaio/ensaio4.png" alt="Ensaio Fotográfico" class="gallery-img lightbox-trigger bw-interactive" loading="lazy"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/framev1.png" alt="Realismo IA 1" class="gallery-img lightbox-trigger bw-interactive"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/frame2.png" alt="Realismo IA 2" class="gallery-img lightbox-trigger bw-interactive"></div>
                            <div class="gallery-item"><img src="ASSETS/frames/frame3.png" alt="Realismo IA 3" class="gallery-img lightbox-trigger bw-interactive"></div>
                        </div>
                    </div>
                </div>
                
                <div class="work-category reveal fade-up delay-3">
                    <h3 class="category-title">VÍDEOS EDITADOS</h3>
                    <div class="gallery-wrapper">
                        <div class="gallery-track scroll-left" style="animation-duration: 35s;">
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884061?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884090?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884117?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="CORTE_2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884137?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="GUTO_GALAMBA"></iframe></div></div>
                            
                            <!-- Set 2 -->
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884061?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884090?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884117?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="CORTE_2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884137?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="GUTO_GALAMBA"></iframe></div></div>
                            
                            <!-- Set 3 -->
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884061?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884090?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="VIVIANE_RODRIGUES"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884117?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="CORTE_2"></iframe></div></div>
                            <div class="gallery-item"><div class="video-iframe-wrapper bw-interactive"><iframe src="https://player.vimeo.com/video/1179884137?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" width="720" height="1280" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" title="GUTO_GALAMBA"></iframe></div></div>
                        </div>
                    </div>
                </div>

                <div class="work-category reveal fade-up delay-4">
                    <h3 class="category-title">PÁGINAS CRIADAS</h3>
                    <div class="gallery-wrapper no-gap">
                        <div class="gallery-track scroll-right" style="animation-duration: 35s;">
                            <!-- Set 1 -->
                            <div class="gallery-item"><img src="ASSETS/Sites/maze.png" alt="Maze Bank" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168188?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/axion.png" alt="Plataforma SaaS" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168195?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/lumina.png" alt="Lumina" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168217?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/sass pro.png" alt="Soft Pro" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168226?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/velora.png" alt="Velora" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168232?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            
                            <!-- Set 2 -->
                            <div class="gallery-item"><img src="ASSETS/Sites/maze.png" alt="Maze Bank" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168188?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/axion.png" alt="Plataforma SaaS" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168195?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/lumina.png" alt="Lumina" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168217?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/sass pro.png" alt="Soft Pro" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168226?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                            <div class="gallery-item"><img src="ASSETS/Sites/velora.png" alt="Velora" class="gallery-img lightbox-trigger bw-interactive" loading="lazy" data-video="https://player.vimeo.com/video/1180168232?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"></div>
                        </div>
                    </div>
                </div>`;

if (regex.test(content)) {
    const newContent = content.replace(regex, newWorks);
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log("Replaced successfully!");
} else {
    console.log("Regex did not match. Target content not found.");
}
