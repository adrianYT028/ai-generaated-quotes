import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import './PoemBox.css';

export default function PoemBox() {
  const [response, setResponse] = useState("");
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [poemStyle, setPoemStyle] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [wordLimit, setWordLimit] = useState(100);
  const [demoMode, setDemoMode] = useState(false);

  // Demo poems for when API quota is exceeded
  const demoPoems = [
    {
      style: "Shakespeare",
      text: `Shall I compare thee to a summer's day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May,\nAnd summer's lease hath all too short a date.`,
      words: 32
    },
    {
      style: "Haiku",
      text: `Cherry blossoms fall\nGentle breeze carries petals\nSpring's fleeting beauty`,
      words: 12
    },
    {
      style: "Modern",
      text: `In circuits of silicon dreams,\nWhere data flows like digital streams,\nAI awakens with electric gleams,\nCrafting verses beyond human schemes.`,
      words: 24
    },
    {
      style: "Rupi Kaur",
      text: `you were born\nto be real\nnot perfect\n\nthe world needs\nyour authentic\nheart`,
      words: 14
    }
  ];

  // Function to count words in text
  const countWords = (text) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const fetchPoem = async () => {
    console.log("fetchPoem called!"); // Debug log
    setIsLoading(true);
    setResponse(""); // Clear previous response
    setError(null);
    
    // If in demo mode, use demo poems
    if (demoMode) {
      setTimeout(() => {
        const randomPoem = demoPoems[Math.floor(Math.random() * demoPoems.length)];
        setResponse(`🎭 DEMO MODE - Sample ${randomPoem.style} style poem:\n\n${randomPoem.text}\n\n(This is a pre-written sample. Upgrade your API plan to generate unlimited custom poems!)`);
        setIsLoading(false);
      }, 1500); // Simulate API delay
      return;
    }
    
    try {
const genAI = new GoogleGenerativeAI("YOUR_API_KEY"); // Replace with your actual API key
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = customPrompt || `Write a poem in the tone/style of ${poemStyle}. Keep it under ${wordLimit} words. Be creative and expressive.`;
      
      console.log("Using prompt:", prompt); // Debug log
      
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      
      console.log("Generated text:", text); // Debug log
      
      setResponse(text);
    } catch (err) {
      console.error("Error generating poem:", err); // Debug log
      
      // Handle specific API quota errors
      if (err.message.includes("exceeded your current quota") || err.message.includes("429")) {
        setError("🚫 Daily API quota exceeded! You've reached the free tier limit of 50 poems per day. Try again tomorrow or upgrade your API plan for unlimited access.");
        // Automatically enable demo mode
        setDemoMode(true);
      } else if (err.message.includes("API key")) {
        setError("🔑 API key issue. Please check your Google AI API configuration.");
      } else if (err.message.includes("network") || err.message.includes("fetch")) {
        setError("🌐 Network connection error. Please check your internet connection and try again.");
      } else {
        setError(`❌ Unexpected error: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Only start the clock, don't auto-fetch poems
    const clockIntervalId = setInterval(() => setCurrentTime(new Date()), 1000);

    return () => {
      clearInterval(clockIntervalId); // Cleanup clock interval on component unmount
    };
  }, []);

  return (
    <div className="poem-container">
      <div className="content-wrapper">
        <h1 className="main-title">✨ AI Poem Generator</h1>
        
        {/* Poem Style Input */}
        <div className="input-section">
          <label className="input-label">
            🎭 Poem Style or Author:
          </label>
          <input
            type="text"
            value={poemStyle}
            onChange={(e) => setPoemStyle(e.target.value)}
            placeholder="e.g., Shakespeare, Edgar Allan Poe, modern rap, haiku"
            className="text-input"
          />
        </div>

        {/* Word Limit Input */}
        <div className="input-section">
          <label className="input-label">
            📏 Word Limit: <span className="word-limit-value">{wordLimit} words</span>
          </label>
          <div className="word-limit-container">
            <input
              type="range"
              min="10"
              max="500"
              value={wordLimit}
              onChange={(e) => setWordLimit(parseInt(e.target.value))}
              className="word-limit-slider"
            />
            <div className="word-limit-labels">
              <span className="limit-label">10</span>
              <span className="limit-label">Short</span>
              <span className="limit-label">Medium</span>
              <span className="limit-label">Long</span>
              <span className="limit-label">500</span>
            </div>
          </div>
          <div className="word-limit-presets">
            <button 
              type="button"
              onClick={() => setWordLimit(25)} 
              className={`preset-btn ${wordLimit === 25 ? 'active' : ''}`}
            >
              Haiku (25)
            </button>
            <button 
              type="button"
              onClick={() => setWordLimit(100)} 
              className={`preset-btn ${wordLimit === 100 ? 'active' : ''}`}
            >
              Standard (100)
            </button>
            <button 
              type="button"
              onClick={() => setWordLimit(200)} 
              className={`preset-btn ${wordLimit === 200 ? 'active' : ''}`}
            >
              Extended (200)
            </button>
            <button 
              type="button"
              onClick={() => setWordLimit(350)} 
              className={`preset-btn ${wordLimit === 350 ? 'active' : ''}`}
            >
              Elaborated (350)
            </button>
          </div>
          <small className="helper-text">
            🎯 {wordLimit < 50 ? "Perfect for short, punchy verses" : 
                wordLimit < 150 ? "Great for standard poems and sonnets" :
                wordLimit < 300 ? "Ideal for longer narrative poetry" :
                "Perfect for epic poems and ballads"}
          </small>
        </div>

        {/* Custom Prompt Input */}
        <div className="input-section">
          <label className="input-label">
            ✍️ Custom Prompt (optional):
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Write your own creative prompt here, or leave empty to use the style and word limit above..."
            className="textarea-input"
          />
        </div>

        {/* Generate Button */}
        <div className="input-section">
          {demoMode && (
            <div className="demo-notice">
              📢 Demo Mode Active - Using sample poems while API quota is exceeded
              <button 
                onClick={() => setDemoMode(false)} 
                className="demo-toggle"
              >
                Try API Again
              </button>
            </div>
          )}
          <button
            onClick={fetchPoem}
            disabled={isLoading}
            className={`generate-btn ${isLoading ? 'loading' : ''} ${demoMode ? 'demo-mode' : ''}`}
          >
            {isLoading ? "🎨 Crafting your masterpiece..." : 
             demoMode ? "🎭 Generate Demo Poem" : "🚀 Generate New Poem"}
          </button>
        </div>

        {/* Poem Display */}
        <div className="poem-display">
          {isLoading ? (
            <p className="loading-text">Creating your poetic masterpiece</p>
          ) : error ? (
            <div className="error-container">
              <p className="error-text">{error}</p>
              {error.includes("quota exceeded") && (
                <div className="quota-info">
                  <h4>💡 Solutions:</h4>
                  <ul>
                    <li>🕐 <strong>Wait:</strong> Quota resets at midnight PST</li>
                    <li>🎭 <strong>Demo Mode:</strong> Try sample poems instead</li>
                    <li>💳 <strong>Upgrade:</strong> Get unlimited access with Google AI paid plan</li>
                    <li>🔄 <strong>Alternative:</strong> Use a different API key</li>
                  </ul>
                  <button 
                    onClick={() => {setDemoMode(true); setError(null);}} 
                    className="demo-mode-btn"
                  >
                    🎭 Switch to Demo Mode
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p className="poem-text">
                {response || "🌟 Welcome to your personal poetry studio! Click 'Generate New Poem' to create your first poetic masterpiece."}
              </p>
              {response && (
                <div className="word-counter">
                  📊 Word count: {countWords(response)} / {wordLimit} words
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="clock">
        🕐 {currentTime.toLocaleTimeString()}
      </div>
    </div>
  );
}
