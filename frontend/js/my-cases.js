requireRole("CITIZEN");

const details = element("details");

function loadCases() {
  return load(element("cases"), async () => casesTable(await api("GET", "/requests/my"), false));
}

async function openCase(id) {
  markSelected(id);
  await load(details, async () => {
    const item = await api("GET", `/requests/${id}`);
    return `<div class="card">${caseDetails(item)}</div>`;
  });
}

onCaseClick(element("cases"), openCase);
loadCases();
