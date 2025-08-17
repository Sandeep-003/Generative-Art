// Math Art Playground - Main JavaScript Controller
document.addEventListener('DOMContentLoaded', () => {
    const patterns = new MathPatterns();
    
    // Initialize gallery patterns
    initializeGalleryPatterns();
    
    // Initialize main playground
    initializeMainPlayground();
    
    // Smooth scrolling for navigation
    initializeSmoothScrolling();

    function initializeGalleryPatterns() {
        // Rose Curve
        const roseCanvas = document.getElementById('rose-canvas');
        const roseK = document.getElementById('rose-k');
        const roseRadius = document.getElementById('rose-radius');
        const roseAnimateBtn = document.querySelector('[data-target="rose"]');
        
        function drawRose(time = 0) {
            const k = parseInt(roseK.value);
            const radius = parseFloat(roseRadius.value);
            const animate = patterns.isPatternAnimating('rose');
            patterns.drawRose(roseCanvas, k, radius, animate, time);
        }
        
        drawRose();
        roseK.addEventListener('input', drawRose);
        roseRadius.addEventListener('input', drawRose);
        
        roseAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('rose')) {
                patterns.stopAnimation('rose');
                roseAnimateBtn.textContent = 'Animate';
                roseAnimateBtn.classList.remove('active');
                drawRose();
            } else {
                patterns.startAnimation('rose', roseCanvas, drawRose);
                roseAnimateBtn.textContent = 'Stop';
                roseAnimateBtn.classList.add('active');
            }
        });

        // Lissajous Curve
        const lissCanvas = document.getElementById('lissajous-canvas');
        const lissA = document.getElementById('lissajous-a');
        const lissB = document.getElementById('lissajous-b');
        const lissDelta = document.getElementById('lissajous-delta');
        const lissAnimateBtn = document.querySelector('[data-target="lissajous"]');
        
        function drawLissajous(time = 0) {
            const a = parseInt(lissA.value);
            const b = parseInt(lissB.value);
            const delta = parseFloat(lissDelta.value);
            const animate = patterns.isPatternAnimating('lissajous');
            patterns.drawLissajous(lissCanvas, a, b, delta, animate, time);
        }
        
        drawLissajous();
        lissA.addEventListener('input', drawLissajous);
        lissB.addEventListener('input', drawLissajous);
        lissDelta.addEventListener('input', drawLissajous);
        
        lissAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('lissajous')) {
                patterns.stopAnimation('lissajous');
                lissAnimateBtn.textContent = 'Animate';
                lissAnimateBtn.classList.remove('active');
                drawLissajous();
            } else {
                patterns.startAnimation('lissajous', lissCanvas, drawLissajous);
                lissAnimateBtn.textContent = 'Stop';
                lissAnimateBtn.classList.add('active');
            }
        });

        // Spirograph
        const spiroCanvas = document.getElementById('spirograph-canvas');
        const spiroR = document.getElementById('spiro-R');
        const spiroRSmall = document.getElementById('spiro-r');
        const spiroD = document.getElementById('spiro-d');
        const spiroAnimateBtn = document.querySelector('[data-target="spirograph"]');
        
        function drawSpirograph(time = 0) {
            const R = parseInt(spiroR.value);
            const r = parseInt(spiroRSmall.value);
            const d = parseInt(spiroD.value);
            const animate = patterns.isPatternAnimating('spirograph');
            patterns.drawSpirograph(spiroCanvas, R, r, d, animate, time);
        }
        
        drawSpirograph();
        spiroR.addEventListener('input', drawSpirograph);
        spiroRSmall.addEventListener('input', drawSpirograph);
        spiroD.addEventListener('input', drawSpirograph);
        
        spiroAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('spirograph')) {
                patterns.stopAnimation('spirograph');
                spiroAnimateBtn.textContent = 'Animate';
                spiroAnimateBtn.classList.remove('active');
                drawSpirograph();
            } else {
                patterns.startAnimation('spirograph', spiroCanvas, drawSpirograph);
                spiroAnimateBtn.textContent = 'Stop';
                spiroAnimateBtn.classList.add('active');
            }
        });

        // Mandelbrot Set
        const mandelCanvas = document.getElementById('mandelbrot-canvas');
        const mandelZoom = document.getElementById('mandel-zoom');
        const mandelIter = document.getElementById('mandel-iter');
        const mandelAnimateBtn = document.querySelector('[data-target="mandelbrot"]');
        
        function drawMandelbrot(time = 0) {
            const zoom = parseFloat(mandelZoom.value);
            const maxIter = parseInt(mandelIter.value);
            const animate = patterns.isPatternAnimating('mandelbrot');
            patterns.drawMandelbrot(mandelCanvas, zoom, maxIter, animate, time);
        }
        
        drawMandelbrot();
        mandelZoom.addEventListener('input', drawMandelbrot);
        mandelIter.addEventListener('input', drawMandelbrot);
        
        mandelAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('mandelbrot')) {
                patterns.stopAnimation('mandelbrot');
                mandelAnimateBtn.textContent = 'Animate';
                mandelAnimateBtn.classList.remove('active');
                drawMandelbrot();
            } else {
                patterns.startAnimation('mandelbrot', mandelCanvas, drawMandelbrot);
                mandelAnimateBtn.textContent = 'Stop';
                mandelAnimateBtn.classList.add('active');
            }
        });

        // Fourier Series
        const fourierCanvas = document.getElementById('fourier-canvas');
        const fourierN = document.getElementById('fourier-n');
        const fourierAmp = document.getElementById('fourier-amp');
        const fourierAnimateBtn = document.querySelector('[data-target="fourier"]');
        
        function drawFourier(time = 0) {
            const n = parseInt(fourierN.value);
            const amplitude = parseFloat(fourierAmp.value);
            const animate = patterns.isPatternAnimating('fourier');
            patterns.drawFourier(fourierCanvas, n, amplitude, animate, time);
        }
        
        drawFourier();
        fourierN.addEventListener('input', drawFourier);
        fourierAmp.addEventListener('input', drawFourier);
        
        fourierAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('fourier')) {
                patterns.stopAnimation('fourier');
                fourierAnimateBtn.textContent = 'Animate';
                fourierAnimateBtn.classList.remove('active');
                drawFourier();
            } else {
                patterns.startAnimation('fourier', fourierCanvas, drawFourier);
                fourierAnimateBtn.textContent = 'Stop';
                fourierAnimateBtn.classList.add('active');
            }
        });

        // Julia Set
        const juliaCanvas = document.getElementById('julia-canvas');
        const juliaReal = document.getElementById('julia-real');
        const juliaImag = document.getElementById('julia-imag');
        const juliaAnimateBtn = document.querySelector('[data-target="julia"]');
        
        function drawJulia(time = 0) {
            const cReal = parseFloat(juliaReal.value);
            const cImag = parseFloat(juliaImag.value);
            const animate = patterns.isPatternAnimating('julia');
            patterns.drawJulia(juliaCanvas, cReal, cImag, 100, animate, time);
        }
        
        drawJulia();
        juliaReal.addEventListener('input', drawJulia);
        juliaImag.addEventListener('input', drawJulia);
        
        juliaAnimateBtn.addEventListener('click', () => {
            if (patterns.isPatternAnimating('julia')) {
                patterns.stopAnimation('julia');
                juliaAnimateBtn.textContent = 'Animate';
                juliaAnimateBtn.classList.remove('active');
                drawJulia();
            } else {
                patterns.startAnimation('julia', juliaCanvas, drawJulia);
                juliaAnimateBtn.textContent = 'Stop';
                juliaAnimateBtn.classList.add('active');
            }
        });
    }

    function initializeMainPlayground() {
        const mainCanvas = document.getElementById('main-canvas');
        const patternSelect = document.getElementById('pattern-select');
        const dynamicControls = document.getElementById('dynamic-controls');
        const exportBtn = document.getElementById('export-btn');
        
        let currentPattern = 'rose';
        let currentControls = {};

        function updateDynamicControls(pattern) {
            dynamicControls.innerHTML = '';
            currentControls = {};

            const controlGroups = {
                rose: [
                    { name: 'k', label: 'Petals (k)', type: 'range', min: 1, max: 20, value: 6 },
                    { name: 'radius', label: 'Radius', type: 'range', min: 0.1, max: 0.9, step: 0.02, value: 0.45 }
                ],
                lissajous: [
                    { name: 'a', label: 'A', type: 'range', min: 1, max: 10, value: 5 },
                    { name: 'b', label: 'B', type: 'range', min: 1, max: 10, value: 4 },
                    { name: 'delta', label: 'Phase', type: 'range', min: 0, max: 6.28, step: 0.1, value: 1.57 }
                ],
                spirograph: [
                    { name: 'R', label: 'R', type: 'range', min: 50, max: 200, value: 100 },
                    { name: 'r', label: 'r', type: 'range', min: 10, max: 80, value: 30 },
                    { name: 'd', label: 'd', type: 'range', min: 10, max: 100, value: 50 }
                ],
                mandelbrot: [
                    { name: 'zoom', label: 'Zoom', type: 'range', min: 0.5, max: 10, step: 0.1, value: 1 },
                    { name: 'maxIter', label: 'Iterations', type: 'range', min: 50, max: 500, value: 100 }
                ],
                fourier: [
                    { name: 'n', label: 'Harmonics', type: 'range', min: 1, max: 20, value: 5 },
                    { name: 'amplitude', label: 'Amplitude', type: 'range', min: 0.1, max: 2, step: 0.1, value: 1 }
                ],
                julia: [
                    { name: 'cReal', label: 'Real Part', type: 'range', min: -2, max: 2, step: 0.01, value: -0.7 },
                    { name: 'cImag', label: 'Imaginary Part', type: 'range', min: -2, max: 2, step: 0.01, value: 0.27 }
                ]
            };

            const controls = controlGroups[pattern] || [];
            
            controls.forEach(control => {
                const controlGroup = document.createElement('div');
                controlGroup.className = 'control-group';

                const label = document.createElement('label');
                label.textContent = control.label;

                const input = document.createElement('input');
                input.type = control.type;
                input.min = control.min || 0;
                input.max = control.max || 100;
                input.step = control.step || 1;
                input.value = control.value;

                currentControls[control.name] = input;

                input.addEventListener('input', drawCurrentPattern);

                controlGroup.appendChild(label);
                controlGroup.appendChild(input);
                dynamicControls.appendChild(controlGroup);
            });

            // Add animation toggle
            const animateGroup = document.createElement('div');
            animateGroup.className = 'control-group';
            const animateBtn = document.createElement('button');
            animateBtn.textContent = 'Start Animation';
            animateBtn.className = 'animate-btn';
            animateBtn.addEventListener('click', toggleAnimation);
            animateGroup.appendChild(animateBtn);
            dynamicControls.appendChild(animateGroup);

            currentControls.animateBtn = animateBtn;
        }

        function drawCurrentPattern(time = 0) {
            const animate = patterns.isPatternAnimating('main');
            
            switch (currentPattern) {
                case 'rose':
                    patterns.drawRose(mainCanvas, 
                        parseInt(currentControls.k.value),
                        parseFloat(currentControls.radius.value),
                        animate, time);
                    break;
                case 'lissajous':
                    patterns.drawLissajous(mainCanvas,
                        parseInt(currentControls.a.value),
                        parseInt(currentControls.b.value),
                        parseFloat(currentControls.delta.value),
                        animate, time);
                    break;
                case 'spirograph':
                    patterns.drawSpirograph(mainCanvas,
                        parseInt(currentControls.R.value),
                        parseInt(currentControls.r.value),
                        parseInt(currentControls.d.value),
                        animate, time);
                    break;
                case 'mandelbrot':
                    patterns.drawMandelbrot(mainCanvas,
                        parseFloat(currentControls.zoom.value),
                        parseInt(currentControls.maxIter.value),
                        animate, time);
                    break;
                case 'fourier':
                    patterns.drawFourier(mainCanvas,
                        parseInt(currentControls.n.value),
                        parseFloat(currentControls.amplitude.value),
                        animate, time);
                    break;
                case 'julia':
                    patterns.drawJulia(mainCanvas,
                        parseFloat(currentControls.cReal.value),
                        parseFloat(currentControls.cImag.value),
                        100, animate, time);
                    break;
            }
        }

        function toggleAnimation() {
            if (patterns.isPatternAnimating('main')) {
                patterns.stopAnimation('main');
                currentControls.animateBtn.textContent = 'Start Animation';
                currentControls.animateBtn.classList.remove('active');
                drawCurrentPattern();
            } else {
                patterns.startAnimation('main', mainCanvas, drawCurrentPattern);
                currentControls.animateBtn.textContent = 'Stop Animation';
                currentControls.animateBtn.classList.add('active');
            }
        }

        patternSelect.addEventListener('change', (e) => {
            patterns.stopAnimation('main');
            currentPattern = e.target.value;
            updateDynamicControls(currentPattern);
            drawCurrentPattern();
        });

        exportBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.download = `math-art-${currentPattern}-${Date.now()}.png`;
            link.href = mainCanvas.toDataURL();
            link.click();
        });

        // Initialize with rose pattern
        updateDynamicControls('rose');
        drawCurrentPattern();
    }

    function initializeSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Add intersection observer for animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe pattern cards for scroll animations
    document.querySelectorAll('.pattern-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Add some visual feedback
    document.querySelectorAll('.pattern-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-8px) scale(1)';
        });
    });
});
