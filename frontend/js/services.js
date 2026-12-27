requireRole("CITIZEN");

load(element("services"), async () => {
  const services = await api("GET", "/services");
  if (services.length === 0) {
    return '<div class="card">There are no services yet.</div>';
  }
  return services
    .map(
      (service) => `
        <div class="card">
          <h2>${escapeHtml(service.name)}</h2>
          <p>${escapeHtml(service.description)}</p>
          <dl>
            <dt>Required documents</dt>
            <dd>${escapeHtml(service.requiredDocuments)}</dd>
            <dt>Fees</dt>
            <dd>${service.fees} ILS</dd>
            <dt>Duration</dt>
            <dd>${service.durationDays} days</dd>
          </dl>
          <a class="button" href="request.html?service=${service.id}">Apply</a>
        </div>`,
    )
    .join("");
});
