# PhotoRevive AI 📸✨

A modern, production-grade AI-powered web application for photo restoration, blind deblurring, portrait enhancement, and creative artistic transformations.

---

## 🌟 Key Capabilities

1. **Intelligent Multi-Modal Photo Diagnostics**
   - Uses Gemini AI Vision (`gemini-3.7-flash`) to detect face presence, blur severity, noise levels, lighting imbalance, scratches, paper dust, and antique photo degradation.
   - Generates tailored quality scores and issue diagnoses.

2. **Automated & Custom Restoration Modes (30+ Presets)**
   - **Basic Enhancement**: Auto Enhance, Sharpen & Deblur, Noise Reduction, HD Upscale, Improve Lighting, Improve Contrast, Color Correction.
   - **Portrait Studio**: Face Enhancement, Professional Portrait, Clean & Soft Portrait, Studio Lighting, Skin Detail Enhancement, Background Blur, Passport / Profile Photo.
   - **Old Photo Restoration**: Antique Photo Inpainting, Scratch & Dust Removal, Faded Color Restoration, B&W Restoration, Photo Colorization.
   - **Creative Art Styles**: Anime Style (Ghibli / Shinkai), Cartoon 3D, Watercolor, Pencil Sketch, Oil Painting, Cinematic 35mm, Vintage 1970s.
   - **Artistic Frames**: Classic Gallery, Polaroid with Custom Captions, Vintage Film, 35mm Contact Sheet, Minimal Modern.

3. **Facial Identity Shield (Strict Resemblance Preservation)**
   - Enforces critical negative prompt directives preventing facial alteration, plastic skin smoothing, or artificial subject replacement.

4. **Interactive Comparison Suite**
   - Drag-to-compare Split Slider.
   - Side-by-Side and Hold-to-Toggle comparison modes.
   - 1x to 3x deep zoom with pan.
   - Fullscreen inspection mode.

5. **Multi-Format Export & Local History**
   - Export in high-resolution PNG, JPG, and WEBP.
   - "My Saved Creations" history drawer.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Canvas 2D Neural Pipeline.
- **Backend**: Express server (`server.ts`) with Vite SPA middleware.
- **AI Engine**: Google GenAI SDK (`@google/genai`) for multi-modal vision analysis and generative image synthesis.

---

## 🚀 Installation & Local Development

1. Clone the repository or open in Google AI Studio:
```bash
git clone <repo-url>
cd photorevive-ai
```

2. Install dependencies:
```bash
npm install
```

3. Configure Environment Variables:
Copy `.env.example` to `.env` and set your `GEMINI_API_KEY`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start development server:
```bash
npm run dev
```
The server will boot on `http://localhost:3000`.

---

## 📦 Production Build & Deployment

To compile the frontend and bundle the Express backend for production:
```bash
npm run build
npm start
```
- `npm run build` runs Vite build for static assets and bundles `server.ts` into a self-contained `dist/server.cjs` via `esbuild`.
- `npm start` executes `node dist/server.cjs`.

---

## 🔒 Privacy & Security

- Ephemeral compute buffers: uploaded images are processed in-memory and are never stored or retained permanently.
- No client-side exposure of secret API keys.
