onSubmit(element("register-form"), async (values) => {
  await api("POST", "/auth/register", values);
  showMessage("Your account is ready. You can log in now.");
  setTimeout(() => (location.href = "index.html"), 1500);
});
