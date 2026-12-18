(() => {
  const machines = window.IICR_MACHINES || [];
  const motifs = ["honk", "macmini", "lando2", "wii", "pi", "apu", "xserve08", "xserve09", "imac", "craig", "dell", "xeon"];
  const myths = [
    "Zeus, elevated administration. Observes labor from Olympus and assigns the expensive part to somebody else.",
    "Hermes, messenger. Moves source, artifacts, and responsibility between machines.",
    "Sisyphus. The build completes. The build begins again. Retirement remains computationally undefined.",
    "Prometheus. Consumer entertainment hardware carrying the forbidden fire of a general-purpose operating system.",
    "A small classical automaton awaiting identification, retrieval, and a boot test.",
    "Hephaestus. Practical engineering and reliability from a discontinued forge.",
    "Atlas. Burdened enterprise infrastructure with secondary functions in residential heating and acoustic warfare.",
    "A funerary stele. Institutional service record closed; whether the remains persist is unknown.",
    "An artifact from a previous technological civilization. Repair and identification precede assignment.",
    "An unidentified archaeological specimen of uncertain computational significance.",
    "The Oracle of Delphi. Processor, firmware, kernel, and userspace remain open to interpretation.",
    "The lost Colossus of Rhodes. Monumental computational capacity, uncertain availability, questionable provenance."
  ];

  const papers = {"11":"<p><a href=\"dell.html\">The question of architecture ↗</a></p>","12":"<p><a href=\"xeon.html\">An inquiry into the whereabouts of 512 GiB of ECC memory ↗</a></p>","15":"<p><a href=\"framework.html\">The ship of Theseus ↗</a></p>","03":"<p><a href=\"lando2.html\">On the limits of willing participation ↗</a></p>","04":"<p><a href=\"wii.html\">The acquisition of fire ↗</a></p>","01":"<p><a href=\"hermes.html\">The invisible hand of management ↗</a></p><p><a href=\"darwin.html\">An unnecessary operating system ↗</a></p>","06":"<p><a href=\"apu.html\">A formerly reliable public servant ↗</a></p>"};
  const list = document.getElementById("register-list");
  const search = document.getElementById("register-search");
  const count = document.getElementById("filter-status");
  const empty = document.getElementById("empty");
  const buttons = [...document.querySelectorAll("[data-filter]")];
  let active = "all";

  if (!list) return;

  const counts = { all: machines.length, operational: 0, awaiting: 0, historical: 0, missing: 0, deceased: 0 };
  machines.forEach((m) => { if (m.status in counts) counts[m.status]++; });
  const pad = (n) => String(n).padStart(2, "0");
  document.querySelectorAll("[data-count]").forEach((node) => {
    const key = node.dataset.count;
    const value = key === "unresolved" ? counts.awaiting + counts.missing + counts.historical : key === "total" ? counts.all : counts[key];
    if (Number.isFinite(value)) node.textContent = pad(value);
  });
  buttons.forEach((button) => {
    const n = counts[button.dataset.filter];
    button.textContent = `${button.dataset.label} ${button.dataset.filter === "all" ? n : pad(n)}`;
  });

  list.innerHTML = machines.map((m, i) => {
    const number = String(i + 1).padStart(2, "0");
    const motif = m.motif || motifs[i] || "relic";
    const statusClass = m.status;
    const configRow = m.config ? `<div><dt>Configuration</dt><dd>${m.config}</dd></div>` : "";
    const benchmarkRow = m.benchmarkEnv ? `<div><dt>Historical benchmark environment</dt><dd>${m.benchmarkEnv}</dd></div>` : "";
    return `<details id="machine-${number}" class="record" data-status="${m.status}" data-search="${`${m.name} ${m.model} ${m.cpu} ${m.spec} ${m.memory} ${m.storage} ${m.condition} ${m.os} ${m.config || ""} ${m.benchmarkEnv || ""} ${m.department} ${m.note} ${m.myth || myths[i]}`.toLowerCase()}">
      <summary>
        <span class="record-no"><span class="visually-hidden">Catalogue number </span>${number}</span>
        <svg class="record-motif" aria-hidden="true"><use href="#motif-${motif}"></use></svg>
        <span class="record-name"><span class="visually-hidden">Machine: </span>${m.name}<small><span class="visually-hidden">Model: </span>${m.model}</small></span>
        <span class="record-spec"><span class="visually-hidden">Processor: </span>${m.cpu}<small><span class="visually-hidden">Configuration and memory: </span>${m.spec} · ${m.memory}</small></span>
        <span class="record-status ${statusClass}"><span class="visually-hidden">Condition: </span>${m.condition}<small><span class="visually-hidden">Operating system: </span>${m.os}</small></span>
        <span class="record-dept"><span class="visually-hidden">Department: </span>${m.department}</span>
        <span class="record-toggle" aria-hidden="true">+</span>
      </summary>
      <div class="record-detail">
        <div><p class="record-note">${m.note}</p>${papers[number] || ""}</div>
        <dl>
          <div><dt>Compute</dt><dd>${m.cpu} · ${m.spec}</dd></div>
          <div><dt>Memory</dt><dd>${m.memory}</dd></div>
          <div><dt>Storage</dt><dd>${m.storage}</dd></div>
          <div><dt>Operating system</dt><dd>${m.os}</dd></div>
          ${configRow}
          ${benchmarkRow}
          <div><dt>Department</dt><dd>${m.department}</dd></div>
          <div><dt>Mythic designation</dt><dd>${m.myth || myths[i]}</dd></div>
        </dl>
      </div>
    </details>`;
  }).join("");

  const records = [...list.querySelectorAll(".record")];

  function update() {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    records.forEach((record) => {
      const statusMatch = active === "all" || record.dataset.status === active;
      const queryMatch = !query || record.dataset.search.includes(query);
      record.hidden = !(statusMatch && queryMatch);
      if (!record.hidden) shown++;
    });
    count.textContent = `${shown} record${shown === 1 ? "" : "s"} · catalogue order, not performance rank`;
    empty.hidden = shown !== 0;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      active = button.dataset.filter;
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      update();
    });
  });
  search.addEventListener("input", update);
  update();

  function reveal() {
    const item = records.find(row => '#' + row.id === location.hash);
    if (!item) return;
    search.value = '';
    buttons[0].click();
    item.open = true;
    item.scrollIntoView();
  }
  window.addEventListener('hashchange', reveal);
  reveal();
})();
