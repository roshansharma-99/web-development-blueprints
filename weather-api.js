// Prose: Practiced fetching real-time data from a Weather API using async/await and handling try/catch blocks.

async function getWeather(city) {
  const res = await fetch(`url?q=${city}`);
  const data = await res.json();
  return data;
}

// Commit Activity Logs:
// - [2025-06-18T04:09:42.408Z] feat: implemented data fetch loop [update 1]
