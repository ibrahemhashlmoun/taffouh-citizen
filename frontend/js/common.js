// Functions used by all pages.

const TEXT = {
  SERVICE: "Service request",
  REPORT: "Problem report",
  ROADS_LIGHTING: "Roads and lighting",
  WASTE: "Waste",
  WATER: "Water",
  SUBMITTED: "Submitted",
  UNDER_REVIEW: "Under Review",
  COMPLETED: "Completed",
  REJECTED: "Rejected",
};

const LINKS = {
  GUEST: [
    ["index.html", "Log In"],
    ["register.html", "Register"],
  ],
  CITIZEN: [
    ["services.html", "Services"],
    ["report.html", "Report a Problem"],
    ["my-cases.html", "My Cases"],
  ],
  EMPLOYEE: [
    ["employee.html", "All Cases"],
    ["manage-services.html", "Manage Services"],
  ],
};

function element(id) {
  return document.getElementById(id);
}

// Stops the browser from running HTML that a user wrote in a form.
function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-GB");
}

function formatTime(value) {
  return new Date(value).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" });
}

function statusBadge(status) {
  return `<span class="status ${status}">${TEXT[status]}</span>`;
}

// Shows a message at the bottom of the page.
function showMessage(text, isError = false) {
  let box = element("message");
  if (!box) {
    box = document.createElement("div");
    box.id = "message";
    box.setAttribute("role", "status");
    document.body.append(box);
  }
  box.textContent = text;
  box.className = isError ? "error" : "";
  box.hidden = false;
  clearTimeout(box.timer);
  box.timer = setTimeout(() => (box.hidden = true), 6000);
}

function logOut() {
  localStorage.clear();
  location.href = "index.html";
}

// Opens the login page if the user does not have the right role.
function requireRole(role) {
  if (localStorage.getItem("role") !== role) {
    location.replace("index.html");
  }
}

// Sends a request to the backend and returns the answer.
async function api(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`/api${path}`, { method, headers, body: JSON.stringify(body) });
  } catch {
    throw new Error("Cannot connect to the server. Please try again.");
  }

  // The login time ended, so the user must log in again.
  if (response.status === 401 && token) {
    logOut();
  }

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error("The server is not ready. Please try again.");
  }
  if (!response.ok) {
    throw new Error([data?.message].flat().join(". ") || "Something went wrong");
  }
  return data;
}

// Shows "Loading..." and then the content, or an error with a retry button.
async function load(box, getContent) {
  box.innerHTML = '<div class="card">Loading...</div>';
  try {
    box.innerHTML = await getContent();
  } catch (error) {
    box.innerHTML = `<div class="card"><p>${escapeHtml(error.message)}</p><button>Try again</button></div>`;
    box.querySelector("button").onclick = () => load(box, getContent);
  }
}

// Runs the work and stops the user from clicking the button twice.
async function runWithButton(button, work) {
  const text = button.textContent;
  button.disabled = true;
  button.textContent = "Please wait...";
  try {
    await work();
  } catch (error) {
    showMessage(error.message, true);
  }
  button.disabled = false;
  button.textContent = text;
}

// Reads the form and gives its values to the work function.
function onSubmit(form, work) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    runWithButton(form.querySelector("[type=submit]"), () => work(values));
  });
}

function showHeader() {
  const role = localStorage.getItem("role") ?? "GUEST";
  const page = location.pathname.split("/").pop() || "index.html";
  const links = LINKS[role].map(
    ([url, text]) => `<a href="${url}" class="${url === page ? "active" : ""}">${text}</a>`,
  );
  if (role !== "GUEST") {
    links.push('<a href="#" id="log-out">Log Out</a>');
  }

  element("header").innerHTML =
    `<a class="logo" href="index.html">Taffouh Citizen</a><nav>${links.join("")}</nav>`;
  element("log-out")?.addEventListener("click", (event) => {
    event.preventDefault();
    logOut();
  });
}

showHeader();
