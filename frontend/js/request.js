requireRole("CITIZEN");

const serviceId = Number(new URLSearchParams(location.search).get("service"));
const form = element("request-form");

load(element("service"), async () => {
  const services = await api("GET", "/services");
  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    return '<div class="card">Please <a href="services.html">choose a service</a> first.</div>';
  }
  form.hidden = false;
  return `<p class="intro"><strong>${escapeHtml(service.name)}</strong><br />
    Required documents: ${escapeHtml(service.requiredDocuments)}</p>`;
});

onSubmit(form, async ({ details }) => {
  const saved = await api("POST", "/requests", { serviceId, details });
  form.innerHTML = `
    <h2>Your request is saved</h2>
    <p>Reference number: <strong>${saved.referenceNo}</strong></p>
    <a class="button" href="my-cases.html">Go to My Cases</a>
  `;
});
