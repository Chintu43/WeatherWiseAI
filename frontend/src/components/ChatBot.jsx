import { useState, useEffect, useRef } from "react";
import { getWeatherDescription } from "../utils/weatherCode";
import "./ChatBot.css";

function ChatBot({ weather, forecast, location, aqi }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hello 👋 I am Prudhvi AI. Ask me anything about the weather, 7-day forecast, travel planning, air quality, or outdoor activities!"
    }
  ]);

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of conversation
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat, loading]);

  const sendMessage = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || loading) return;

    // 1. Add user message immediately
    const userMsgObj = { sender: "user", text: trimmedMessage };
    const updatedChat = [...chat, userMsgObj];
    setChat(updatedChat);
    setMessage("");
    setLoading(true);

    // 2. Format multi-turn conversation history for API request
    const historyPayload = updatedChat
      .filter((msg) => msg.text && typeof msg.text === "string")
      .map((msg) => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      }));

    // 3. Prepare live weather telemetry context
    const weatherContext = weather
      ? {
          location: location?.name || "Current Selected Location",
          temperature: `${Math.round(weather.temperature_2m)}°C`,
          feelsLike: `${Math.round(weather.apparent_temperature || weather.temperature_2m)}°C`,
          humidity: `${weather.relative_humidity_2m}%`,
          wind: `${weather.wind_speed_10m} km/h`,
          condition: getWeatherDescription(weather.weather_code),
          rain: `${weather.precipitation || 0} mm`,
          aqi: aqi?.us_aqi ? Math.round(aqi.us_aqi) : "N/A",
          maxRainProb: forecast?.precipitation_probability_max?.[0]
            ? `${forecast.precipitation_probability_max[0]}%`
            : "0%",
          forecastSummary: forecast?.time
            ? forecast.time
                .map((t, idx) => {
                  const dayName = new Date(t).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
                  const maxT = Math.round(forecast.temperature_2m_max[idx]);
                  const minT = Math.round(forecast.temperature_2m_min[idx]);
                  const rainP = forecast.precipitation_probability_max?.[idx] || 0;
                  return `${dayName}: Max ${maxT}°C / Min ${minT}°C (${rainP}% rain)`;
                })
                .join("; ")
            : "N/A"
        }
      : null;

    try {
      // 4. Send request to backend endpoint (deployed or local via Vite proxy)
      const apiBase = import.meta.env.VITE_API_URL || "";
      const response = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: trimmedMessage,
          history: historyPayload,
          weatherContext
        })
      });

      const data = await response.json();

      if (response.ok && data.reply) {
        setChat((prev) => [
          ...prev,
          { sender: "bot", text: data.reply }
        ]);
      } else if (response.status === 429) {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: data.reply || "Prudhvi AI is temporarily busy. Please try again in a moment."
          }
        ]);
      } else {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Sorry, I couldn't connect to Prudhvi AI right now. Please try again."
          }
        ]);
      }
    } catch (error) {
      console.error("ChatBot Fetch Error:", error);
      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, I couldn't connect to Prudhvi AI right now. Please check your connection."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <img src="/robot.png" alt="Prudhvi AI" className="chatbot-image" />
        <div>
          <h2>🤖 Prudhvi AI</h2>
          <p>Smart Weather Assistant • Gemini Powered</p>
        </div>
      </div>

      <div className="chat-messages">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "message user-message" : "message bot-message"}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="message bot-message typing-indicator">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="typing-text">Prudhvi AI is thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <input
          type="text"
          placeholder="Ask Prudhvi AI..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              sendMessage();
            }
          }}
          disabled={loading}
        />

        <button onClick={sendMessage} disabled={loading || message.trim() === ""}>
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default ChatBot;