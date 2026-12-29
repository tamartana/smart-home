let lang = 'en';

// 1. რეალური REST API (Open-Meteo) — ლონდონის ცოცხალი ამინდის მონაცემები
async function fetchLondonTelemetry() {
  const statusEl = document.getElementById('apiStatus');
  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=51.5072&longitude=-0.1276&current_weather=true');
    const data = await res.json();
    const cw = data.current_weather;

    document.getElementById('ldnTemp').innerText = `${cw.temperature}°C`;
    document.getElementById('ldnWind').innerText = `${cw.windspeed} km/h`;
    document.getElementById('ldnDay').innerText = cw.is_day ? 'DAYLIGHT' : 'NOCTURNAL';
    document.getElementById('ldnCondition').innerText = lang === 'en'
      ? `Live coordinates: 51.51°N, 0.13°W • Code ${cw.weathercode}`
      : `ცოცხალი კოორდინატები: 51.51°N, 0.13°W • კოდი ${cw.weathercode}`;

    if (!cw.is_day) {
      document.getElementById('aiRecommendation').innerText = '2400K Warm Circadian';
    } else if (cw.temperature < 14) {
      document.getElementById('aiRecommendation').innerText = 'Thermal Boost + 4200K';
    } else {
      document.getElementById('aiRecommendation').innerText = 'Daylight Harvest 5000K';
    }

    statusEl.innerText = 'ONLINE • LIVE';
  } catch (err) {
    statusEl.innerText = 'FALLBACK MODE';
    document.getElementById('ldnTemp').innerText = '13.5°C';
    document.getElementById('ldnWind').innerText = '14 km/h';
    document.getElementById('ldnDay').innerText = 'LONDON GMT';
    document.getElementById('aiRecommendation').innerText = '3200K Balanced';
  }
}

// 2. 24-საათიანი ენერგომოხმარების გრაფიკის გენერაცია
function renderEnergyChart() {
  const hourlyLoads = [32, 28, 25, 24, 30, 48, 68, 82, 76, 70, 65, 62, 66, 74, 85, 92, 88, 75, 60, 48, 40, 35];
  const chart = document.getElementById('energyChart');
  chart.innerHTML = hourlyLoads.map(val =>
    `<div class="bar-col" style="height:${val}%;" title="${val}% Load"></div>`
  ).join('');
}

// 3. ინტერაქტიული ოთახის სიმულატორი
function applyPreset(k, b, t, btn) {
  document.getElementById('kelvinSlider').value = k;
  document.getElementById('brightSlider').value = b;
  document.getElementById('tempSlider').value = t;
  document.querySelectorAll('.preset-btn').forEach(el => el.classList.remove('active'));
  btn.classList.add('active');
  updateRoom();
}

function updateRoom() {
  const k = parseInt(document.getElementById('kelvinSlider').value, 10);
  const b = parseInt(document.getElementById('brightSlider').value, 10);
  const t = parseFloat(document.getElementById('tempSlider').value).toFixed(1);

  document.getElementById('valKelvin').innerText = `${k} K`;
  document.getElementById('valBright').innerText = `${b} %`;
  document.getElementById('valTemp').innerText = `${t} °C`;
  document.getElementById('hudReadout').innerText = `${k} K • ${b}% • ${t}°C`;

  const orb = document.getElementById('lightOrb');
  const scale = 0.6 + (b / 100) * 0.8;
  const opacity = 0.25 + (b / 100) * 0.7;

  let colorRgb = '251, 191, 36';
  if (k >= 4800) colorRgb = '125, 211, 252';
  else if (k >= 3500) colorRgb = '254, 243, 199';

  orb.style.background = `radial-gradient(circle, rgba(${colorRgb}, ${opacity}) 0%, rgba(${colorRgb}, 0) 70%)`;
  orb.style.transform = `scale(${scale})`;

  const kw = ((b / 100) * 0.65 + (Math.abs(t - 18) * 0.14)).toFixed(2);
  document.getElementById('zoneKw').innerText = `${kw} kW / hr`;
  document.getElementById('liveWattDisplay').innerText = `ACTIVE DRAW: ${(parseFloat(kw) + 0.64).toFixed(2)} kW`;
}

function deployScene() {
  const toast = document.getElementById('deployToast');
  const readout = document.getElementById('hudReadout').innerText;
  toast.style.display = 'block';
  toast.innerText = lang === 'en'
    ? `✓ DALI-2 Packet Transmitted: [${readout}] synced to Zone 01.`
    : `✓ DALI-2 პაკეტი გაგზავნილია: [${readout}] სინქრონიზებულია.`;
}

// 4. ორენოვანი რეჟიმი (EN / KA)
function setTechLang(l) {
  lang = l;
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.getElementById('btn-ka').classList.toggle('active', l === 'ka');
  document.getElementById('deployToast').style.display = 'none';

  if (l === 'en') {
    document.getElementById('nav-sys').innerText = 'Live Telemetry';
    document.getElementById('nav-sim').innerText = 'Room Controller';
    document.getElementById('nav-spec').innerText = 'Architecture';
    document.getElementById('hero-title').innerHTML = 'Adaptive Spatial Intelligence for <span class="gradient-text">Modern Architecture.</span>';
    document.getElementById('hero-sub').innerText = 'Aetheria OS synchronises circadian architectural lighting and radiant climate zones with live London meteorological telemetry—reducing commercial energy load by up to 34%.';
    document.getElementById('hero-cta1').innerText = 'Inspect Live Node';
    document.getElementById('hero-cta2').innerText = 'Launch Controller';
    document.getElementById('bento-title').innerText = 'London Canary Wharf Node';
    document.getElementById('sim-title').innerText = 'Spatial Zone Controller';
    document.getElementById('pre-eve').innerText = 'Evening Lounge';
    document.getElementById('pre-focus').innerText = 'Studio Focus';
    document.getElementById('pre-night').innerText = 'Night Circadian';
    document.getElementById('lbl-k').innerText = 'Colour Temperature (Kelvin)';
    document.getElementById('lbl-b').innerText = 'Luminaire Brightness';
    document.getElementById('lbl-t').innerText = 'Radiant Target Climate';
    document.getElementById('btn-deploy').innerText = 'Deploy Scene to Hardware';
  } else {
    document.getElementById('nav-sys').innerText = 'ტელემეტრია';
    document.getElementById('nav-sim').innerText = 'კონტროლერი';
    document.getElementById('nav-spec').innerText = 'არქიტექტურა';
    document.getElementById('hero-title').innerHTML = 'ადაპტური სივრცითი ინტელექტი <span class="gradient-text">თანამედროვე არქიტექტურისთვის.</span>';
    document.getElementById('hero-sub').innerText = 'Aetheria OS ახდენს ცირკადული არქიტექტურული განათებისა და კლიმატ-ზონების სინქრონიზაციას ლონდონის ცოცხალ მეტეოროლოგიურ ტელემეტრიასთან — ენერგომოხმარების 34%-მდე შემცირებით.';
    document.getElementById('hero-cta1').innerText = 'ცოცხალი კვანძი';
    document.getElementById('hero-cta2').innerText = 'კონტროლერის გაშვება';
    document.getElementById('bento-title').innerText = 'ლონდონი • Canary Wharf კვანძი';
    document.getElementById('sim-title').innerText = 'სივრცითი ზონის კონტროლერი';
    document.getElementById('pre-eve').innerText = 'საღამოს ლაუნჯი';
    document.getElementById('pre-focus').innerText = 'სტუდიის ფოკუსი';
    document.getElementById('pre-night').innerText = 'ღამის ცირკადული';
    document.getElementById('lbl-k').innerText = 'ფერის ტემპერატურა (კელვინი)';
    document.getElementById('lbl-b').innerText = 'განათების სიმძლავრე';
    document.getElementById('lbl-t').innerText = 'სამიზნე კლიმატი';
    document.getElementById('btn-deploy').innerText = 'სცენარის გაგზავნა სისტემაში';
  }
  fetchLondonTelemetry();
}

// ინიციალიზაცია
renderEnergyChart();
updateRoom();
fetchLondonTelemetry();
