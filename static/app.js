const calculateBtn = document.getElementById("calculateBtn");
const resultsSection = document.getElementById("resultsSection");
const summaryCards = document.getElementById("summaryCards");
const totalsByType = document.getElementById("totalsByType");
const ingredientsList = document.getElementById("ingredientsList");
const jumboLinks = document.getElementById("jumboLinks");
const liderLinks = document.getElementById("liderLinks");

function safeInt(value) {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : Math.max(parsed, 0);
}

function updateStepperValue(inputId, action) {
  const input = document.getElementById(inputId);
  if (!input) {
    return;
  }

  const currentValue = safeInt(input.value);

  if (action === "increase") {
    input.value = currentValue + 1;
  } else if (action === "decrease") {
    input.value = Math.max(currentValue - 1, 0);
  }
}

function setupSteppers() {
  const buttons = document.querySelectorAll(".stepper-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;
      const action = button.dataset.action;
      updateStepperValue(target, action);
    });
  });
}

function formatPerPersonValue(value) {
  if (Number.isInteger(value)) {
    return `${value}`;
  }

  return value.toFixed(2);
}

function renderSummary(data) {
  const porPersona = data.completos_por_persona || {};

  summaryCards.innerHTML = `
    <article class="summary-card">
      <span class="summary-label">Participantes</span>
      <strong class="summary-value">${data.total_people}</strong>
    </article>

    <article class="summary-card">
      <span class="summary-label">Total de completos</span>
      <strong class="summary-value">${data.total_completos}</strong>
    </article>

    <article class="summary-card">
      <span class="summary-label">Completos por persona</span>
      <div class="summary-note">
        Italianos: <strong>${formatPerPersonValue(porPersona.italiano?.value || 0)}</strong><br>
        Completos: <strong>${formatPerPersonValue(porPersona.completo?.value || 0)}</strong><br>
        Con Queso: <strong>${formatPerPersonValue(porPersona.vienesa_queso?.value || 0)}</strong>
      </div>
    </article>
  `;
}

function renderTotals(data) {
  const items = Object.values(data.totals_by_complete);

  if (!items.length) {
    totalsByType.innerHTML = `<div class="empty-state">No ingresaste cantidades de completos.</div>`;
    return;
  }

  totalsByType.innerHTML = items.map((item) => `
    <div class="total-row">
      <span class="total-name">${item.label}</span>
      <div class="total-value">${item.count}</div>
    </div>
  `).join("");
}

function formatIngredientAmount(item) {
  if (!item.unit) {
    return `${item.amount}`;
  }

  return `${item.amount} ${item.unit}`;
}

function renderIngredients(data) {
  const items = Object.values(data.ingredients);

  if (!items.length) {
    ingredientsList.innerHTML = `<div class="empty-state">No hay ingredientes calculados.</div>`;
    return;
  }

  ingredientsList.innerHTML = items.map((item) => `
    <div class="ingredient-row">
      <span class="ingredient-name">${item.label}</span>
      <div class="ingredient-value">${formatIngredientAmount(item)}</div>
    </div>
  `).join("");
}

function renderStoreLinks(container, data, storeName) {
  const items = Object.values(data.ingredients).filter((item) => item.links && item.links[storeName]);

  if (!items.length) {
    container.innerHTML = `<div class="empty-state">No hay links disponibles para esta tienda.</div>`;
    return;
  }

  container.innerHTML = items.map((item) => `
    <div class="shop-link-row">
      <span class="shop-link-label">${item.label}</span>
      <a href="${item.links[storeName]}" target="_blank" rel="noopener noreferrer">Buscar</a>
    </div>
  `).join("");
}

async function calculateIngredients() {
  const payload = {
    participants: document.getElementById("participants").value,
    italianos: document.getElementById("italianos").value,
    completos: document.getElementById("completos").value,
    vienesa_queso: document.getElementById("vienesaQueso").value,
  };

  const response = await fetch("/calculate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  resultsSection.classList.remove("hidden");
  renderSummary(data);
  renderTotals(data);
  renderIngredients(data);
  renderStoreLinks(jumboLinks, data, "jumbo");
  renderStoreLinks(liderLinks, data, "lider");

  resultsSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

calculateBtn.addEventListener("click", calculateIngredients);
setupSteppers();