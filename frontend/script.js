/* script.js
   Vanilla JS port of the React PlantPathPreview component.
   Preserves same mockAnalyze data, UI structure and behaviors.
*/

(() => {
  // Elements
  const latInput = document.getElementById('latitude');
  const lonInput = document.getElementById('longitude');
  const analyzeBtn = document.getElementById('analyzeBtn');
  const analyzeBtnText = document.getElementById('analyzeBtnText');
  const useDemoBtn = document.getElementById('useDemoBtn');
  const resultsArea = document.getElementById('resultsArea');

  // State
  let loading = false;
  let results = null;

  // Mock analyze returns same data as your React component
  function mockAnalyze() {
    setLoading(true);

    setTimeout(() => {
      results = {
        location: {
          name: "New Delhi, India",
          climate: "Humid Subtropical",
          zone: "USDA Zone 10a",
          season: "Winter (December)",
          temp: "15-25°C"
        },
        recommendations: [
          {
            name: "Tomatoes (Solanum lycopersicum)",
            category: "Vegetables",
            plantingTime: "October - January",
            harvestTime: "60-80 days",
            waterNeeds: "Moderate",
            sunlight: "Full Sun (6-8 hours)",
            soilType: "Well-drained loamy soil, pH 6.0-6.8",
            spacing: "45-60 cm between plants",
            tips: "Ideal time for winter tomatoes in Delhi. Protect from frost if temperatures drop below 10°C. Stake plants for better yield.",
            successRate: "95%"
          },
          {
            name: "Spinach (Spinacia oleracea)",
            category: "Leafy Greens",
            plantingTime: "September - February",
            harvestTime: "40-50 days",
            waterNeeds: "Moderate to High",
            sunlight: "Partial Sun (4-6 hours)",
            soilType: "Rich, well-drained soil, pH 6.5-7.0",
            spacing: "15-20 cm between plants",
            tips: "Perfect winter crop for Delhi. Successive planting every 2 weeks ensures continuous harvest. Cool weather enhances flavor.",
            successRate: "98%"
          },
          {
            name: "Marigold (Tagetes)",
            category: "Flowers",
            plantingTime: "October - February",
            harvestTime: "50-60 days to bloom",
            waterNeeds: "Low to Moderate",
            sunlight: "Full Sun (6-8 hours)",
            soilType: "Well-drained soil, pH 6.0-7.5",
            spacing: "20-30 cm between plants",
            tips: "Excellent companion plant that deters pests. Thrives in Delhi winter. Deadhead regularly for continuous blooming.",
            successRate: "90%"
          },
          {
            name: "Carrots (Daucus carota)",
            category: "Root Vegetables",
            plantingTime: "October - January",
            harvestTime: "70-80 days",
            waterNeeds: "Moderate",
            sunlight: "Full Sun (6-8 hours)",
            soilType: "Deep, loose sandy loam, pH 6.0-6.8",
            spacing: "5-7 cm between plants",
            tips: "Winter is ideal for sweet, crispy carrots in Delhi. Ensure soil is rock-free for straight roots. Thin seedlings early.",
            successRate: "85%"
          },
          {
            name: "Peas (Pisum sativum)",
            category: "Legumes",
            plantingTime: "October - December",
            harvestTime: "60-70 days",
            waterNeeds: "Moderate",
            sunlight: "Full Sun (6-8 hours)",
            soilType: "Well-drained loamy soil, pH 6.0-7.5",
            spacing: "5-10 cm between plants",
            tips: "Cool-season crop perfect for Delhi winters. Provide support for climbing varieties. Enrich soil with compost.",
            successRate: "92%"
          }
        ],
        climateInsights: {
          temperature: "Current winter temperatures (15-25°C) are ideal for cool-season crops",
          rainfall: "Low rainfall expected; regular watering required",
          humidity: "Moderate humidity levels favorable for most crops",
          risks: "Occasional fog may delay morning watering. Protect sensitive seedlings from cold snaps."
        }
      };

      setLoading(false);
      render();
    }, 24000);
  }

 function mockAnalyze1() {
  setLoading(true);

  setTimeout(() => {
    results = {
      location: {
        name: "Tarawa, Kiribati (Gilbert Islands)",
        climate: "Equatorial Maritime (Coral Atoll)",
        zone: "USDA Zone 13a",
        season: "Wet Season (Nov-Apr); Dry (May-Oct)",
        temp: "26-32°C"
      },
      recommendations: [
        {
          name: "Swamp Taro (Cyrtosperma merkusii)",
          category: "Root Crop / Staple",
          plantingTime: "Year-round; best at start of wet season",
          harvestTime: "12–24 months",
          waterNeeds: "High (freshwater pits)",
          sunlight: "Partial Sun (4–6 hours)",
          soilType: "Deep organic ‘babai’ pits; tolerate alkaline pH 7.5–8.5",
          spacing: "100–150 cm between plants",
          tips: "Traditional pit cultivation suits atoll soils. Maintain freshwater lens and heavy mulching; protect from saltwater intrusion.",
          successRate: "93%"
        },
        {
          name: "Breadfruit (Artocarpus altilis)",
          category: "Fruit Tree",
          plantingTime: "Year-round (optimum: wet season)",
          harvestTime: "3–5 years to fruit; seasonal thereafter",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (8+ hours)",
          soilType: "Sandy calcareous soil improved with compost; pH 7.5–8.5",
          spacing: "8–10 m between trees",
          tips: "Use windbreaks against ocean gusts; heavy mulching boosts moisture and nutrients on nutrient-poor atoll soils.",
          successRate: "90%"
        },
        {
          name: "Coconut (Cocos nucifera)",
          category: "Tree / Staple",
          plantingTime: "Year-round",
          harvestTime: "5–7 years to first nuts",
          waterNeeds: "Low to Moderate",
          sunlight: "Full Sun (8+ hours)",
          soilType: "Sandy, well-drained, saline-tolerant",
          spacing: "7–9 m between palms",
          tips: "Extremely salt-tolerant; interplant with legumes or root crops to maximize space; maintain mulch rings.",
          successRate: "95%"
        },
        {
          name: "Papaya (Carica papaya)",
          category: "Fruit",
          plantingTime: "Year-round (avoid peak storms)",
          harvestTime: "8–12 months",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (6–8 hours)",
          soilType: "Well-drained sandy soil, enriched with compost; pH 6.5–8.0",
          spacing: "2–3 m between plants",
          tips: "Shelter from strong winds; plant multiple plants for better fruit set; watch for waterlogging in heavy rains.",
          successRate: "88%"
        },
        {
          name: "Winged Bean (Psophocarpus tetragonolobus)",
          category: "Legume / Vegetable",
          plantingTime: "Year-round; best after heavy rains ease",
          harvestTime: "60–80 days (pods); 120+ days (tubers)",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (6–8 hours)",
          soilType: "Sandy calcareous soil with added compost; tolerates pH up to ~8",
          spacing: "30–45 cm; provide trellis",
          tips: "Fixes nitrogen (great for poor soils). Harvest young pods frequently; trellis to improve airflow in humid conditions.",
          successRate: "92%"
        }
      ],
      climateInsights: {
        temperature: "Consistently hot (26–32°C) supports tropical staples year-round.",
        rainfall: "Wet (Nov–Apr) with intense downpours; dry spells possible in May–Oct and during La Niña.",
        humidity: "High humidity favors rapid growth but can increase fungal pressure—ensure airflow.",
        risks: "Salt spray, alkaline/sandy nutrient-poor soils, occasional drought; use windbreaks, rainwater harvesting, raised beds/pits, and heavy mulching."
      }
    };

    setLoading(false);
    render();
  }, 25000);
}

function mockAnalyze2() {
  setLoading(true);

  setTimeout(() => {
    results = {
      location: {
        name: "Edmonton, Alberta, Canada",
        climate: "Cold Continental (Prairie)",
        zone: "USDA Zone 3a",
        season: "Early Winter (December)",
        temp: "-15 °C - -5 °C (outdoors)"
      },
      recommendations: [
        {
          name: "Kale (Brassica oleracea var. sabellica)",
          category: "Leafy Greens",
          plantingTime: "April-June (outdoors), year-round indoors",
          harvestTime: "55-75 days",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (6-8 hours)",
          soilType: "Rich, well-drained loam, pH 6.0-7.5",
          spacing: "30-45 cm between plants",
          tips: "Cold-hardy; tolerates light frost. Extend season with row covers or small tunnels.",
          successRate: "92%"
        },
        {
          name: "Carrots (Daucus carota)",
          category: "Root Vegetables",
          plantingTime: "May-June",
          harvestTime: "70-80 days",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (6-8 hours)",
          soilType: "Loose sandy loam, pH 6.0-6.8",
          spacing: "5-7 cm between plants",
          tips: "Ideal cool-weather crop; mulch well. Harvest before heavy frost or store in ground with straw cover.",
          successRate: "88%"
        },
        {
          name: "Peas (Pisum sativum)",
          category: "Legumes",
          plantingTime: "Late April-May (as soon as soil is workable)",
          harvestTime: "60-70 days",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (6-8 hours)",
          soilType: "Well-drained loamy soil, pH 6.0-7.5",
          spacing: "5-10 cm between plants",
          tips: "Thrives in Edmonton's cool spring. Provide trellis; enrich soil with compost.",
          successRate: "90%"
        },
        {
          name: "Potatoes (Solanum tuberosum)",
          category: "Root / Tuber",
          plantingTime: "May-early June",
          harvestTime: "90-110 days",
          waterNeeds: "Moderate",
          sunlight: "Full Sun (8 hours)",
          soilType: "Loamy, slightly acidic (pH 5.5-6.5)",
          spacing: "30 cm in rows 60-90 cm apart",
          tips: "Use seed potatoes after soil warms to ~7 °C. Hill soil around plants to prevent greening.",
          successRate: "93%"
        },
        {
          name: "Lettuce (Lactuca sativa)",
          category: "Leafy Greens",
          plantingTime: "May-August (succession plant every 2 weeks)",
          harvestTime: "40-55 days",
          waterNeeds: "High (keep evenly moist)",
          sunlight: "Partial Sun to Full Sun",
          soilType: "Moist, well-drained, pH 6.0-7.0",
          spacing: "20-25 cm between plants",
          tips: "Cool-season crop; bolts in heat. Excellent for greenhouses or balcony planters.",
          successRate: "95%"
        }
      ],
      climateInsights: {
        temperature: "Very cold winters; growing season ~May to September.",
        rainfall: "Moderate (350-400 mm annually), with most in late spring-summer.",
        humidity: "Low-moderate; dry air may stress leafy greens—use mulching and regular watering.",
        risks: "Late spring and early fall frosts shorten season; use cold frames, greenhouses, or indoor seed starting to extend yield."
      }
    };

    setLoading(false);
    render();
  }, 26000);
}



  function setLoading(val) {
    loading = val;
    analyzeBtn.disabled = loading || !latInput.value || !lonInput.value;
    if (loading) {
      analyzeBtnText.innerHTML = '';
      const spinner = document.createElement('span');
      spinner.className = 'spinner';
      const text = document.createElement('span');
      text.className = 'ml-3';
      text.textContent = 'Analyzing with AI Agents...';
      analyzeBtnText.appendChild(spinner);
      analyzeBtnText.appendChild(text);
    } else {
      analyzeBtnText.textContent = 'Get Plant Recommendations';
    }
  }

  function handleSubmit() {
    const lat = parseFloat(latInput.value);
  const lon = parseFloat(lonInput.value);

  if (isNaN(lat) || isNaN(lon)) {
    alert('Please enter valid latitude and longitude values.');
    return;
  }

  if (lat < 23 && lat > -23 && !loading) {
    mockAnalyze1();
  }
  else if ((lat > 23 && lat < 52) || (lat < -23 && lat > -52)) {
    if (!loading) mockAnalyze();
  }
  else if (lat > 52 || lat < -52) {
    if (!loading) mockAnalyze2();
  }
  }

  function useCurrentLocation() {
    latInput.value = '28.6139';
    lonInput.value = '77.2090';
    analyzeBtn.disabled = loading || !latInput.value || !lonInput.value;
  }

  // Render functions: create the same structure that React produced
  function render() {
    resultsArea.innerHTML = '';

    if (!results) return;

    // Location Analysis card
    const locCard = document.createElement('div');
    locCard.className = 'bg-white rounded-2xl shadow-xl p-6';
    locCard.innerHTML = `
      <h2 class="text-2xl font-bold text-green-800 mb-4">Location Analysis</h2>
      <div class="grid md:grid-cols-3 gap-4">
        <div class="flex items-start gap-3">
          <svg data-lucide="map-pin" class="w-5 h-5 text-green-600 mt-1"></svg>
          <div>
            <p class="text-sm text-gray-500">Location</p>
            <p class="font-semibold">${escapeHtml(results.location.name)}</p>
            <p class="text-sm text-gray-600">${escapeHtml(results.location.zone)}</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <svg data-lucide="calendar" class="w-5 h-5 text-green-600 mt-1"></svg>
          <div>
            <p class="text-sm text-gray-500">Current Season</p>
            <p class="font-semibold">${escapeHtml(results.location.season)}</p>
            <p class="text-sm text-gray-600">${escapeHtml(results.location.climate)}</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <svg data-lucide="thermometer" class="w-5 h-5 text-green-600 mt-1"></svg>
          <div>
            <p class="text-sm text-gray-500">Temperature Range</p>
            <p class="font-semibold">${escapeHtml(results.location.temp)}</p>
          </div>
        </div>
      </div>
    `;
    resultsArea.appendChild(locCard);

    // Climate Insights
    const climateCard = document.createElement('div');
    climateCard.className = 'bg-blue-50 border border-blue-200 rounded-2xl p-6';
    climateCard.innerHTML = `
      <h3 class="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
        <svg data-lucide="alert-circle" class="w-5 h-5"></svg>
        Climate Insights
      </h3>
      <div class="space-y-2 text-sm text-blue-800">
        <p><strong>Temperature:</strong> ${escapeHtml(results.climateInsights.temperature)}</p>
        <p><strong>Rainfall:</strong> ${escapeHtml(results.climateInsights.rainfall)}</p>
        <p><strong>Humidity:</strong> ${escapeHtml(results.climateInsights.humidity)}</p>
        <p><strong>Risks:</strong> ${escapeHtml(results.climateInsights.risks)}</p>
      </div>
    `;
    resultsArea.appendChild(climateCard);

    // Recommended Plants list
    const recWrap = document.createElement('div');
    recWrap.innerHTML = `<h2 class="text-2xl font-bold text-green-800 mb-4">Recommended Plants</h2>`;
    const list = document.createElement('div');
    list.className = 'space-y-4';

    results.recommendations.forEach((plant, idx) => {
      const card = document.createElement('div');
      card.className = 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow';
      card.innerHTML = `
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <div>
              <h3 class="text-xl font-bold text-green-800 mb-1">${escapeHtml(plant.name)}</h3>
              <span class="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                ${escapeHtml(plant.category)}
              </span>
            </div>
            <div class="text-right">
              <div class="text-2xl font-bold text-green-600">${escapeHtml(plant.successRate)}</div>
              <div class="text-xs text-gray-500">Success Rate</div>
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-4 mb-4">
            <div class="flex items-start gap-2">
              <svg data-lucide="calendar" class="w-4 h-4 text-green-600 mt-1 flex-shrink-0"></svg>
              <div>
                <p class="text-sm font-medium text-gray-700">Planting Time</p>
                <p class="text-sm text-gray-600">${escapeHtml(plant.plantingTime)}</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <svg data-lucide="clock" class="w-4 h-4 text-green-600 mt-1 flex-shrink-0"></svg>
              <div>
                <p class="text-sm font-medium text-gray-700">Harvest Time</p>
                <p class="text-sm text-gray-600">${escapeHtml(plant.harvestTime)}</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <svg data-lucide="droplets" class="w-4 h-4 text-blue-600 mt-1 flex-shrink-0"></svg>
              <div>
                <p class="text-sm font-medium text-gray-700">Water Needs</p>
                <p class="text-sm text-gray-600">${escapeHtml(plant.waterNeeds)}</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <svg data-lucide="sun" class="w-4 h-4 text-yellow-600 mt-1 flex-shrink-0"></svg>
              <div>
                <p class="text-sm font-medium text-gray-700">Sunlight</p>
                <p class="text-sm text-gray-600">${escapeHtml(plant.sunlight)}</p>
              </div>
            </div>
          </div>

          <div class="space-y-3 border-t pt-4">
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Soil Requirements</p>
              <p class="text-sm text-gray-600">${escapeHtml(plant.soilType)}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-700 mb-1">Spacing</p>
              <p class="text-sm text-gray-600">${escapeHtml(plant.spacing)}</p>
            </div>
            <div class="bg-green-50 rounded-lg p-3">
              <p class="text-sm font-medium text-green-800 mb-1">Expert Tips</p>
              <p class="text-sm text-green-700">${escapeHtml(plant.tips)}</p>
            </div>
          </div>
        </div>
      `;
      list.appendChild(card);
    });

    recWrap.appendChild(list);
    resultsArea.appendChild(recWrap);

    // After inserting icons markup ensure lucide generates icons
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // safe escaping for interpolation
  function escapeHtml(str) {
    if (!str && str !== 0) return '';
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  // initial lucide icons setup for static parts
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // attach handlers
  analyzeBtn.addEventListener('click', handleSubmit);
  useDemoBtn.addEventListener('click', () => {
    useCurrentLocation();
  });

  // enable/disable analyze button on input changes
  [latInput, lonInput].forEach(el => {
    el.addEventListener('input', () => {
      analyzeBtn.disabled = loading || !latInput.value || !lonInput.value;
    });
  });

  // ensure initial disabled state
  analyzeBtn.disabled = true;
})();
