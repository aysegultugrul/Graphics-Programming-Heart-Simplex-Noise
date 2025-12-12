const SimplexNoise = (function() {
    const perm = new Uint8Array([151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225, 140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148, 247, 120, 230, 252, 192, 219, 54, 114, 250, 153, 191, 115, 164, 107, 189, 217, 182, 9, 79, 70, 66, 254, 143, 84, 83, 134, 112, 198, 119, 249, 185, 209, 105, 71, 108, 200, 244, 188, 139, 145, 129, 241, 179, 197, 150, 106, 253, 238, 196, 165, 138, 68, 174, 255, 127, 144, 20, 171, 92, 48, 180, 42, 242, 210, 202, 117, 74, 181, 87, 34, 60, 231, 88, 208, 111, 64, 3, 221, 1, 251, 199, 175, 113, 162, 118, 128, 205, 235, 63, 193, 24, 49, 166, 130, 16, 243, 172, 109, 141, 89, 2, 110, 178, 41, 25, 211, 104, 126, 61, 206, 215, 177, 40, 246, 135, 152, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    const grad3 = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
    const F2 = 0.5 * (Math.sqrt(3) - 1);
    const G2 = (3 - Math.sqrt(3)) / 6;
    function dot(g, x, y) { return g[0] * x + g[1] * y; }
    return {
        noise2D: function(xin, yin) {
            let n0, n1, n2;
            let s = (xin + yin) * F2;
            let i = Math.floor(xin + s);
            let j = Math.floor(yin + s);
            let t = (i + j) * G2;
            let X0 = i - t; let Y0 = j - t;
            let x0 = xin - X0; let y0 = yin - Y0;
            let i1, j1;
            if (x0 > y0) { i1 = 1; j1 = 0; } else { i1 = 0; j1 = 1; }
            let x1 = x0 - i1 + G2; let y1 = y0 - j1 + G2;
            let x2 = x0 - 1 + 2 * G2; let y2 = y0 - 1 + 2 * G2;
            i &= 255; j &= 255;
            let gi0 = perm[i + perm[j]] % 12;
            let gi1 = perm[i + i1 + perm[j + j1]] % 12;
            let gi2 = perm[i + 1 + perm[j + 1]] % 12;
            let t0 = 0.5 - x0 * x0 - y0 * y0;
            if (t0 < 0) n0 = 0; else { t0 *= t0; n0 = t0 * t0 * dot(grad3.slice(gi0 * 3), x0, y0); }
            let t1 = 0.5 - x1 * x1 - y1 * y1;
            if (t1 < 0) n1 = 0; else { t1 *= t1; n1 = t1 * t1 * dot(grad3.slice(gi1 * 3), x1, y1); }
            let t2 = 0.5 - x2 * x2 - y2 * y2;
            if (t2 < 0) n2 = 0; else { t2 *= t2; n2 = t2 * t2 * dot(grad3.slice(gi2 * 3), x2, y2); }
            return 70.0 * (n0 + n1 + n2);
        }
    }
})();

let audioCtx;
let analyser;
let dataArray;
let bufferLength;
let currentMusicEnergy = 0;
let currentTrebleEnergy = 0;
const ENERGY_SMOOTHING = 0.1; 
const BASS_ZOOM_FACTOR = 0.15; 
const LYRICS_START_TIME = 7.0; 
const BASS_SWING_BOOST = 1.8; 

function setupAudio(audioElement) {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256; 
        bufferLength = analyser.frequencyBinCount; 
        dataArray = new Uint8Array(bufferLength); 
        const source = audioCtx.createMediaElementSource(audioElement);
        source.connect(analyser); 
        analyser.connect(audioCtx.destination); 
    }
}

class Star {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.size = Math.random() * 2 + 0.5; 
        this.baseAlpha = Math.random() * 0.5 + 0.1; 
        this.twinklePhase = Math.random() * Math.PI * 2;
    }
    draw(ctx, trebleEnergy) {
        const twinkle = Math.sin(Date.now() * 0.003 + this.twinklePhase) * 0.1;
        const musicBoost = trebleEnergy * 0.8; 
        
        let alpha = this.baseAlpha + twinkle + musicBoost;
        if (alpha > 1) alpha = 1;
        if (alpha < 0) alpha = 0;

        ctx.fillStyle = `rgba(255, 255, 220, ${alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y;
        this.vx = (Math.random() - 0.5) * 3; 
        this.vy = (Math.random() - 1) * 3; 
        this.color = color;
        this.radius = 3.5 + Math.random() * 2.0; 
        this.life = 50; 
        this.maxLife = 50;
    }
    update() {
        this.x += this.vx; this.y += this.vy;
        this.vy += 0.08; 
        this.life -= 1;
    }
    draw(ctx) {
        ctx.globalCompositeOperation = 'lighter';
        const alpha = this.life / this.maxLife;
        const hslaMatch = this.color.match(/hsla\((\d+),\s*([\d\.]+)%,\s*([\d\.]+)%/);
        let dynamicColor = this.color;
        if (hslaMatch) {
            const h = hslaMatch[1]; const s = hslaMatch[2]; const l = hslaMatch[3]; 
            dynamicColor = `hsla(${h}, ${s}%, ${l}%, ${alpha.toFixed(2)})`;
        } else {
            dynamicColor = this.color.replace(/,\s*[\d\.]+\)/, `, ${alpha.toFixed(2)})`);
        }
        ctx.fillStyle = dynamicColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * (alpha * 1.0 + 0.5), 0, Math.PI * 2); 
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
    }
}

let yesButtonScale = 1.0; 
const MAX_SCALE = 20.0; 
const SCALE_INCREMENT = 1.2; 

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas(); 

const introScreen = document.getElementById('intro-screen');
const questionText = document.getElementById('question-text');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

noBtn.addEventListener('click', () => {
    yesButtonScale *= SCALE_INCREMENT; 
    yesButtonScale = Math.min(yesButtonScale, MAX_SCALE);

    yesBtn.style.transform = `scale(${yesButtonScale})`;
    yesBtn.style.transition = 'transform 0.8s ease-out'; 
    
    const initialYesWidth = yesBtn.offsetWidth; 
    const currentYesWidth = initialYesWidth * yesButtonScale; 
    
    const displacement = (currentYesWidth - initialYesWidth) / 2;
    
    noBtn.style.transform = `translateX(${displacement}px)`; 
    noBtn.style.transition = 'transform 0.8s ease-out';
    
    if (yesButtonScale >= MAX_SCALE) {
        questionText.textContent = "EVET ARTIK HER ŞEYİ KAPLIYOR!";
        noBtn.style.opacity = '0';
        noBtn.style.pointerEvents = 'none';
        noBtn.style.transform = `translateX(${displacement}px) translateY(100vh)`; 
    } else {
        questionText.textContent = "HAYIR YANLIŞ CEVAP!";
    }

    yesBtn.style.boxShadow = '0 0 20px rgba(255, 105, 180, 0.8)';
    yesBtn.style.backgroundColor = 'rgba(255, 105, 180, 0.1)';
});


yesBtn.addEventListener('click', () => {
    const audioEl = document.getElementById('myAudio');
    if (audioEl) {
        setupAudio(audioEl);
        if (audioCtx.state === 'suspended') { audioCtx.resume(); }
        audioEl.volume = 1.0; 
        audioEl.play().catch(e => { console.log("Hata:", e); });
        
        requestAnimationFrame(drawScene);
    }

    introScreen.style.opacity = '0';
    setTimeout(() => {
        introScreen.style.display = 'none';
        canvas.style.display = 'block';
       
        createStars(); 
        createFlowerBouquet();
        startGenerativeArt();
    }, 1000);
});

function cubicBezier(t, points) {
    const P0 = points[0]; const P1 = points[1]; const P2 = points[2]; const P3 = points[3];
    const mt = 1 - t; const mt2 = mt * mt; const mt3 = mt2 * mt;
    const t2 = t * t; const t3 = t2 * t;
    const x = mt3 * P0.x + 3 * mt2 * t * P1.x + 3 * mt * t2 * P2.x + t3 * P3.x;
    const y = mt3 * P0.y + 3 * mt2 * t * P1.y + 3 * mt * t2 * P2.y + t3 * P3.y;
    return { x, y };
}

function drawBezier(points, color, lineWidth, fill = false) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let t = 0.01; t <= 1; t += 0.01) {
        const p = cubicBezier(t, points);
        ctx.lineTo(p.x, p.y);
    }
    if (fill) {
        ctx.lineTo(points[3].x, points[3].y);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
}

let flowerBouquet = [];
let stars = []; 
let particles = []; 
let animationTime = 0; 
let isZoomingIn = false; 
let currentZoomTarget = null; 
let currentZoomScale = 1; 

const MAX_ZOOM = 4.0; 
const ZOOM_IN_SPEED = 0.03; 
const ZOOM_OUT_SPEED = 0.02; 
const SWING_AMOUNT = 12; 
const NOISE_SCALE = 0.01; 
const BASE_PETAL_LENGTH = 55; 
const PETAL_LENGTH_VARIATION = 15; 
const BASS_THRESHOLD = 0.65; 
const STEM_COLOR = 'rgba(50, 150, 50, 0.8)';
let lastBeatFrame = 0; 

function createRoundPetal(center, baseAngle, length, phaseOffset, baseHue) {
    const P_tip_base = { x: center.x + Math.cos(baseAngle) * length, y: center.y + Math.sin(baseAngle) * length };
    const angleOffset = Math.PI / 8; 
    const controlLength = length * 0.4; 
    const P0_1 = { x: center.x, y: center.y };
    const P1_1 = { x: center.x + Math.cos(baseAngle + angleOffset) * controlLength, y: center.y + Math.sin(baseAngle + angleOffset) * controlLength };
    const P2_1 = { x: center.x + Math.cos(baseAngle + angleOffset / 2) * (length * 0.9), y: center.y + Math.sin(baseAngle + angleOffset / 2) * (length * 0.9) };
    const P0_2 = { x: center.x, y: center.y }; 
    const P1_2 = { x: center.x + Math.cos(baseAngle - angleOffset) * controlLength, y: center.y + Math.sin(baseAngle - angleOffset) * controlLength };
    const P2_2 = { x: center.x + Math.cos(baseAngle - angleOffset / 2) * (length * 0.9), y: center.y + Math.sin(baseAngle - angleOffset / 2) * (length * 0.9) };
    return { P_tip_base, curve1: [P0_1, P1_1, P2_1, P_tip_base], curve2: [P0_2, P1_2, P2_2, P_tip_base], baseHue, phase: phaseOffset, lineWidth: 1.5, noiseOffsetX: Math.random() * 100, noiseOffsetY: Math.random() * 100 };
}

function createStem(flowerCenter, bouquetBaseX, bouquetBaseY) {
    const baseP = { x: bouquetBaseX + (Math.random() - 0.5) * 80, y: bouquetBaseY }; 
    const P1 = { x: baseP.x + (Math.random() - 0.5) * 80, y: canvas.height * 0.7 + (Math.random() - 0.5) * 30 };
    const P2 = { x: flowerCenter.x + (Math.random() - 0.5) * 30, y: flowerCenter.y + 50 + (Math.random() * 20) };
    return [baseP, P1, P2, flowerCenter]; 
}

function createStars() {
    stars = [];
    for(let i = 0; i < 150; i++) { 
        stars.push(new Star());
    }
}

function createFlowerBouquet() {
    flowerBouquet = [];
    const bouquetCenterX = canvas.width / 2;
    const bouquetCenterY = canvas.height * 0.40; 
    const bouquetBaseY = canvas.height * 0.9; 

    let heartPoints = [];
    for (let t = 0; t < Math.PI * 2; t += 0.05) {
        const scale = 13; 
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
        
        heartPoints.push({
            x: bouquetCenterX + hx * scale,
            y: bouquetCenterY + hy * scale
        });
    }

    let selectedPoints = [heartPoints[0]]; 
    let lastSelected = heartPoints[0];
    const SPACING = 55; 

    for (let i = 1; i < heartPoints.length; i++) {
        const p = heartPoints[i];
        const dx = p.x - lastSelected.x;
        const dy = p.y - lastSelected.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        if (dist >= SPACING) {
            selectedPoints.push(p);
            lastSelected = p;
        }
    }
    
    const first = selectedPoints[0];
    const last = selectedPoints[selectedPoints.length - 1];
    const loopDist = Math.sqrt(Math.pow(last.x - first.x, 2) + Math.pow(last.y - first.y, 2));
    if (loopDist < SPACING * 0.8) {
        selectedPoints.pop(); 
    }

    selectedPoints.forEach(center => {
        center.x += (Math.random() - 0.5) * 10;
        center.y += (Math.random() - 0.5) * 10;

        const baseHue = Math.floor(Math.random() * 360);
        const numPetals = 8 + Math.floor(Math.random() * 3); 
        const petalLength = BASE_PETAL_LENGTH + Math.random() * PETAL_LENGTH_VARIATION; 
        const petals = [];

        for (let j = 0; j < numPetals; j++) {
            const petalAngle = (j / numPetals) * 2 * Math.PI;
            const phase = Math.random() * Math.PI * 2; 
            petals.push(createRoundPetal(center, petalAngle, petalLength, phase, baseHue));
        }

        const stemPoints = createStem(center, bouquetCenterX, bouquetBaseY);

        flowerBouquet.push({ 
            center, petals, stem: stemPoints, 
            hue: baseHue, 
            targetHue: baseHue,
            shouldEmitParticles: false,
            isColored: false 
        });
    });
}


function drawScene() {
    if (analyser) {
        analyser.getByteFrequencyData(dataArray); 
        
        let sum = 0; const bassRange = 8; 
        for (let i = 0; i < bassRange; i++) sum += dataArray[i];
        const avgEnergy = sum / bassRange;
        const normalizedEnergy = avgEnergy / 255; 
        currentMusicEnergy = currentMusicEnergy * (1 - ENERGY_SMOOTHING) + normalizedEnergy * ENERGY_SMOOTHING;

        let trebleSum = 0;
        const startTreble = Math.floor(bufferLength * 0.6); 
        for (let i = startTreble; i < bufferLength; i++) trebleSum += dataArray[i];
        const avgTreble = trebleSum / (bufferLength - startTreble);
        const normalizedTreble = avgTreble / 255;
        currentTrebleEnergy = currentTrebleEnergy * 0.8 + normalizedTreble * 0.2;
    }

    const audioEl = document.getElementById('myAudio');
    const currentTime = audioEl ? audioEl.currentTime : 0; 
    const fadeFactor = Math.min(1, currentTime / LYRICS_START_TIME);

    ctx.setTransform(1, 0, 0, 1, 0, 0); 
    ctx.fillStyle = '#0a0a0a'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => star.draw(ctx, currentTrebleEnergy));

    if (isZoomingIn) {
        currentZoomScale += ZOOM_IN_SPEED; 
        if (currentZoomScale >= MAX_ZOOM) currentZoomScale = MAX_ZOOM;
    } else if (currentZoomScale > 1) {
        currentZoomScale -= ZOOM_OUT_SPEED;
        if (currentZoomScale < 1) { currentZoomScale = 1; currentZoomTarget = null; }
    }
    const BASS_ZOOM_EFFECT = currentMusicEnergy * 0.15; 
    let finalZoomScale = currentZoomScale + BASS_ZOOM_EFFECT;
    if (finalZoomScale > MAX_ZOOM * 1.1) finalZoomScale = MAX_ZOOM * 1.1; 
    
    if (currentZoomTarget) {
        const targetX = currentZoomTarget.x; const targetY = currentZoomTarget.y;
        ctx.translate(canvas.width / 2, canvas.height / 2); 
        ctx.scale(finalZoomScale, finalZoomScale); 
        ctx.translate(-targetX, -targetY); 
    }

    if (fadeFactor >= 1) {
        if (currentMusicEnergy > BASS_THRESHOLD) {
            if (animationTime - lastBeatFrame > 15) { 
                const amount = 1 + Math.floor(Math.random() * 2);
                for(let k=0; k<amount; k++){
                    if(flowerBouquet.length > 0) {
                        const randomIndex = Math.floor(Math.random() * flowerBouquet.length);
                        const selectedFlower = flowerBouquet[randomIndex];

                        // DOKUNULAN ÇİÇEK DÖNÜŞSÜN
                        if (!selectedFlower.isColored) {
                            selectedFlower.isColored = true; // Beyazsa renkli yap
                        } else {
                            // Zaten renkliyse rengini değiştir
                            selectedFlower.targetHue += 137 + Math.random() * 100; 
                        }
                        
                        selectedFlower.shouldEmitParticles = true; 
                    }
                }
                lastBeatFrame = animationTime;
            }
        }

        flowerBouquet.forEach(flower => {
            flower.hue += (flower.targetHue - flower.hue) * 0.05;
            if (flower.shouldEmitParticles && (animationTime - lastBeatFrame) > 5) {
                flower.shouldEmitParticles = false;
            }
        });
    }

    flowerBouquet.forEach(flower => { drawBezier(flower.stem, STEM_COLOR, 2.5); });

    let finalOpacity = 0.8; 
    const PARTICLE_RATE_THRESHOLD = 0.3; 
    
    const MINIMAL_WOBBLE = 8.0; 
    const BASE_DEFORMATION = 12;
    const BASE_SWING = SWING_AMOUNT; 
    const BASS_DEFORMATION_BOOST = 40; 

    flowerBouquet.forEach((flower) => { 
        
        let dynamicDeformation;
        let dynamicSwing;
        
        if (fadeFactor < 1) {
            dynamicDeformation = BASE_DEFORMATION;
            dynamicSwing = BASE_SWING;
        } else {
            if (flower.shouldEmitParticles) {
                dynamicDeformation = (BASE_DEFORMATION + (currentMusicEnergy * BASS_DEFORMATION_BOOST)) * BASS_SWING_BOOST;
                dynamicSwing = BASE_SWING * BASS_SWING_BOOST;
            } else {
                dynamicDeformation = MINIMAL_WOBBLE;
                dynamicSwing = MINIMAL_WOBBLE;
            }
        }
        
        if (flower.shouldEmitParticles && fadeFactor >= 1 && currentMusicEnergy > PARTICLE_RATE_THRESHOLD) { 
             const cleanHue = Math.floor(flower.hue % 360); 
             const particleColor = `hsla(${cleanHue}, 80%, 60%, 0.7)`;
             if (Math.random() < 0.8) { 
                 particles.push(new Particle(flower.center.x, flower.center.y, particleColor));
             }
        }

        let currentSaturation;
        let currentLuminosity;
        
        if (fadeFactor < 1) {
            // İLK 7 SANİYE BEYAZ
            currentSaturation = 0; 
            currentLuminosity = 100; 
        } else {
            // 7 SANİYE SONRASI: Durum kontrolü
            if (flower.isColored) {
                // RENKLİ
                currentSaturation = 85; 
                const baseLum = 50; 
                let dynamicBrightnessBoost = currentMusicEnergy * 5; 
                if(flower.shouldEmitParticles) {
                     dynamicBrightnessBoost = currentMusicEnergy * 20; 
                }
                currentLuminosity = Math.min(90, baseLum + dynamicBrightnessBoost);
            } else {
                // HALA BEYAZ
                currentSaturation = 0; 
                currentLuminosity = 100; 
            }
        }

        flower.petals.forEach(petal => {
            const displayHue = Math.floor(flower.hue % 360);
            const currentPetalColor = `hsla(${displayHue}, ${currentSaturation}%, ${currentLuminosity}%, ${finalOpacity})`;

            const noiseX = SimplexNoise.noise2D(petal.noiseOffsetX + animationTime * NOISE_SCALE, petal.noiseOffsetY) * dynamicDeformation;
            const noiseY = SimplexNoise.noise2D(petal.noiseOffsetX + animationTime * NOISE_SCALE + 100, petal.noiseOffsetY + 100) * dynamicDeformation;
            
            const P_tip_swung = {
                x: petal.P_tip_base.x + Math.sin(animationTime * BASE_SWING * 0.01 + petal.phase) * dynamicSwing + noiseX,
                y: petal.P_tip_base.y + noiseY 
            };
            
            const curve1_points = [petal.curve1[0], petal.curve1[1], petal.curve1[2], P_tip_swung];
            const curve2_points = [petal.curve2[0], petal.curve2[1], petal.curve2[2], P_tip_swung];

            ctx.globalCompositeOperation = 'lighter'; 
            drawBezier(curve1_points, currentPetalColor, petal.lineWidth, true); 
            drawBezier(curve2_points, currentPetalColor, petal.lineWidth, true); 
            ctx.globalCompositeOperation = 'source-over'; 
        });
    });

    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update(); p.draw(ctx);
        if (p.life <= 0) particles.splice(i, 1); 
    }

    animationTime++; 
    requestAnimationFrame(drawScene);
}


function startGenerativeArt() {
   
    if (flowerBouquet.length > 0) {
        const targetIndex = Math.floor(Math.random() * flowerBouquet.length);
        currentZoomTarget = flowerBouquet[targetIndex].center;
        isZoomingIn = true; 
    }

    setTimeout(() => {
        isZoomingIn = false; 
        setTimeout(startGenerativeArt, 9000); 
    }, 3000); 
}