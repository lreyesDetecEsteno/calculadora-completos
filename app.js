const LOAD_LEVELS = {
  light: {
    label: "Light",
    description: "Más liviano, con menos carga de ingredientes.",
  },
  normal: {
    label: "Normal",
    description: "Balanceado y realista para la mayoría de los completos.",
  },
  heavy: {
    label: "Muy cargado",
    description: "Estilo generoso, con bastante palta, tomate y toppings.",
  },
};

const COMPLETE_RECIPES_BY_LEVEL = {
  light: {
    italiano: {
      label: "Italiano",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 70,
        palta_g: 80,
        mayonesa_g: 20,
      },
    },
    completo: {
      label: "Completo",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 65,
        chucrut_g: 40,
        mayonesa_g: 20,
        americana_g: 20,
      },
    },
    vienesa_queso: {
      label: "Vienesa con Queso",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        queso_laminas_un: 1,
        mayonesa_g: 10,
      },
    },
  },
  normal: {
    italiano: {
      label: "Italiano",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 90,
        palta_g: 110,
        mayonesa_g: 25,
      },
    },
    completo: {
      label: "Completo",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 80,
        chucrut_g: 55,
        mayonesa_g: 25,
        americana_g: 25,
      },
    },
    vienesa_queso: {
      label: "Vienesa con Queso",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        queso_laminas_un: 2,
        mayonesa_g: 15,
      },
    },
  },
  heavy: {
    italiano: {
      label: "Italiano",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 110,
        palta_g: 140,
        mayonesa_g: 30,
      },
    },
    completo: {
      label: "Completo",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        tomate_g: 95,
        chucrut_g: 70,
        mayonesa_g: 30,
        americana_g: 30,
      },
    },
    vienesa_queso: {
      label: "Vienesa con Queso",
      ingredients: {
        pan_hotdog_un: 1,
        vienesa_un: 1,
        queso_laminas_un: 2,
        mayonesa_g: 20,
      },
    },
  },
};

const INGREDIENT_LABELS = {
  pan_hotdog_un: "Panes de hot dog",
  vienesa_un: "Vienesas",
  tomate_g: "Tomate",
  palta_g: "Palta",
  mayonesa_g: "Mayonesa",
  queso_laminas_un: "Queso laminado",
  chucrut_g: "Chucrut",
  americana_g: "Salsa americana",
};

const BUY_LINKS = {
  pan_hotdog_un: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=pan%20hot%20dog",
    lider: "https://www.lider.cl/supermercado/search?query=pan%20hot%20dog",
  },
  vienesa_un: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=vienesas",
    lider: "https://www.lider.cl/supermercado/search?query=vienesas",
  },
  tomate_g: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=tomate",
    lider: "https://www.lider.cl/supermercado/search?query=tomate",
  },
  palta_g: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=palta",
    lider: "https://www.lider.cl/supermercado/search?query=palta",
  },
  mayonesa_g: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=mayonesa",
    lider: "https://www.lider.cl/supermercado/search?query=mayonesa",
  },
  queso_laminas_un: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=queso%20laminado",
    lider: "https://www.lider.cl/supermercado/search?query=queso%20laminado",
  },
  chucrut_g: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=chucrut",
    lider: "https://www.lider.cl/supermercado/search?query=chucrut",
  },
  americana_g: {
    jumbo: "https://www.jumbo.cl/busqueda?ft=salsa%20americana",
    lider: "https://www.lider.cl/supermercado/search?query=salsa%20americana",
  },
};

function safeInt(value) {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : Math.max(parsed, 0);
}

function roundForShopping(key, value) {
  if (key.endsWith("_un")) {
    return Math.ceil(value);
  }

  if (key.endsWith("_g")) {
    return Math.ceil(value / 10) * 10;
  }

  return value;
}

function ingredientUnitLabel(key) {
  if (key.endsWith("_un")) {
    return "un";
  }

  if (key.endsWith("_g")) {
    return "g";
  }

  return "";
}

function perPersonValue(totalCount, participants) {
  if (participants <= 0) {
    return 0;
  }

  return Number((totalCount / participants).toFixed(2));
}

function formatPerPersonValue(value) {
  if (Number.isInteger(value)) {
    return `${value}`;
  }

  return value.toFixed(2);
}

function formatIngredientAmount(item) {
  if (!item.unit) {
    return `${item.amount}`;
  }

  return `${item.amount} ${item.unit}`;
}

function getSelectedLoadLevel() {
  const selected = document.querySelector('input[name="loadLevel"]:checked');
  return selected ? selected.value : "normal";
}

function getRecipesForSelectedLevel() {
  const level = getSelectedLoadLevel();
  return COMPLETE_RECIPES_BY_LEVEL[level] || COMPLETE_RECIPES_BY_LEVEL.normal;
}

function updateLevelDescription() {
  const description = document.getElementById("levelDescription");
  const selectedLevel = getSelectedLoadLevel();
  const levelData = LOAD_LEVELS[selectedLevel] || LOAD_LEVELS.normal;

  if (description) {
    description.textContent = levelData.description;
  }
}

function computeTotals(participants, italianos, completos, vienesaQueso, loadLevel) {
  const recipes = COMPLETE_RECIPES_BY_LEVEL[loadLevel] || COMPLETE_RECIPES_BY_LEVEL.normal;

  const totalsByComplete = {
    italiano: italianos,
    completo: completos,
    vienesa_queso: vienesaQueso,
  };

  const ingredientTotals = {};

  Object.entries(totalsByComplete).forEach(([completeType, totalCount]) => {
    const recipe = recipes[completeType].ingredients;

    Object.entries(recipe).forEach(([ingredientKey, amountPerUnit]) => {
      const currentValue = ingredientTotals[ingredientKey] || 0;
      ingredientTotals[ingredientKey] = currentValue + (totalCount * amountPerUnit);
    });
  });

  const roundedIngredients = {};
  Object.entries(ingredientTotals).forEach(([key, value]) => {
    if (value > 0) {
      roundedIngredients[key] = roundForShopping(key, value);
    }
  });

  const totalCompletos = italianos + completos + vienesaQueso;

  const completosPorPersona = {
    italiano: {
      label: "Italianos",
      value: perPersonValue(italianos, participants),
    },
    completo: {
      label: "Completos",
      value: perPersonValue(completos, participants),
    },
    vienesa_queso: {
      label: "Con Queso",
      value: perPersonValue(vienesaQueso, participants),
    },
  };

  const ingredients = {};
  Object.entries(roundedIngredients).forEach(([key, value]) => {
    ingredients[key] = {
      label: INGREDIENT_LABELS[key] || key,
      amount: value,
      unit: ingredientUnitLabel(key),
      links: BUY_LINKS[key] || {},
    };
  });

  const visibleTotalsByComplete = {};
  Object.entries(totalsByComplete).forEach(([key, value]) => {
    if (value > 0) {
      visibleTotalsByComplete[key] = {
        label: recipes[key].label,
        count: value,
      };
    }
  });

  return {
    total_people: participants,
    total_completos: totalCompletos,
    load_level: loadLevel,
    load_level_label: (LOAD_LEVELS[loadLevel] || LOAD_LEVELS.normal).label,
    completos_por_persona: completosPorPersona,
    totals_by_complete: visibleTotalsByComplete,
    ingredients,
  };
}

function updateStepperValue(inputId, action) {
  const input = document.getElementById(inputId);
  if (!input) {
    return;
  }

  const currentValue = safeInt(input.value);

  if (action === "increase") {
    input.value = currentValue + 1;
    return;
  }

  if (action === "decrease") {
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

function renderSummary(data) {
  const summaryCards = document.getElementById("summaryCards");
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
      <span class="summary-label">Nivel usado</span>
      <strong class="summary-value">${data.load_level_label}</strong>
      <div class="summary-note">
        Italianos: <strong>${formatPerPersonValue(porPersona.italiano?.value || 0)}</strong><br>
        Completos: <strong>${formatPerPersonValue(porPersona.completo?.value || 0)}</strong><br>
        Con Queso: <strong>${formatPerPersonValue(porPersona.vienesa_queso?.value || 0)}</strong>
      </div>
    </article>
  `;
}

function renderTotals(data) {
  const totalsByType = document.getElementById("totalsByType");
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

function renderIngredients(data) {
  const ingredientsList = document.getElementById("ingredientsList");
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

function renderStoreLinks(containerId, data, storeName) {
  const container = document.getElementById(containerId);
  const items = Object.values(data.ingredients).filter(
    (item) => item.links && item.links[storeName]
  );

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

function calculateIngredients() {
  const participants = safeInt(document.getElementById("participants")?.value);
  const italianos = safeInt(document.getElementById("italianos")?.value);
  const completos = safeInt(document.getElementById("completos")?.value);
  const vienesaQueso = safeInt(document.getElementById("vienesaQueso")?.value);
  const loadLevel = getSelectedLoadLevel();

  const data = computeTotals(
    participants,
    italianos,
    completos,
    vienesaQueso,
    loadLevel
  );

  const resultsSection = document.getElementById("resultsSection");

  resultsSection.classList.remove("hidden");

  renderSummary(data);
  renderTotals(data);
  renderIngredients(data);
  renderStoreLinks("jumboLinks", data, "jumbo");
  renderStoreLinks("liderLinks", data, "lider");

  resultsSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function setupCalculateButton() {
  const calculateBtn = document.getElementById("calculateBtn");
  if (!calculateBtn) {
    return;
  }

  calculateBtn.addEventListener("click", calculateIngredients);
}

function setupEnterToCalculate() {
  const ids = ["participants", "italianos", "completos", "vienesaQueso"];

  ids.forEach((id) => {
    const input = document.getElementById(id);
    if (!input) {
      return;
    }

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        calculateIngredients();
      }
    });
  });
}

function setupLoadLevelSelector() {
  const radios = document.querySelectorAll('input[name="loadLevel"]');

  radios.forEach((radio) => {
    radio.addEventListener("change", updateLevelDescription);
  });

  updateLevelDescription();
}

document.addEventListener("DOMContentLoaded", () => {
  setupSteppers();
  setupCalculateButton();
  setupEnterToCalculate();
  setupLoadLevelSelector();
});