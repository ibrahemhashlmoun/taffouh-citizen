const HOME_PAGES = {
  CITIZEN: "services.html",
  EMPLOYEE: "employee.html",
};

function openHomePage() {
  const page = HOME_PAGES[localStorage.getItem("role")];
  if (page) {
    location.replace(page);
  }
}

openHomePage();

onSubmit(element("login-form"), async (values) => {
  const { token, role } = await api("POST", "/auth/login", values);
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  showHeader();
  showMessage("You are logged in.");
  openHomePage();
});
