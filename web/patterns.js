// Math Art Playground - Pattern Implementations
class MathPatterns {
    constructor() {
        this.animationFrames = new Map();
        this.isAnimating = new Map();
    }

    // Rose Curve: r = cos(k * θ)
    drawRose(canvas, k = 6, radius = 0.45, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = Math.min(width, height) * 0.4;

        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff6b6b';

        const actualRadius = animate ? radius + 0.1 * Math.sin(time * 2) : radius;
        const steps = 2000;

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI * 2;
            const r = actualRadius * Math.cos(k * theta);
            const x = centerX + r * Math.cos(theta) * scale;
            const y = centerY + r * Math.sin(theta) * scale;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        // Add gradient effect
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, scale);
        gradient.addColorStop(0, 'rgba(255, 107, 107, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 107, 107, 0.1)');
        ctx.strokeStyle = gradient;
        ctx.stroke();
    }

    // Lissajous Curve: x = sin(aθ + δ), y = sin(bθ)
    drawLissajous(canvas, a = 5, b = 4, delta = Math.PI/2, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = Math.min(width, height) * 0.4;

        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);

        const actualDelta = animate ? delta + time * 0.5 : delta;
        const steps = 2000;

        // Create color gradient
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f39c12', '#e74c3c'];
        
        for (let colorIndex = 0; colorIndex < colors.length; colorIndex++) {
            ctx.strokeStyle = colors[colorIndex];
            ctx.lineWidth = 1 + colorIndex * 0.5;
            ctx.shadowBlur = 8;
            ctx.shadowColor = colors[colorIndex];
            
            ctx.beginPath();
            for (let i = 0; i <= steps; i++) {
                const t = (i / steps) * Math.PI * 4;
                const x = centerX + Math.sin(a * t + actualDelta + colorIndex * 0.2) * scale;
                const y = centerY + Math.sin(b * t + colorIndex * 0.1) * scale;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }
    }

    // Spirograph
    drawSpirograph(canvas, R = 100, r = 30, d = 50, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = Math.min(width, height) / (2 * (R + r + d));

        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = '#4ecdc4';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#4ecdc4';

        const actualR = animate ? R + 20 * Math.sin(time) : R;
        const steps = 2000;
        const maxT = Math.PI * 2 * r / this.gcd(actualR, r);

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * maxT;
            const x = centerX + ((actualR - r) * Math.cos(t) + d * Math.cos((actualR - r) * t / r)) * scale;
            const y = centerY + ((actualR - r) * Math.sin(t) - d * Math.sin((actualR - r) * t / r)) * scale;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }

    // Mandelbrot Set
    drawMandelbrot(canvas, zoom = 1, maxIter = 100, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        const actualZoom = animate ? zoom + 0.5 * Math.sin(time * 0.5) : zoom;
        const centerX = animate ? -0.5 + 0.2 * Math.sin(time * 0.3) : -0.5;
        const centerY = animate ? 0 + 0.2 * Math.cos(time * 0.3) : 0;

        for (let px = 0; px < width; px++) {
            for (let py = 0; py < height; py++) {
                const x0 = (px - width / 2) * (4 / actualZoom) / width + centerX;
                const y0 = (py - height / 2) * (4 / actualZoom) / height + centerY;

                let x = 0, y = 0, iter = 0;
                while (x*x + y*y <= 4 && iter < maxIter) {
                    const xtemp = x*x - y*y + x0;
                    y = 2*x*y + y0;
                    x = xtemp;
                    iter++;
                }

                const index = (py * width + px) * 4;
                if (iter === maxIter) {
                    data[index] = 0; data[index + 1] = 0; data[index + 2] = 0;
                } else {
                    const hue = (iter / maxIter) * 360;
                    const rgb = this.hslToRgb(hue / 360, 1, 0.5);
                    data[index] = rgb[0]; data[index + 1] = rgb[1]; data[index + 2] = rgb[2];
                }
                data[index + 3] = 255;
            }
        }
        ctx.putImageData(imageData, 0, 0);
    }

    // Fourier Series
    drawFourier(canvas, n = 5, amplitude = 1, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const centerY = height / 2;

        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);

        const timeOffset = animate ? time : 0;
        const steps = width;

        ctx.strokeStyle = '#f39c12';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#f39c12';

        ctx.beginPath();
        for (let x = 0; x < steps; x++) {
            let y = 0;
            for (let i = 1; i <= n; i++) {
                y += amplitude * Math.sin(i * (x * 0.02 + timeOffset)) / i;
            }
            const plotY = centerY + y * 50;
            
            if (x === 0) {
                ctx.moveTo(x, plotY);
            } else {
                ctx.lineTo(x, plotY);
            }
        }
        ctx.stroke();

        // Draw harmonics
        for (let harmonic = 1; harmonic <= Math.min(n, 5); harmonic++) {
            ctx.strokeStyle = `hsl(${harmonic * 60}, 70%, 60%)`;
            ctx.lineWidth = 1;
            ctx.shadowBlur = 5;
            ctx.beginPath();
            
            for (let x = 0; x < steps; x++) {
                const y = centerY + amplitude * Math.sin(harmonic * (x * 0.02 + timeOffset)) * 30 / harmonic;
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }
    }

    // Julia Set
    drawJulia(canvas, cReal = -0.7, cImag = 0.27, maxIter = 100, animate = false, time = 0) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        const actualCReal = animate ? cReal + 0.3 * Math.sin(time * 0.5) : cReal;
        const actualCImag = animate ? cImag + 0.3 * Math.cos(time * 0.7) : cImag;

        for (let px = 0; px < width; px++) {
            for (let py = 0; py < height; py++) {
                let x = (px - width / 2) * 4 / width;
                let y = (py - height / 2) * 4 / height;
                
                let iter = 0;
                while (x*x + y*y <= 4 && iter < maxIter) {
                    const xtemp = x*x - y*y + actualCReal;
                    y = 2*x*y + actualCImag;
                    x = xtemp;
                    iter++;
                }

                const index = (py * width + px) * 4;
                if (iter === maxIter) {
                    data[index] = 0; data[index + 1] = 0; data[index + 2] = 0;
                } else {
                    const hue = (iter / maxIter) * 360;
                    const rgb = this.hslToRgb(hue / 360, 0.8, 0.6);
                    data[index] = rgb[0]; data[index + 1] = rgb[1]; data[index + 2] = rgb[2];
                }
                data[index + 3] = 255;
            }
        }
        ctx.putImageData(imageData, 0, 0);
    }

    // Utility functions
    gcd(a, b) {
        return b === 0 ? a : this.gcd(b, a % b);
    }

    hslToRgb(h, s, l) {
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h * 6) % 2 - 1));
        const m = l - c / 2;
        let r, g, b;

        if (0 <= h && h < 1/6) { r = c; g = x; b = 0; }
        else if (1/6 <= h && h < 2/6) { r = x; g = c; b = 0; }
        else if (2/6 <= h && h < 3/6) { r = 0; g = c; b = x; }
        else if (3/6 <= h && h < 4/6) { r = 0; g = x; b = c; }
        else if (4/6 <= h && h < 5/6) { r = x; g = 0; b = c; }
        else { r = c; g = 0; b = x; }

        return [
            Math.round((r + m) * 255),
            Math.round((g + m) * 255),
            Math.round((b + m) * 255)
        ];
    }

    // Animation control
    startAnimation(patternName, canvas, drawFunction) {
        if (this.animationFrames.has(patternName)) {
            this.stopAnimation(patternName);
        }

        this.isAnimating.set(patternName, true);
        const startTime = Date.now();

        const animate = () => {
            if (!this.isAnimating.get(patternName)) return;

            const time = (Date.now() - startTime) / 1000;
            drawFunction(time);
            this.animationFrames.set(patternName, requestAnimationFrame(animate));
        };

        animate();
    }

    stopAnimation(patternName) {
        this.isAnimating.set(patternName, false);
        if (this.animationFrames.has(patternName)) {
            cancelAnimationFrame(this.animationFrames.get(patternName));
            this.animationFrames.delete(patternName);
        }
    }

    isPatternAnimating(patternName) {
        return this.isAnimating.get(patternName) || false;
    }
}
