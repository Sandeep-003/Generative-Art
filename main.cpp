// main.cpp for math-art-playground
#include <SDL.h>
#include <cmath>
#include <cstdio>
#include <string>
#include <vector>
#include <chrono>

// ------------------------------
// Utility
// ------------------------------
static inline float clampf(float x, float a, float b){ return x < a ? a : (x > b ? b : x); }
static inline double now_sec(){
    using namespace std::chrono;
    return duration<double>(steady_clock::now().time_since_epoch()).count();
}

struct Color { uint8_t r,g,b,a; };
static inline void PutPixel(SDL_Renderer* r, int x, int y, Color c){
    SDL_SetRenderDrawColor(r, c.r, c.g, c.b, c.a);
    SDL_RenderDrawPoint(r, x, y);
}

// ------------------------------
// Pattern Interface
// ------------------------------
struct Pattern {
    virtual ~Pattern() = default;
    virtual const char* name() const = 0;
    virtual void update(double /*dt*/) {}
    virtual void draw(SDL_Renderer* renderer, int W, int H) = 0;
    virtual void handleKey(const SDL_Keysym& key) = 0;
    virtual std::string hud() const = 0;
};

// ------------------------------
// Rose Curve: r = cos(k * theta)
// ------------------------------
struct Rose : Pattern {
    int k = 6;         // petals (even -> 2k petals visually if using sin/cos conventions)
    float radius = 0.45f;
    bool animate = false;

    const char* name() const override { return "Rose"; }

    void update(double dt) override {
        if (animate) {
            radius = 0.45f + 0.1f * std::sin(2.0 * now_sec());
        }
    }

    void draw(SDL_Renderer* r, int W, int H) override {
        SDL_SetRenderDrawBlendMode(r, SDL_BLENDMODE_BLEND);
        // Clear with slight translucency for a motion trail effect
        SDL_SetRenderDrawColor(r, 11, 13, 18, 255);
        SDL_RenderClear(r);

        int N = 4000;
        for (int i=0;i<N;++i){
            double t = (double)i / (N-1) * 2.0 * M_PI;
            double val = std::cos(k * t);
            double rad = radius * val;
            double x = rad * std::cos(t);
            double y = rad * std::sin(t);
            int px = int((x * 0.9 + 0.5) * W);
            int py = int((-y * 0.9 + 0.5) * H);
            Color c{ (uint8_t)(128 + 127*val), (uint8_t)(40 + 100*(1+val)/2), 200, 255 };
            PutPixel(r, px, py, c);
        }
    }

    void handleKey(const SDL_Keysym& key) override {
        switch (key.sym){
            case SDLK_LEFT:  k = std::max(1, k-1); break;
            case SDLK_RIGHT: k += 1; break;
            case SDLK_UP:    radius = clampf(radius + 0.02f, 0.05f, 0.9f); break;
            case SDLK_DOWN:  radius = clampf(radius - 0.02f, 0.05f, 0.9f); break;
            case SDLK_SPACE: animate = !animate; break;
            default: break;
        }
    }

    std::string hud() const override {
        char buf[256];
        std::snprintf(buf, sizeof(buf), "k=%d  radius=%.2f  [←/→ change k, ↑/↓ radius, Space animate]", k, radius);
        return std::string(buf);
    }
};

// ------------------------------
// Lissajous: x=sin(a t + d), y=sin(b t)
// ------------------------------
struct Lissajous : Pattern {
    int a = 5, b = 4; double delta = M_PI/2;

    const char* name() const override { return "Lissajous"; }

    void draw(SDL_Renderer* r, int W, int H) override {
        SDL_SetRenderDrawColor(r, 11, 13, 18, 255);
        SDL_RenderClear(r);
        int N = 5000;
        for (int i=0;i<N;++i){
            double t = (double)i / (N-1) * 2.0 * M_PI;
            double x = std::sin(a*t + delta);
            double y = std::sin(b*t);
            int px = int((x * 0.9 + 0.5) * W);
            int py = int((-y * 0.9 + 0.5) * H);
            Color c{ (uint8_t)(40 + (i%255)), (uint8_t)(200), (uint8_t)(80 + (i*3)%175), 255 };
            PutPixel(r, px, py, c);
        }
    }

    void handleKey(const SDL_Keysym& key) override {
        switch (key.sym){
            case SDLK_q: a = std::max(1, a-1); break;
            case SDLK_a: a += 1; break;
            case SDLK_w: b = std::max(1, b-1); break;
            case SDLK_s: b += 1; break;
            case SDLK_e: delta -= 0.1; break;
            case SDLK_d: delta += 0.1; break;
            default: break;
        }
    }

    std::string hud() const override {
        char buf[256];
        std::snprintf(b