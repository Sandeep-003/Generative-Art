# Math Art Playground

A beautiful interactive website for exploring mathematical patterns and generative art, inspired by [generative artistry](https://generativeartistry.com/). Built with C++ and WebAssembly for high-performance real-time visualization.

## ✨ Features

- **Interactive Pattern Gallery**: Explore 6 different mathematical patterns
  - Rose Curves: `r = cos(k × θ)`
  - Lissajous Curves: `x = sin(aθ + δ), y = sin(bθ)`
  - Spirographs: Hypocycloid patterns from rolling circles
  - Mandelbrot Set: Classic fractal visualization
  - Fourier Series: Sum of harmonic sine waves
  - Julia Sets: Complex polynomial fractals

- **Real-time Parameter Control**: Adjust parameters with sliders and see immediate results
- **Animation Support**: Watch patterns come alive with smooth animations
- **Export Functionality**: Save your creations as PNG images
- **Responsive Design**: Works on desktop and mobile devices
- **WebAssembly Performance**: Fast C++ computation in the browser

## 🎮 Live Demo

Visit the live demo: [Math Art Playground](https://sandeep-003.github.io/Generative-Art/)

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: C++ compiled to WebAssembly
- **Build System**: CMake + Emscripten
- **Deployment**: GitHub Pages via GitHub Actions
- **Graphics**: HTML5 Canvas with custom rendering

## 🚀 Getting Started

### Prerequisites

- [Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html)
- CMake 3.16 or higher
- Modern web browser with WebAssembly support

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sandeep-003/Generative-Art.git
   cd Generative-Art/math-art-playground
   ```

2. **Build for web**
   ```bash
   mkdir build
   cd build
   emcmake cmake ..
   emmake make
   ```

3. **Serve locally**
   ```bash
   # Use any local server, e.g.:
   python -m http.server 8000
   # or
   npx serve .
   ```

4. **Open in browser**
   Navigate to `http://localhost:8000`

### Native Development (Optional)

For development with SDL2 on your local machine:

```bash
# Install SDL2 (varies by platform)
# Ubuntu/Debian: sudo apt-get install libsdl2-dev
# macOS: brew install sdl2
# Windows: Download from libsdl.org

mkdir build-native
cd build-native
cmake ..
make
./math_art_playground
```

## 🎨 Pattern Descriptions

### Rose Curve
Mathematical roses created by `r = cos(k × θ)`. The parameter `k` determines the number of petals:
- Even `k`: produces `k` petals
- Odd `k`: produces `k` petals
- Rational `k = p/q`: produces complex patterns

### Lissajous Curve
Parametric curves following `x = sin(aθ + δ), y = sin(bθ)`. The ratio `a/b` determines the pattern complexity, while `δ` (phase) rotates the figure.

### Spirograph
Geometric curves traced by a point on a circle rolling around another circle. Parameters:
- `R`: radius of fixed circle
- `r`: radius of rolling circle
- `d`: distance from center of rolling circle to drawing point

### Mandelbrot Set
The famous fractal defined by the iteration `z = z² + c` in the complex plane. Points that don't escape to infinity form the iconic set.

### Fourier Series
Approximation of periodic functions using sums of sine waves. More harmonics create more complex and accurate representations.

### Julia Set
Fractals related to the Mandelbrot set, defined by `z = z² + c` where `c` is a constant complex number.

## 🔧 Customization

### Adding New Patterns

1. **Add C++ implementation** in `main.cpp`:
   ```cpp
   struct NewPattern : Pattern {
       const char* name() const override { return "New Pattern"; }
       void draw(SDL_Renderer* renderer, int W, int H) override {
           // Your implementation
       }
       // ... other methods
   };
   ```

2. **Add JavaScript renderer** in `web/patterns.js`:
   ```javascript
   drawNewPattern(canvas, param1, param2, animate, time) {
       // JavaScript implementation for web
   }
   ```

3. **Update HTML** in `web/shell.html` to include controls
4. **Update JavaScript** in `web/main.js` to wire up the controls

### Styling

Customize the appearance by editing `web/styles.css`. The design uses CSS custom properties for easy theming:

```css
:root {
  --bg-primary: #0a0a0a;
  --accent: #ff6b6b;
  /* ... other variables */
}
```

## 📦 Deployment

The project automatically deploys to GitHub Pages when code is pushed to the main branch. The GitHub Actions workflow:

1. Sets up Emscripten SDK
2. Builds the C++ code to WebAssembly
3. Copies web assets
4. Deploys to GitHub Pages

## 🤝 Contributing

Contributions are welcome! Here are some ways to contribute:

- **Add new mathematical patterns**
- **Improve performance or visual quality**
- **Add new features** (color schemes, export formats, etc.)
- **Fix bugs or improve documentation**
- **Create educational content** about the mathematics

### Development Guidelines

- Follow existing code style and patterns
- Test both native and web builds
- Update documentation for new features
- Ensure mobile compatibility

## 📄 License

This project is open source. Feel free to use, modify, and distribute.

## 🙏 Acknowledgments

- Inspired by [Generative Artistry](https://generativeartistry.com/) by Tim Holman
- Mathematical concepts from various sources and educational materials
- Built with [Emscripten](https://emscripten.org/) for WebAssembly compilation

## 📞 Contact

For questions, suggestions, or collaborations:
- GitHub: [@Sandeep-003](https://github.com/Sandeep-003)
- Project: [Generative-Art](https://github.com/Sandeep-003/Generative-Art)

---

**Happy pattern making! 🎨✨**
