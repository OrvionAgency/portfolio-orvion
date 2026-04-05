const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf-8');

const meteorScript = `
    <!-- Upward Meteors -->
    <div class="meteor-shower" style="position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden;"></div>
    <script>
        const meteorContainer = document.querySelector('.meteor-shower');

        function spawnMeteor() {
            if (!meteorContainer) return;
            const meteor = document.createElement('div');
            
            const length = Math.random() * 150 + 80;
            const width = Math.random() * 1.5 + 0.5;
            const duration = Math.random() * 2 + 1.5; // Fast! upward
            const startX = Math.random() * 100;
            const opacity = Math.random() * 0.8 + 0.2;
            
            meteor.style.cssText = \`
                position: absolute;
                bottom: -\${length}px;
                left: \${startX}vw;
                width: \${width}px;
                height: \${length}px;
                background: linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%);
                border-radius: 2px;
                opacity: \${opacity};
                filter: drop-shadow(0 0 6px rgba(255,255,255,0.8));
                will-change: transform;
                transition: transform \${duration}s linear;
                transform: translateY(0);
            \`;
            
            meteorContainer.appendChild(meteor);

            // trigger reflow
            void meteor.offsetWidth;

            meteor.style.transform = \`translateY(-\${window.innerHeight + length + 200}px)\`;

            setTimeout(() => {
                meteor.remove();
            }, duration * 1000);

            // spawn next
            setTimeout(spawnMeteor, Math.random() * 1000 + 300); 
        }

        // Start a few concurrent meteor loops
        for(let i=0; i<6; i++) {
            setTimeout(spawnMeteor, Math.random() * 3000);
        }
    </script>
</body>`;

// Avoid duplicate injection
if (!html.includes('class="meteor-shower"')) {
    html = html.replace('</body>', meteorScript);
    fs.writeFileSync(filePath, html, 'utf-8');
    console.log("Meteors added successfully!");
} else {
    console.log("Meteors already exist.");
}
