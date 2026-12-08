(() => {
  // Basic pager: the compact 1–5 design shown in the reference video.
  let basicCurrent = 1;
  const basicButtons = [...document.querySelectorAll("[data-basic-page]")];
  const basicFeedback = document.getElementById("basicFeedback");
  function renderBasic() {
    basicButtons.forEach(button => {
      const active = Number(button.dataset.basicPage) === basicCurrent;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    basicFeedback.textContent = `Showing page ${basicCurrent} of 5`;
    document.querySelector('[data-basic-step="-1"]').disabled = basicCurrent === 1;
    document.querySelector('[data-basic-step="1"]').disabled = basicCurrent === 5;
  }
  basicButtons.forEach(button => button.addEventListener("click", () => {
    basicCurrent = Number(button.dataset.basicPage); renderBasic();
  }));
  document.querySelectorAll("[data-basic-step]").forEach(button => button.addEventListener("click", () => {
    basicCurrent = Math.min(5, Math.max(1, basicCurrent + Number(button.dataset.basicStep)));
    renderBasic();
  }));

  // Premium pager: page window, ellipses, page-size selector and Go to input.
  const totalItems = 100;
  let currentPage = 1;
  let pageSize = 10;
  const pageList = document.getElementById("pageList");
  const prev = document.getElementById("prevPage");
  const next = document.getElementById("nextPage");
  const pageSizeSelect = document.getElementById("pageSize");
  const gotoForm = document.getElementById("gotoForm");
  const gotoInput = document.getElementById("gotoInput");
  const rangeText = document.getElementById("rangeText");
  const currentText = document.getElementById("currentText");
  const rows = document.getElementById("recordRows");
  const recordCount = document.getElementById("recordCount");
  const totalPages = () => Math.ceil(totalItems / pageSize);

  function addPage(value) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "page-number" + (value === currentPage ? " active" : "");
    button.textContent = value;
    button.setAttribute("aria-label", `Page ${value}`);
    if (value === currentPage) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => goToPage(value));
    pageList.append(button);
  }
  function addDots() {
    const span = document.createElement("span");
    span.className = "page-dots";
    span.textContent = "…";
    span.setAttribute("aria-hidden", "true");
    pageList.append(span);
  }
  function renderPageButtons() {
    const total = totalPages();
    pageList.replaceChildren();
    // Keep first, last, current and its immediate neighbours visible.
    let pages = new Set([1, total, currentPage, currentPage - 1, currentPage + 1]);
    pages = [...pages].filter(n => n >= 1 && n <= total).sort((a,b) => a-b);
    let previous = 0;
    pages.forEach(page => {
      if (previous && page - previous > 1) addDots();
      addPage(page);
      previous = page;
    });
    prev.disabled = currentPage === 1;
    next.disabled = currentPage === total;
    gotoInput.max = total;
    gotoInput.value = currentPage;
    currentText.textContent = `Page ${currentPage} of ${total}`;
    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    rangeText.textContent = `Showing ${start}–${end} of ${totalItems} items`;
    recordCount.textContent = `${end - start + 1} records`;
    renderRecords(start, end);
  }
  function renderRecords(start, end) {
    rows.replaceChildren();
    for (let id = start; id <= end; id++) {
      const tr = document.createElement("tr");
      const status = id % 4 === 0 ? "Pending" : "Active";
      const category = ["Design", "Development", "Marketing", "Operations"][(id - 1) % 4];
      const cells = [String(id).padStart(2, "0"), `Sample item ${id}`, category];
      cells.forEach(value => {
        const td = document.createElement("td"); td.textContent = value; tr.append(td);
      });
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status" + (status === "Pending" ? " pending" : "");
      badge.textContent = status; statusCell.append(badge); tr.append(statusCell);
      rows.append(tr);
    }
  }
  function goToPage(page) {
    currentPage = Math.max(1, Math.min(totalPages(), Math.trunc(page)));
    renderPageButtons();
  }
  prev.addEventListener("click", () => goToPage(currentPage - 1));
  next.addEventListener("click", () => goToPage(currentPage + 1));
  pageSizeSelect.addEventListener("change", () => {
    pageSize = Number(pageSizeSelect.value);
    currentPage = 1;
    renderPageButtons();
  });
  gotoForm.addEventListener("submit", event => {
    event.preventDefault();
    const target = Number(gotoInput.value);
    if (!Number.isInteger(target) || target < 1 || target > totalPages()) {
      gotoInput.setCustomValidity(`Enter a page from 1 to ${totalPages()}.`);
      gotoInput.reportValidity();
      return;
    }
    gotoInput.setCustomValidity("");
    goToPage(target);
  });
  gotoInput.addEventListener("input", () => gotoInput.setCustomValidity(""));
  renderBasic();
  renderPageButtons();
})();