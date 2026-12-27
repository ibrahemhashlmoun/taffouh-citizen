requireRole("EMPLOYEE");

// The statuses that the employee can choose (BR-06).
const NEXT_STATUSES = {
  SUBMITTED: ["UNDER_REVIEW"],
  UNDER_REVIEW: ["COMPLETED", "REJECTED"],
  COMPLETED: [],
  REJECTED: [],
};

const details = element("details");

function loadCases() {
  return load(element("cases"), async () => casesTable(await api("GET", "/employee/requests"), true));
}

function actionsForm(item) {
  const buttons = NEXT_STATUSES[item.status].map(
    (status) => `<button type="button" data-status="${status}">${TEXT[status]}</button>`,
  );
  return `
    <form id="actions-form" class="section">
      <label for="note">Note</label>
      <textarea id="note" name="note" rows="3" placeholder="Write a note"></textarea>
      <button type="submit" class="secondary">Save Note</button>
      ${buttons.length > 0 ? `<label>Change status to</label><div class="actions">${buttons.join("")}</div>` : ""}
    </form>`;
}

async function openCase(id) {
  markSelected(id);
  await load(details, async () => {
    const item = await api("GET", `/requests/${id}`);
    const citizen = `<dl>${row("Name", item.citizenName)}${row("Phone", item.citizenPhone)}</dl>`;
    return `<div class="card">${caseDetails(item)}<h2 class="section">Citizen</h2>${citizen}${actionsForm(item)}</div>`;
  });

  const form = element("actions-form");
  if (!form) {
    return;
  }
  form.querySelectorAll("[data-status]").forEach((button) => {
    button.onclick = () => runWithButton(button, () => changeStatus(id, button.dataset.status));
  });
  onSubmit(form, ({ note }) => saveNote(id, note));
}

async function changeStatus(id, status) {
  await api("PATCH", `/employee/requests/${id}/status`, { status, note: element("note").value });
  showMessage(`The status is now ${TEXT[status]}.`);
  await loadCases();
  await openCase(id);
}

async function saveNote(id, note) {
  await api("POST", `/employee/requests/${id}/notes`, { note });
  showMessage("The note is saved.");
  await openCase(id);
}

onCaseClick(element("cases"), openCase);
loadCases();
