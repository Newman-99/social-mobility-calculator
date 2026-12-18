// === CONTROL DE ACTIVACIÓN ===
const API_ENABLED = true; // Cambia a false para apagar las consultas manualmente
const EXPIRES_AT = "2026-12-19T18:00:00-04:00"; // Activo hasta el sábado 19 dic 2026 a las 6:00 PM (hora Venezuela)

// Endpoint del proxy seguro en Cloudflare Workers (funciona tanto en workers.dev como en GitHub Pages)
const WORKER_API_URL = window.location.hostname.endsWith(".workers.dev")
  ? "/api/calculate"
  : "https://social-mobility-calculator.newmanrodriguez1999.workers.dev/api/calculate";

const form = document.getElementById("mobilityForm");
const resultsBox = document.getElementById("results");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  resultsBox.style.display = "block";

  if (!API_ENABLED || Date.now() > new Date(EXPIRES_AT).getTime()) {
    resultsBox.innerHTML = `
      <p style="color: #c62828;">
        <strong>Servicio pausado:</strong> El periodo de demostración de la calculadora ha finalizado.
      </p>
    `;
    return;
  }

  resultsBox.innerHTML = "<p>Calculating concrete statistics for Venezuela...</p>";

  const selectedExtraStudies = Array.from(
    document.querySelectorAll('input[name="extraStudies"]:checked')
  ).map((checkbox) => checkbox.value);

  // Collect all 5 form sections
  const userData = {
    economy: {
      monthlyHouseholdIncomeUsd: Number(document.getElementById("monthlyIncomeUsd").value),
      assets: document.getElementById("assets").value
    },
    health: {
      personalHealth: document.getElementById("personalHealth").value,
      familyGeneticRisk: document.getElementById("familyGeneticRisk").value,
      healthcare: document.getElementById("healthcare").value
    },
    family: {
      parentEducation: document.getElementById("parentEducation").value,
      siblings: Number(document.getElementById("siblings").value),
      area: document.getElementById("area").value
    },
    education: {
      userEducation: document.getElementById("userEducation").value,
      schoolType: document.getElementById("schoolType").value,
      extraStudies: selectedExtraStudies.length > 0 ? selectedExtraStudies : ["None"]
    },
    career: {
      workArea: document.getElementById("workArea").value,
      employmentType: document.getElementById("employmentType").value,
      parentJob: document.getElementById("parentJob").value
    }
  };

  const userPrompt = `
Calculate the concrete social mobility estimates for this Venezuelan user profile:
${JSON.stringify(userData, null, 2)}
`;

  const requestBody = {
    systemInstruction: {
      parts: [{ text: NOTEBOOK_CONTEXT }]
    },
    contents: [
      {
        role: "user",
        parts: [{ text: userPrompt }]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          estimatedIncomeDecile: { type: "INTEGER" },
          upwardMobilityProbabilityPercent: { type: "INTEGER" },
          middleClassSuccessOutOf100: { type: "INTEGER" },
          generationsToMiddleClass: { type: "INTEGER" },
          highSkillJobProbabilityPercent: { type: "INTEGER" },
          homeownershipProbabilityPercent: { type: "INTEGER" },
          workAreaMobilityLevel: { type: "STRING" }
        },
        required: [
          "estimatedIncomeDecile",
          "upwardMobilityProbabilityPercent",
          "middleClassSuccessOutOf100",
          "generationsToMiddleClass",
          "highSkillJobProbabilityPercent",
          "homeownershipProbabilityPercent",
          "workAreaMobilityLevel"
        ]
      }
    }
  };

  try {
    const response = await fetch(WORKER_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const detail = errorData?.error?.message || `HTTP ${response.status}`;
      throw new Error(`(${response.status}) ${detail}`);
    }

    const data = await response.json();

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error("No data was returned by the Gemini API.");
    }

    const stats = JSON.parse(rawText);
    renderResults(stats);
  } catch (error) {
    resultsBox.innerHTML = `
      <p style="color: #c62828;">
        <strong>Error:</strong> ${error.message}. Please check your API key and internet connection.
      </p>
    `;
  }
});

function renderResults(stats) {
  resultsBox.innerHTML = `
    <h2><i class="fa-solid fa-chart-column" aria-hidden="true"></i> Concrete Social Mobility Results (Venezuela)</h2>
    <div class="metric">
      <span><i class="fa-solid fa-layer-group" aria-hidden="true"></i> Estimated Household Income Decile</span>
      <span class="value">Decile ${stats.estimatedIncomeDecile} of 10</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-arrow-trend-up" aria-hidden="true"></i> Upward Social Mobility Probability</span>
      <span class="value">${stats.upwardMobilityProbabilityPercent}%</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-user-group" aria-hidden="true"></i> People Who Reach the Middle Class</span>
      <span class="value">${stats.middleClassSuccessOutOf100} out of 100</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-hourglass-half" aria-hidden="true"></i> Generations Needed to Reach Middle Class</span>
      <span class="value">${stats.generationsToMiddleClass} generation(s)</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-user-tie" aria-hidden="true"></i> High-Skill Job Probability</span>
      <span class="value">${stats.highSkillJobProbabilityPercent}%</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-house-chimney" aria-hidden="true"></i> Probability of Owning a House</span>
      <span class="value">${stats.homeownershipProbabilityPercent}%</span>
    </div>
    <div class="metric">
      <span><i class="fa-solid fa-compass" aria-hidden="true"></i> Work Area Mobility Level</span>
      <span class="value">${stats.workAreaMobilityLevel}</span>
    </div>
  `;
}