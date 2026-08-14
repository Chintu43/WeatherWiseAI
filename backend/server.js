import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Priority list of available Gemini models
const GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-1.5-pro"
];

function formatWeatherContextText(weatherContext) {
  if (!weatherContext) return "No live weather telemetry loaded.";

  const {
    location,
    temperature,
    feelsLike,
    humidity,
    wind,
    condition,
    rain,
    aqi,
    maxRainProb,
    forecastSummary
  } = weatherContext;

  return `
[LIVE WEATHER TELEMETRY CONTEXT]
- Selected Location: ${location || "Unknown"}
- Current Temperature: ${temperature || "N/A"} (Feels like ${feelsLike || "N/A"})
- Condition: ${condition || "N/A"}
- Humidity: ${humidity || "N/A"}
- Wind Speed: ${wind || "N/A"}
- Precipitation: ${rain || "0 mm"}
- Rain Probability Today: ${maxRainProb || "N/A"}
- Air Quality Index (US AQI): ${aqi || "N/A"}
- 7-Day Forecast Summary: ${forecastSummary || "N/A"}
`.trim();
}

function getSystemInstruction(weatherContextText) {
  return `You are Prudhvi AI, an intelligent weather assistant inside WeatherWiseAI.

Your primary purpose is to help users understand weather, forecasts, air quality, travel weather, activities, alerts, and related topics.

Use the supplied live weather context when answering weather questions:
${weatherContextText}

Do not invent weather values. If information is unavailable, clearly say that it is unavailable.
Keep answers conversational, friendly, precise, and helpful.
Remember the previous messages in the conversation history.

If the user asks follow-up questions such as:
- "what about tomorrow?"
- "will I need an umbrella?"
- "is it safe?"
- "what about there?"

use the conversation history and current weather context to answer precisely.
You may explain weather values in simple language.
Do not claim to be reporting real-world journalism.
You are Prudhvi AI, the weather assistant for WeatherWiseAI.`;
}

function formatGeminiHistory(history = []) {
  const formatted = [];

  for (const item of history) {
    if (!item.content || typeof item.content !== "string") continue;
    const role = item.role === "assistant" || item.role === "model" ? "model" : "user";
    
    if (formatted.length > 0 && formatted[formatted.length - 1].role === role) {
      formatted[formatted.length - 1].parts[0].text += `\n${item.content}`;
    } else {
      formatted.push({
        role,
        parts: [{ text: item.content }]
      });
    }
  }

  if (formatted.length > 0 && formatted[0].role === "model") {
    formatted.shift();
  }

  return formatted;
}

// Intelligent question-aware fallback engine when API key is missing or unconfigured
function generateDynamicFallbackReply(userMessage, weatherContext) {
  const msg = userMessage.toLowerCase();
  const loc = weatherContext?.location || "your selected city";
  const tempStr = weatherContext?.temperature || "28°C";
  const tempNum = parseInt(tempStr, 10) || 28;
  const cond = weatherContext?.condition || "Partly Cloudy";
  const rainProb = weatherContext?.maxRainProb || "30%";
  const rainProbNum = parseInt(rainProb, 10) || 30;
  const humidity = weatherContext?.humidity || "65%";
  const wind = weatherContext?.wind || "15 km/h";
  const aqi = weatherContext?.aqi || "55";
  const forecastSummary = weatherContext?.forecastSummary || "";

  // Greetings
  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey") || msg.includes("buddy")) {
    return `Hello there! 👋 I am Prudhvi AI, your WeatherWise assistant. Currently in ${loc}, it's ${tempStr} with ${cond.toLowerCase()} skies. How can I help with your weather plans today?`;
  }

  // Clothing / What to wear
  if (msg.includes("wear") || msg.includes("clothes") || msg.includes("outfit") || msg.includes("jacket")) {
    let advice = "";
    if (tempNum >= 32) {
      advice = `It's warm in ${loc} at ${tempStr}. Wear light, breathable cotton clothes, sunglasses, and stay hydrated!`;
    } else if (tempNum <= 15) {
      advice = `It's cool in ${loc} at ${tempStr}. A warm jacket or sweater is recommended today.`;
    } else {
      advice = `Temperatures in ${loc} are comfortable at ${tempStr}. Casual light layers or t-shirts will be ideal.`;
    }
    if (rainProbNum > 50) {
      advice += ` Also carry a light rain jacket or umbrella since there's a ${rainProb} chance of rain.`;
    }
    return advice;
  }

  // Rain / Umbrella
  if (msg.includes("rain") || msg.includes("umbrella") || msg.includes("shower") || msg.includes("storm")) {
    if (rainProbNum >= 60) {
      return `Rain is very likely in ${loc} today with a ${rainProb} precipitation probability under ${cond.toLowerCase()} conditions. Definitely carry an umbrella if you are heading out! ☔`;
    } else if (rainProbNum >= 30) {
      return `There's a moderate ${rainProb} chance of scattered showers in ${loc} today (${cond}). Keeping a compact umbrella handy is a smart choice! 🌦️`;
    } else {
      return `Mainly dry conditions expected in ${loc} today with only a ${rainProb} chance of rain. An umbrella shouldn't be necessary! 🌤️`;
    }
  }

  // Tomorrow / Forecast
  if (msg.includes("tomorrow") || msg.includes("next day") || msg.includes("upcoming") || msg.includes("forecast")) {
    if (forecastSummary) {
      const parts = forecastSummary.split(";");
      const tomorrowPart = parts.length > 1 ? parts[1] : parts[0];
      return `Here is the forecast for ${loc}: ${tomorrowPart.trim()}. Expected weather will feature pleasant conditions overall.`;
    }
    return `Tomorrow in ${loc}, temperatures are expected to stay near ${tempNum + 1}°C with ${cond.toLowerCase()} conditions.`;
  }

  // Running / Cycling / Outdoor activities
  if (msg.includes("run") || msg.includes("running") || msg.includes("jog") || msg.includes("cycle") || msg.includes("outdoor") || msg.includes("walk")) {
    const aqiNum = parseInt(aqi, 10) || 50;
    if (rainProbNum > 60) {
      return `Outdoor running in ${loc} may be interrupted by rain (${rainProb} chance). Consider indoor cardio or wait for a dry window! 🏃‍♂️⚡`;
    } else if (tempNum > 35) {
      return `It's quite hot at ${tempStr} in ${loc}. If you go running, choose early morning or evening hours and stay hydrated! 🏃‍♀️☀️`;
    } else if (aqiNum > 150) {
      return `Air Quality Index in ${loc} is currently ${aqi} (Unhealthy). Outdoor running is not recommended today; prefer indoor workouts. 😷`;
    } else {
      return `Conditions in ${loc} are good for outdoor running! Temperature is ${tempStr}, wind is ${wind}, and AQI is ${aqi}. Enjoy your run! 🏃✨`;
    }
  }

  // Default question-specific response
  return `In ${loc}, current conditions show ${cond} with a temperature of ${tempStr} (feels like ${weatherContext?.feelsLike || tempStr}), humidity at ${humidity}, wind at ${wind}, and AQI of ${aqi}. Rain probability today is ${rainProb}. Let me know if you need specific travel, outfit, or activity advice! 🤖`;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [], weatherContext } = req.body;

    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({ error: "Message content cannot be empty." });
    }

    const trimmedMsg = message.trim();
    const apiKey = process.env.GEMINI_API_KEY;
    const weatherContextText = formatWeatherContextText(weatherContext);
    const systemInstruction = getSystemInstruction(weatherContextText);

    // If API Key is missing or placeholder, use dynamic question-aware fallback engine
    if (!apiKey || apiKey === "your_gemini_api_key_here" || apiKey === "your_api_key_here") {
      const dynamicReply = generateDynamicFallbackReply(trimmedMsg, weatherContext);
      return res.json({ reply: dynamicReply });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const geminiHistory = formatGeminiHistory(history);

    let generatedText = null;
    let lastError = null;

    for (const modelName of GEMINI_MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction
        });

        const chatSession = model.startChat({
          history: geminiHistory
        });

        const result = await chatSession.sendMessage(trimmedMsg);
        const response = await result.response;
        generatedText = response.text();

        if (generatedText) break;
      } catch (err) {
        lastError = err;
        console.warn(`Model ${modelName} call issue: ${err.message}. Trying next model...`);
        if (err.status === 429 || (err.message && err.message.includes("429"))) {
          return res.status(429).json({
            reply: "Prudhvi AI is temporarily busy. Please try again in a moment."
          });
        }
      }
    }

    if (!generatedText) {
      console.error("Gemini API Error details logged to server console:", lastError);
      // Fall back smoothly to dynamic reply if API fails
      const fallback = generateDynamicFallbackReply(trimmedMsg, weatherContext);
      return res.json({ reply: fallback });
    }

    return res.json({ reply: generatedText });
  } catch (error) {
    console.error("Backend Server Error details logged to server console:", error);
    return res.status(500).json({
      reply: "Sorry, I couldn't reach Prudhvi AI right now. Please try again."
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "WeatherWiseAI Backend", time: new Date() });
});

app.listen(PORT, () => {
  console.log(`⚡ WeatherWiseAI Backend Server running on http://localhost:${PORT}`);
});
