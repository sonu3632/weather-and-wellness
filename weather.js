// Weather section (scoped)
(() => {
  const API_KEY = "744cecab63ed480ab6984641251508"; // provided by you
const BASE_URL = "https://api.weatherapi.com/v1/current.json";

  const $ = (id) => document.getElementById(id);
  const form = $("w-form");
  const input = $("w-input");
  const statusEl = $("w-status");
  const card = $("w-card");

  function setStatus(msg = "") { statusEl.textContent = msg; }
  function showError(msg) { setStatus(""); card.classList.add("hidden"); statusEl.innerHTML = `<span style="color:#ffb3b3">${msg}</span>`; }

  function showResult({ location, current }) {
    $("w-place").textContent = `${location.name}${location.region ? ", " + location.region : ""}, ${location.country}`;
    $("w-time").textContent = `Local time: ${location.localtime}`;
    $("w-temp").textContent = `${current.temp_c}°C`;
    $("w-feels").textContent = `Feels like ${current.feelslike_c}°C`;
    $("w-cond").textContent = current.condition?.text ?? "—";
    $("w-hum").textContent = `${current.humidity}%`;
    $("w-wind").textContent = `${current.wind_kph} kph ${current.wind_dir}`;
    $("w-aqi").textContent = typeof current.air_quality?.pm2_5 === "number" ? `${current.air_quality.pm2_5.toFixed(1)} µg/m³` : "N/A";
    const icon = current.condition?.icon ? (current.condition.icon.startsWith("//") ? "https:" + current.condition.icon : current.condition.icon) : "";
    $("w-icon").src = icon; $("w-icon").alt = current.condition?.text ?? "weather";
    card.classList.remove("hidden");
  }

  async function fetchWeather(query) {
    const url = `${BASE_URL}?key=${encodeURIComponent(API_KEY)}&q=${encodeURIComponent(query)}&aqi=yes`;
    const res = await fetch(url);
    if (!res.ok) {
      let msg = `Error: ${res.status}`;
      try { const e = await res.json(); if (e?.error?.message) msg = e.error.message; } catch {}
      throw new Error(msg);
    }
    return res.json();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    card.classList.add("hidden");
    setStatus("Fetching weather…");
    form.querySelector("button").disabled = true;
    try { const data = await fetchWeather(q); showResult(data); setStatus(""); }
    catch (err) { showError(err.message || "Something went wrong."); }
    finally { form.querySelector("button").disabled = false; }
  });

  // Optional default
  window.addEventListener("DOMContentLoaded", () => { input.value = "London"; form.dispatchEvent(new Event("submit")); });
})();
