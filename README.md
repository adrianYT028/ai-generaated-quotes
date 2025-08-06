# ✨ AI Poem Generator

A beautiful, modern web application that generates custom poems using Google's Gemini AI. Built with React and Vite, featuring an elegant UI with glass morphism design.

![AI Poem Generator](https://via.placeholder.com/800x400/667eea/ffffff?text=AI+Poem+Generator)

## 🎯 Features

### ✨ **AI-Powered Poetry Generation**
- Generate poems in any style or author's voice
- Support for Shakespeare, Haiku, Modern, Rupi Kaur, and more
- Custom prompts for complete creative control

### 🎨 **Beautiful Modern UI**
- Gradient background with glass morphism effect
- Smooth animations and transitions
- Mobile-responsive design
- Professional typography with Google Fonts

### 📏 **Smart Word Limit Control**
- Interactive range slider with color coding
- Quick preset buttons (Haiku, Standard, Extended, Epic)
- Dynamic descriptions based on selected length
- Real-time word counting

### 🛠️ **Robust Error Handling**
- Graceful API quota limit handling
- Demo mode with sample poems
- Helpful error messages with solutions
- Automatic fallback options

### ⏰ **Additional Features**
- Live clock display
- Loading animations
- Copy-to-clipboard functionality
- Responsive design for all devices

## 🚀 Demo

Try the live demo: [AI Poem Generator](your-deployment-url-here)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-poem-generator.git
   cd ai-poem-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Google AI API**
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Replace the API key in `src/poem.jsx`

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🔧 Configuration

### API Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Replace the placeholder in `src/poem.jsx`:
   ```javascript
   const genAI = new GoogleGenerativeAI("YOUR_API_KEY_HERE");
   ```

### Environment Variables (Optional)
Create a `.env` file:
```env
VITE_GOOGLE_AI_API_KEY=your_api_key_here
```

Then update the code to use:
```javascript
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_AI_API_KEY);
```

## 🎨 Customization

### Styling
- Main styles are in `src/PoemBox.css`
- Color scheme can be modified in CSS custom properties
- Fonts can be changed in the Google Fonts import

### Demo Poems
Add more sample poems in the `demoPoems` array in `src/poem.jsx`

### Word Limit Presets
Modify the preset buttons in the word limit section

## 📱 Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** CSS3 with modern features
- **AI:** Google Gemini 1.5 Flash
- **Fonts:** Google Fonts (Playfair Display + Inter)
- **Build Tool:** Vite
- **Package Manager:** npm

## 🌟 Key Components

- `PoemBox.jsx` - Main component with all functionality
- `PoemBox.css` - Complete styling with animations
- `App.jsx` - Root application component

## 🔥 Features in Detail

### Smart Error Handling
- API quota exceeded → Automatic demo mode
- Network errors → Helpful retry suggestions
- Invalid API key → Configuration guidance

### Demo Mode
- Activates when API quota is exceeded
- Includes sample poems in different styles
- Easy toggle between demo and live API

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly controls

## 🚀 Deployment

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Build: `npm run build`
2. Deploy the `dist` folder

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/ai-poem-generator",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 📄 License

MIT License - feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📧 Contact

- **Author:** Your Name
- **Email:** your.email@example.com
- **GitHub:** [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Google AI for the Gemini API
- React team for the amazing framework
- Vite for the lightning-fast build tool
- The open-source community

---

**⭐ If you found this project helpful, please give it a star!**
