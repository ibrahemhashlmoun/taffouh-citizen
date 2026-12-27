requireRole("CITIZEN");

const form = element("report-form");

onSubmit(form, async (values) => {
  const saved = await api("POST", "/reports", values);
  form.innerHTML = `
    <h2>Your report is saved</h2>
    <p>Reference number: <strong>${saved.referenceNo}</strong></p>
  `;
});
