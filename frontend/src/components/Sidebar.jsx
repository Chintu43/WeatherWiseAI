import "./Sidebar.css";

function Sidebar({ active, setActive, close }) {
  const menu = [
    ["highlights", "🌤", "Today's Highlights"],
    ["hourly", "⏰", "Hourly Forecast"],
    ["forecast", "📅", "7-Day Forecast"],
    ["sun", "🌅", "Sun Information"],
    ["chart", "📈", "Temperature Chart"],
    ["aqi", "🌱", "Air Quality"],
    ["chat", "🤖", "Prudhvi AI"],
    ["alert", "⚠️", "Weather Alerts"],
    // New Sidebar Items
    ["map", "🌍", "Interactive Weather Map"],
    ["sun-intelligence", "☀️", "Sun Intelligence"],
    ["travel", "✈️", "AI Travel Planner"],
    ["news", "📰", "AI Weather News"],
    ["activity", "🏃", "Activity Planner"]
  ];

  return (
    <div className="sidebar">
      <h2>More Information</h2>

      {menu.map((item) => (
        <button
          key={item[0]}
          className={active === item[0] ? "sidebar-item active" : "sidebar-item"}
          onClick={() => {
            setActive(item[0]);
            close();
          }}
        >
          <span>{item[1]}</span>
          {item[2]}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;