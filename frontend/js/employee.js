requireRole("EMPLOYEE");

const details = element("details");

function loadCases() {
  return load(element("cases"), async () => casesTable(await api("GET", "/employee/requests"), true));
}

async function openCase(id) {
  markSelected(id);
  await load(details, async () => {
    const item = await api("GET", `/requests/${id}`);
    const citizen = `<dl>${row("Name", item.citizenName)}${row("Phone", item.citizenPhone)}</dl>`;
    return `<div class="card">${caseDetails(item)}<h2 class="section">Citizen</h2>${citizen}</div>`;
  });
}

onCaseClick(element("cases"), openCase);
loadCases();
