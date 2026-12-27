requireRole("CITIZEN");

const details = element("details");

function loadCases() {
  return load(element("cases"), async () => casesTable(await api("GET", "/requests/my"), false));
}

async function openCase(id) {
  markSelected(id);
  let canCancel = false;
  await load(details, async () => {
    const item = await api("GET", `/requests/${id}`);
    canCancel = item.status === "SUBMITTED";
    const button = canCancel ? '<button id="cancel" class="danger">Cancel this case</button>' : "";
    return `<div class="card">${caseDetails(item)}${button}</div>`;
  });
  if (canCancel) {
    element("cancel").onclick = () => cancelCase(id);
  }
}

function cancelCase(id) {
  if (!confirm("Cancel this case? It will be deleted.")) {
    return;
  }
  runWithButton(element("cancel"), async () => {
    await api("DELETE", `/requests/${id}`);
    showMessage("The case is cancelled.");
    details.innerHTML = "";
    await loadCases();
  });
}

onCaseClick(element("cases"), openCase);
loadCases();
