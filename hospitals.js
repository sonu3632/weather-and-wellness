// Hospitals section (scoped)
(() => {
  const API_URL = "https://api.api-ninjas.com/v1/hospitals";
  const API_KEY = "2+XXfdN5fJdGBW/SekhuRg==VqzWyL7WxrlU327N"; // Your actual API Ninjas key

  const $ = (id) => document.getElementById(id);
  const form = $("h-form");
  const input = $("h-input");
  const statusEl = $("h-status");
  const listEl = $("h-list");

  function setStatus(msg = "") { statusEl.textContent = msg; }
  function card(h) {
    const div = document.createElement("div");
    div.className = "card-sm";
    div.innerHTML = `
      <h3>${h.name || "Unnamed Hospital"}</h3>
      <p><strong>Address:</strong> ${h.address || "N/A"}</p>
      <p><strong>City:</strong> ${h.city || "N/A"}</p>
      <p><strong>State:</strong> ${h.state || "N/A"}</p>
      <p><strong>Phone:</strong> ${h.phone || "N/A"}</p>
    `;
    return div;
  }

  async function fetchHospitals(city) {
    const url = `${API_URL}?city=${encodeURIComponent(city)}`;
    const res = await fetch(url, { headers: { "X-Api-Key": API_KEY } });
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    return res.json();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if (!city) {
      setStatus("Please enter a city name.");
      return;
    }
    listEl.innerHTML = "";
    setStatus("Fetching hospitals…");
    form.querySelector("button").disabled = true;

    try {
      const data = await fetchHospitals(city);
      if (Array.isArray(data) && data.length) {
        setStatus("");
        data.forEach(h => listEl.appendChild(card(h)));
      } else {
        setStatus("No hospitals found for this city.");
      }
    } catch (err) {
      setStatus(err.message || "Something went wrong.");
    } finally {
      form.querySelector("button").disabled = false;
    }
  });
})();
