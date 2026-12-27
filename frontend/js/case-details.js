// Shows the cases and the details of one case (citizen and employee pages).

function casesTable(cases, showCitizen) {
  if (cases.length === 0) {
    return '<div class="card">There are no cases yet.</div>';
  }
  const rows = cases.map(
    (item) => `
      <tr class="clickable" data-id="${item.id}" tabindex="0">
        <td>${item.referenceNo}</td>
        ${showCitizen ? `<td>${escapeHtml(item.citizenName)}</td>` : ""}
        <td>${TEXT[item.type]}</td>
        <td>${formatDate(item.createdAt)}</td>
        <td>${statusBadge(item.status)}</td>
      </tr>`,
  );
  return `
    <div class="card table">
      <table>
        <thead>
          <tr>
            <th>Reference No.</th>
            ${showCitizen ? "<th>Citizen</th>" : ""}
            <th>Type</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>`;
}

// Calls openCase when the user clicks a row or presses Enter on it.
function onCaseClick(box, openCase) {
  const open = (event) => {
    const row = event.target.closest("tr[data-id]");
    if (row) {
      openCase(Number(row.dataset.id));
    }
  };
  box.addEventListener("click", open);
  box.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      open(event);
    }
  });
}

function markSelected(id) {
  document.querySelectorAll("tr[data-id]").forEach((row) => {
    row.classList.toggle("selected", Number(row.dataset.id) === id);
  });
}

function row(name, value) {
  return value ? `<dt>${name}</dt><dd>${escapeHtml(value)}</dd>` : "";
}

function historyItem(record) {
  const isNote = record.oldStatus === record.newStatus;
  return `
    <li>
      ${isNote ? "<strong>Note</strong>" : statusBadge(record.newStatus)}
      <small>${formatTime(record.changedAt)} - ${escapeHtml(record.changedBy)}</small>
      ${record.note ? `<p>${escapeHtml(record.note)}</p>` : ""}
    </li>`;
}

function caseDetails(item) {
  return `
    <h2>${item.referenceNo} ${statusBadge(item.status)}</h2>
    <dl>
      ${row("Service", item.serviceName)}
      ${row("Problem type", TEXT[item.reportCategory])}
      ${row("Details", item.details)}
      ${row("Location", item.location)}
    </dl>
    <h2 class="section">History</h2>
    <ul class="history">${item.history.map(historyItem).join("")}</ul>`;
}
