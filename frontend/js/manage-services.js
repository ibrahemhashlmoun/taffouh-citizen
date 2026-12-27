requireRole("EMPLOYEE");

const form = element("service-form");
let services = [];
let editedId = null; // null means that the form adds a new service

function loadServices() {
  return load(element("services"), async () => {
    services = await api("GET", "/services");
    if (services.length === 0) {
      return '<div class="card">There are no services yet.</div>';
    }
    const rows = services.map(
      (service) => `
        <tr>
          <td>${escapeHtml(service.name)}</td>
          <td>${service.fees} ILS</td>
          <td>${service.durationDays} days</td>
          <td class="actions">
            <button class="small secondary" data-edit="${service.id}">Edit</button>
            <button class="small danger" data-delete="${service.id}">Delete</button>
          </td>
        </tr>`,
    );
    return `
      <div class="card table">
        <table>
          <thead>
            <tr><th>Name</th><th>Fees</th><th>Duration</th><th>Actions</th></tr>
          </thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      </div>`;
  });
}

function clearForm() {
  editedId = null;
  form.reset();
  element("form-title").textContent = "Add a service";
}

function editService(id) {
  const service = services.find((item) => item.id === id);
  editedId = id;
  element("form-title").textContent = "Edit the service";
  for (const name of ["name", "description", "requiredDocuments", "fees", "durationDays"]) {
    form.elements[name].value = service[name] ?? "";
  }
  form.elements.name.focus();
}

function deleteService(button, id) {
  if (!confirm("Delete this service?")) {
    return;
  }
  runWithButton(button, async () => {
    await api("DELETE", `/services/${id}`);
    showMessage("The service is deleted.");
    clearForm();
    await loadServices();
  });
}

element("services").addEventListener("click", (event) => {
  const { edit, delete: deleted } = event.target.dataset;
  if (edit) {
    editService(Number(edit));
  }
  if (deleted) {
    deleteService(event.target, Number(deleted));
  }
});

onSubmit(form, async (values) => {
  const data = { ...values, fees: Number(values.fees), durationDays: Number(values.durationDays) };
  if (editedId) {
    await api("PUT", `/services/${editedId}`, data);
  } else {
    await api("POST", "/services", data);
  }
  showMessage("The service is saved.");
  clearForm();
  await loadServices();
});

element("clear").onclick = clearForm;
loadServices();
