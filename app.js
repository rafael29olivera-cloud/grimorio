/* Grimório — biblioteca de magias D&D 5e (referência 2014).
   Catálogo dividido por círculo em data/spells/. */
(function () {
  "use strict";

  const LEVELS = [
    "Truques", "1º círculo", "2º círculo", "3º círculo", "4º círculo",
    "5º círculo", "6º círculo", "7º círculo", "8º círculo", "9º círculo"
  ];

  const state = {
    classes: [], subclasses: [], sources: [], spells: [],
    access: [], conditions: [], spellMap: new Map()
  };

  const el = {
    library: document.getElementById("library-view"),
    detail: document.getElementById("detail-view"),
    search: document.getElementById("spell-search"),
    classFilter: document.getElementById("class-filter"),
    subclassFilter: document.getElementById("subclass-filter"),
    levelFilter: document.getElementById("level-filter"),
    sourceFilter: document.getElementById("source-filter"),
    count: document.getElementById("result-count"),
    results: document.getElementById("spell-results"),
    detailContent: document.getElementById("spell-detail-content"),
    back: document.getElementById("back-to-library"),
    clear: document.getElementById("clear-filters")
  };

  async function readJson(path) {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error("Não foi possível carregar " + path);
    return response.json();
  }

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  }

  function className(id) {
    const item = state.classes.find(function (entry) { return entry.id === id; });
    return item ? item.name : id || "Classe não identificada";
  }

  function subclassName(id) {
    const item = state.subclasses.find(function (entry) { return entry.id === id; });
    return item ? item.name : id || "Subclasse";
  }

  function sourceName(id) {
    const item = state.sources.find(function (entry) { return entry.id === id; });
    return item ? item.name : id || "Fonte não informada";
  }

  function accessLabel(type) {
    const labels = {
      class_list: "Lista da classe",
      expanded_list: "Lista expandida",
      always_prepared: "Sempre preparada",
      additional_known: "Magia adicional conhecida/preparada",
      subclass_choice: "Opção de característica de subclasse",
      subclass_option: "Opção especial da subclasse",
      special_access: "Acesso especial"
    };
    return labels[type] || "Acesso";
  }

  function spellAccess(spellId) {
    return state.access.filter(function (entry) { return entry.spell_id === spellId; });
  }

  function renderClassOptions() {
    const options = state.classes.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name, "pt-BR");
    });
    el.classFilter.innerHTML = '<option value="">Todas as classes</option>' + options.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + "</option>";
    }).join("");
  }

  function renderSubclassOptions() {
    const classId = el.classFilter.value;
    const options = state.subclasses.filter(function (item) { return item.class_id === classId; })
      .sort(function (a, b) { return a.name.localeCompare(b.name, "pt-BR"); });

    if (!classId) {
      el.subclassFilter.innerHTML = '<option value="">Escolha uma classe primeiro</option>';
      el.subclassFilter.disabled = true;
      return;
    }

    if (!options.length) {
      el.subclassFilter.innerHTML = '<option value="">Esta classe não tem subclasses cadastradas</option>';
      el.subclassFilter.disabled = true;
      return;
    }

    el.subclassFilter.disabled = false;
    el.subclassFilter.innerHTML = '<option value="">Todas as subclasses</option>' + options.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + "</option>";
    }).join("");
  }

  function renderSourceOptions() {
    const options = state.sources.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name, "pt-BR");
    });
    el.sourceFilter.innerHTML = '<option value="">Todas as fontes</option>' + options.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + "</option>";
    }).join("");
  }

  function isAccessibleForFilters(spell) {
    const classId = el.classFilter.value;
    const subclassId = el.subclassFilter.value;
    if (!classId && !subclassId) return true;

    const rows = spellAccess(spell.id);
    return rows.some(function (row) {
      if (classId && row.class_id !== classId) return false;
      if (subclassId && row.subclass_id && row.subclass_id !== subclassId) return false;
      return true;
    });
  }

  function matchesFilters(spell) {
    const query = normalize(el.search.value);
    const damageSearch = spell.damage && typeof spell.damage === "object"
      ? [spell.damage.formula, spell.damage.type, spell.damage.application].join(" ")
      : spell.damage;
    const healingSearch = spell.healing && typeof spell.healing === "object"
      ? [spell.healing.formula, spell.healing.type].join(" ")
      : spell.healing;
    const conditionFields = ["conditions", "conditions_removed", "conditions_suppressed", "conditions_immunities"];
    const conditionSearch = conditionFields.flatMap(function (field) {
      return (spell[field] || []).map(function (id) {
        const condition = state.conditions.find(function (item) { return item.id === id; });
        return condition ? condition.name + " " + condition.summary : id;
      });
    });
    const sourceSearch = (Array.isArray(spell.source_ids) ? spell.source_ids : [spell.source_id])
      .map(function (id) { return sourceName(id); });
    const searchText = normalize([
      spell.name, spell.original_name, spell.school, spell.summary, spell.description,
      spell.effect_summary, damageSearch, healingSearch, spell.attack_type, spell.attack_or_save,
      spell.saving_throw, spell.scaling, spell.upcast, spell.range, spell.casting_time,
      spell.duration, spell.material_components, ...(spell.components || []),
      ...(spell.tags || []), ...conditionSearch, ...sourceSearch
    ].join(" "));
    if (query && !searchText.includes(query)) return false;
    if (el.levelFilter.value !== "" && Number(spell.level) !== Number(el.levelFilter.value)) return false;
    const spellSources = Array.isArray(spell.source_ids) ? spell.source_ids : [spell.source_id];
    if (el.sourceFilter.value && !spellSources.includes(el.sourceFilter.value)) return false;
    return isAccessibleForFilters(spell);
  }

  function accessBadges(spell) {
    const rows = spellAccess(spell.id);
    const classId = el.classFilter.value;
    const subclassId = el.subclassFilter.value;
    const visible = rows.filter(function (row) {
      if (classId && row.class_id !== classId) return false;
      if (subclassId && row.subclass_id && row.subclass_id !== subclassId) return false;
      return true;
    });
    const labels = [];
    visible.forEach(function (row) {
      let label = row.subclass_id
        ? className(row.class_id) + " · " + subclassName(row.subclass_id)
        : (row.class_id ? className(row.class_id) : (row.feature_name || "Acesso especial"));
      if (row.class_id && row.feature_name && row.type !== "class_list") {
        label += " · " + row.feature_name;
      }
      if (labels.indexOf(label) === -1) labels.push(label);
    });
    return labels.slice(0, 3);
  }

  function renderResults() {
    const matching = state.spells.filter(matchesFilters).sort(function (a, b) {
      if (Number(a.level) !== Number(b.level)) return Number(a.level) - Number(b.level);
      return a.name.localeCompare(b.name, "pt-BR");
    });

    el.count.textContent = matching.length + (matching.length === 1 ? " magia encontrada" : " magias encontradas");

    if (!state.spells.length) {
      el.results.innerHTML =
        '<div class="empty-state"><div class="empty-symbol" aria-hidden="true">✧</div>' +
        '<h2>O grimório está sendo preparado</h2>' +
        '<p>A estrutura de pesquisa está pronta. Ainda não há magias cadastradas. Vamos começar pelos truques e conferir cada lista antes de avançar.</p></div>';
      return;
    }

    if (!matching.length) {
      el.results.innerHTML =
        '<div class="empty-state"><div class="empty-symbol" aria-hidden="true">⌕</div>' +
        '<h2>Nenhuma magia encontrada</h2><p>Tente outro nome ou ajuste os filtros de classe, subclasse, círculo ou fonte.</p></div>';
      return;
    }

    const groups = {};
    matching.forEach(function (spell) {
      const level = Number(spell.level);
      if (!groups[level]) groups[level] = [];
      groups[level].push(spell);
    });

    el.results.innerHTML = Object.keys(groups).sort(function (a, b) { return Number(a) - Number(b); }).map(function (level) {
      const items = groups[level];
      const heading = LEVELS[Number(level)] || (level + "º círculo");
      return '<section class="level-group"><div class="level-heading"><h2>' + escapeHtml(heading) +
        '</h2><span>' + items.length + (items.length === 1 ? " magia" : " magias") + '</span></div>' +
        '<div class="spell-list">' + items.map(renderSpellCard).join("") + '</div></section>';
    }).join("");

    el.results.querySelectorAll("[data-spell-id]").forEach(function (button) {
      button.addEventListener("click", function () { openSpell(button.getAttribute("data-spell-id")); });
    });
  }

  function renderSpellCard(spell) {
    const classLabels = accessBadges(spell);
    const badges = classLabels.map(function (label) {
      return '<span class="pill neutral">' + escapeHtml(label) + '</span>';
    }).join("");
    const summary = spell.summary ? '<p>' + escapeHtml(spell.summary) + '</p>' : '<p>Abra para consultar os detalhes desta magia.</p>';
    const school = spell.school ? '<span class="pill">' + escapeHtml(spell.school) + '</span>' : "";
    const flags = [
      spell.concentration ? '<span class="pill flag">Concentração</span>' : "",
      spell.ritual ? '<span class="pill neutral">Ritual</span>' : ""
    ].join("");
    return '<button class="spell-card" type="button" data-spell-id="' + escapeHtml(spell.id) + '">' +
      '<span class="spell-card-main"><h3>' + escapeHtml(spell.name) + '</h3>' + summary + '</span>' +
      '<span class="spell-card-meta">' + school + flags + badges + '</span></button>';
  }

  function section(title, content) {
    if (!content) return "";
    return '<section class="detail-section"><h2>' + escapeHtml(title) + '</h2><p>' + escapeHtml(content) + '</p></section>';
  }

  function sectionMarkup(title, markup) {
    if (!markup) return "";
    return '<section class="detail-section"><h2>' + escapeHtml(title) + '</h2>' + markup + '</section>';
  }

  function damageDescription(damage) {
    if (!damage) return "";
    if (typeof damage === "string") return damage;
    const formula = damage.formula || "";
    const type = damage.type ? " de dano " + damage.type : "";
    const application = damage.application ? " — " + damage.application : "";
    return (formula + type + application).trim();
  }

  function renderAccessDetail(spell) {
    const rows = spellAccess(spell.id);
    if (!rows.length) return '<p>Nenhuma relação de acesso foi registrada para esta magia.</p>';
    return '<ul class="access-list">' + rows.map(function (row) {
      let label = row.class_id ? className(row.class_id) + " — " + accessLabel(row.type) : "Acesso especial — " + (row.feature_name || accessLabel(row.type));
      if (row.subclass_id) label += " (" + subclassName(row.subclass_id) + ")";
      if (row.minimum_level) label += " · nível " + row.minimum_level + "+";
      if (row.feature_name && row.class_id) label += " · " + row.feature_name;
      if (row.note) label += " · " + row.note;
      if (row.source_id) label += " · Fonte: " + sourceName(row.source_id);
      return "<li>" + escapeHtml(label) + "</li>";
    }).join("") + "</ul>";
  }

  function renderConditionGroup(title, ids) {
    if (!Array.isArray(ids) || !ids.length) return "";
    const items = ids.map(function (id) {
      const condition = state.conditions.find(function (item) { return item.id === id; });
      return {
        name: condition ? condition.name : id,
        summary: condition ? condition.summary : ""
      };
    });
    return sectionMarkup(title,
      '<ul class="condition-list">' + items.map(function (item) {
        return '<li class="condition-item"><strong>' + escapeHtml(item.name) + '</strong>' +
          (item.summary ? '<p>' + escapeHtml(item.summary) + '</p>' : "") +
          '</li>';
      }).join("") + '</ul>');
  }

  function renderConditions(spell) {
    return [
      renderConditionGroup("Condições aplicadas", spell.conditions),
      renderConditionGroup("Condições removidas", spell.conditions_removed),
      renderConditionGroup("Condições suprimidas", spell.conditions_suppressed),
      renderConditionGroup("Imunidades a condições", spell.conditions_immunities)
    ].join("");
  }

  function renderTags(spell) {
    const tags = (Array.isArray(spell.tags) ? spell.tags : []).filter(function (tag) {
      return tag !== "concentração" && tag !== "ritual";
    });
    if (!tags.length) return "";
    return sectionMarkup("Categorias",
      '<div class="tag-list">' + tags.map(function (tag) {
        return '<span class="pill neutral">' + escapeHtml(tag) + '</span>';
      }).join("") + '</div>');
  }

  function openSpell(spellId) {
    const spell = state.spellMap.get(spellId);
    if (!spell) return;
    if (window.location.hash !== "#magia/" + encodeURIComponent(spellId)) {
      window.location.hash = "magia/" + encodeURIComponent(spellId);
    }
    showSpellDetail(spell);
  }

  function showSpellDetail(spell) {
    el.library.hidden = true;
    el.detail.hidden = false;
    const level = LEVELS[Number(spell.level)] || (spell.level + "º círculo");
    const badges = [
      '<span class="pill">' + escapeHtml(level) + '</span>',
      spell.school ? '<span class="pill neutral">' + escapeHtml(spell.school) + '</span>' : "",
      spell.concentration ? '<span class="pill">Concentração</span>' : "",
      spell.ritual ? '<span class="pill neutral">Ritual</span>' : ""
    ].join("");

    const components = Array.isArray(spell.components) ? spell.components.join(", ") : spell.components;
    const stats = [
      ["Conjuração", spell.casting_time],
      ["Alcance", spell.range],
      ["Componentes", components],
      ["Duração", spell.duration],
      ["Concentração", spell.concentration ? "Sim" : "Não"],
      ["Ritual", spell.ritual ? "Sim" : "Não"]
    ].map(function (item) {
      return '<div class="detail-stat"><span>' + escapeHtml(item[0]) + '</span><strong>' +
        escapeHtml(item[1] || "Não informado") + "</strong></div>";
    }).join("");

    let html = '<div class="detail-hero"><p class="eyebrow">CONSULTA DE MAGIA</p><h1>' +
      escapeHtml(spell.name) + '</h1><p class="detail-school">' + escapeHtml(spell.school || "Escola não informada") +
      '</p><div class="detail-badges">' + badges + '</div></div>' +
      '<div class="detail-grid">' + stats + "</div>";

    html += section("Componente material", spell.material_components);
    html += section("Resumo", spell.summary);
    html += section("Descrição e funcionamento", spell.description);
    html += section("Efeitos e limitações", spell.effect_summary);
    html += renderTags(spell);
    html += renderConditions(spell);
    html += section("Progressão em círculos superiores", spell.upcast);
    html += '<section class="detail-section"><h2>Classes e formas de acesso</h2>' + renderAccessDetail(spell) + "</section>";
    html += section("Tipo de ataque", spell.attack_type);
    html += section("Dano", damageDescription(spell.damage));
    html += section("Cura", spell.healing);
    html += section("Teste de resistência", spell.saving_throw);
    html += section("Progressão por nível do personagem", spell.scaling);
    const spellSourceIds = Array.isArray(spell.source_ids) ? spell.source_ids : [spell.source_id];
    const spellSourceText = spellSourceIds.map(sourceName).filter(Boolean).join(" · ");
    html += '<section class="detail-section"><h2>Fonte</h2><p>' +
      escapeHtml(spellSourceText || "Fonte não informada") +
      (spell.source_page ? " · página " + escapeHtml(spell.source_page) : "") + "</p></section>";

    el.detailContent.innerHTML = html;
    document.title = spell.name + " — Grimório";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function routeFromHash() {
    const match = window.location.hash.match(/^#magia\/(.+)$/);
    if (!match) {
      el.detail.hidden = true;
      el.library.hidden = false;
      document.title = "Grimório — D&D 5ª edição";
      return;
    }
    const id = decodeURIComponent(match[1]);
    const spell = state.spellMap.get(id);
    if (spell) showSpellDetail(spell);
    else {
      el.detail.hidden = true;
      el.library.hidden = false;
    }
  }

  function clearFilters() {
    el.search.value = "";
    el.classFilter.value = "";
    renderSubclassOptions();
    el.levelFilter.value = "";
    el.sourceFilter.value = "";
    renderResults();
  }

  async function initialise() {
    try {
      const paths = [
        "./data/classes.json", "./data/subclasses.json", "./data/sources.json",
        "./data/access.json", "./data/conditions.json"
      ];
      const baseData = await Promise.all(paths.map(readJson));
      state.classes = baseData[0];
      state.subclasses = baseData[1];
      state.sources = baseData[2];
      state.access = baseData[3];
      state.conditions = baseData[4];

      const spellFiles = [];
      for (let level = 0; level <= 9; level += 1) {
        spellFiles.push("./data/spells/circle-" + level + ".json");
      }
      const spellLists = await Promise.all(spellFiles.map(readJson));
      state.spells = spellLists.reduce(function (all, list) { return all.concat(list); }, []);
      state.spellMap = new Map(state.spells.map(function (spell) { return [spell.id, spell]; }));

      renderClassOptions();
      renderSourceOptions();
      renderSubclassOptions();
      renderResults();
      routeFromHash();
    } catch (error) {
      console.error(error);
      el.count.textContent = "Não foi possível carregar os arquivos do catálogo.";
      el.results.innerHTML =
        '<div class="empty-state"><h2>Erro ao carregar o Grimório</h2>' +
        '<p>Confira se os arquivos da pasta data estão disponíveis. Detalhes: ' +
        escapeHtml(error.message) + "</p></div>";
    }
  }

  el.search.addEventListener("input", renderResults);
  el.classFilter.addEventListener("change", function () {
    renderSubclassOptions();
    renderResults();
  });
  el.subclassFilter.addEventListener("change", renderResults);
  el.levelFilter.addEventListener("change", renderResults);
  el.sourceFilter.addEventListener("change", renderResults);
  el.clear.addEventListener("click", clearFilters);
  el.back.addEventListener("click", function () {
    window.location.hash = "";
    el.detail.hidden = true;
    el.library.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      el.search.focus();
    }
    if (event.key === "Escape" && !el.detail.hidden) {
      window.location.hash = "";
      el.detail.hidden = true;
      el.library.hidden = false;
    }
  });
  window.addEventListener("hashchange", routeFromHash);

  initialise();
}());
