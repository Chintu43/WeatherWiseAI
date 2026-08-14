import "./ActivityPlanner.css";

function calculateRating(score) {
  if (score >= 90) return { stars: "⭐⭐⭐⭐⭐", status: "Ideal / Excellent", badge: "act-excellent" };
  if (score >= 70) return { stars: "⭐⭐⭐⭐☆", status: "Good", badge: "act-good" };
  if (score >= 50) return { stars: "⭐⭐⭐☆☆", status: "Moderate", badge: "act-moderate" };
  if (score >= 30) return { stars: "⭐⭐☆☆☆", status: "Fair / Caution", badge: "act-caution" };
  return { stars: "⭐☆☆☆☆", status: "Not Recommended", badge: "act-poor" };
}

function ActivityPlanner({ weather, forecast, aqi }) {
  if (!weather) {
    return (
      <div className="activity-card card-fallback">
        <h2>🏃 Activity Planner</h2>
        <p>Search a city to evaluate activity suitability.</p>
      </div>
    );
  }

  const temp = weather.temperature_2m;
  const wind = weather.wind_speed_10m;
  const rain = weather.rain || weather.precipitation || 0;
  const clouds = weather.cloud_cover || 30;
  const maxRainProb = forecast?.precipitation_probability_max?.[0] || 0;
  const aqiVal = aqi?.us_aqi || 50;

  // Calculate scores (0 - 100) dynamically based on actual conditions

  // 1. Running
  let runScore = 90;
  if (temp > 32) runScore -= (temp - 32) * 5;
  else if (temp < 10) runScore -= 15;
  if (rain > 2 || maxRainProb > 50) runScore -= 30;
  if (aqiVal > 100) runScore -= 25;
  if (wind > 25) runScore -= 10;
  runScore = Math.max(10, Math.min(100, Math.round(runScore)));

  // 2. Cycling
  let cycleScore = 90;
  if (wind > 30) cycleScore -= 35;
  else if (wind > 20) cycleScore -= 15;
  if (temp > 35) cycleScore -= 25;
  if (rain > 1 || maxRainProb > 40) cycleScore -= 30;
  if (aqiVal > 100) cycleScore -= 20;
  cycleScore = Math.max(10, Math.min(100, Math.round(cycleScore)));

  // 3. Walking
  let walkScore = 95;
  if (temp > 35) walkScore -= 25;
  if (rain > 3 || maxRainProb > 60) walkScore -= 35;
  if (aqiVal > 150) walkScore -= 30;
  walkScore = Math.max(10, Math.min(100, Math.round(walkScore)));

  // 4. Photography
  let photoScore = 85;
  if (clouds > 30 && clouds < 70) photoScore += 10; // good dramatic sky
  if (clouds > 85) photoScore -= 20;
  if (rain > 3) photoScore -= 30;
  if (aqiVal > 150) photoScore -= 15;
  photoScore = Math.max(10, Math.min(100, Math.round(photoScore)));

  // 5. Travel
  let travelScore = 90;
  if (maxRainProb > 60) travelScore -= 30;
  if (temp > 38 || temp < 5) travelScore -= 20;
  if (wind > 35) travelScore -= 20;
  travelScore = Math.max(10, Math.min(100, Math.round(travelScore)));

  // 6. Outdoor Events
  let eventScore = 90;
  if (maxRainProb > 50 || rain > 2) eventScore -= 40;
  if (temp > 36) eventScore -= 20;
  if (wind > 30) eventScore -= 15;
  eventScore = Math.max(10, Math.min(100, Math.round(eventScore)));

  const activities = [
    {
      title: "Running",
      icon: "🏃",
      score: runScore,
      rating: calculateRating(runScore),
      note: temp > 32 ? "High temperature; run during early morning." : maxRainProb > 50 ? "Possibility of rain; wear waterproof gear." : "Great temperature for jogging."
    },
    {
      title: "Cycling",
      icon: "🚴",
      score: cycleScore,
      rating: calculateRating(cycleScore),
      note: wind > 25 ? `Wind speeds at ${wind} km/h may increase drag.` : "Favorable wind and road grip conditions."
    },
    {
      title: "Walking",
      icon: "🚶",
      score: walkScore,
      rating: calculateRating(walkScore),
      note: temp > 34 ? "Warm afternoon walking conditions; carry hydration." : "Comfortable outdoor strolling conditions."
    },
    {
      title: "Photography",
      icon: "📸",
      score: photoScore,
      rating: calculateRating(photoScore),
      note: clouds > 75 ? "Overcast light minimizes hard shadows." : "Excellent lighting for natural photography."
    },
    {
      title: "Travel & Sightseeing",
      icon: "✈️",
      score: travelScore,
      rating: calculateRating(travelScore),
      note: maxRainProb > 50 ? "Check local rain radar before traveling." : "Clear transit & sightseeing forecast."
    },
    {
      title: "Outdoor Events",
      icon: "🎉",
      score: eventScore,
      rating: calculateRating(eventScore),
      note: maxRainProb > 40 ? "Consider covered venue options in afternoon." : "Favorable conditions for gatherings and sports."
    }
  ];

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h2>🏃 Activity Planner</h2>
        <p>Weather-driven suitability & outdoor recommendations</p>
      </div>

      <div className="activity-grid">
        {activities.map((act, idx) => (
          <div key={idx} className="activity-box">
            <div className="activity-top">
              <span className="activity-icon">{act.icon}</span>
              <div>
                <h4>{act.title}</h4>
                <div className="star-row">
                  <span className="stars">{act.rating.stars}</span>
                  <span className={`act-badge ${act.rating.badge}`}>
                    {act.rating.status}
                  </span>
                </div>
              </div>
            </div>
            <p className="activity-note">💡 {act.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityPlanner;
