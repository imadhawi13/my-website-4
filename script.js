const loginBtn = document.getElementById("loginBtn");
const addEmpBtn = document.getElementById("addEmpBtn");
const saveEmpBtn = document.getElementById("saveEmp");
const toggleThemeBtn = document.getElementById("toggleTheme");
const sendReportBtn = document.getElementById("sendReport");

let employees = JSON.parse(localStorage.getItem("employees") || "[]");
let admin = { name: "Admin", pass: "2513" };

// LOGIN
loginBtn.addEventListener("click", () => {
  const name = document.getElementById("loginName").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();
  const msg = document.getElementById("loginMessage");

  if (name === admin.name && pass === admin.pass) {
    showPanel("admin");
    renderEmployees();
    msg.textContent = "";
    return;
  }

  const emp = employees.find(e => e.name === name && e.pass === pass);
  if (emp) {
    showPanel("employee");
    document.getElementById("welcomeText").textContent = `Welcome ${emp.name}!`;
  } else {
    msg.textContent = "Invalid credentials!";
  }
});

// ADD EMPLOYEE
addEmpBtn.addEventListener("click", () => {
  document.getElementById("addEmpForm").classList.toggle("hidden");
});

saveEmpBtn.addEventListener("click", () => {
  const name = document.getElementById("empName").value.trim();
  const pass = document.getElementById("empPass").value.trim();
  if (!name || !pass) return alert("Enter name and password!");

  const emp = { name, pass, schedule: [], events: [] };
  employees.push(emp);
  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();

  const link = `${window.location.origin}${window.location.pathname}?user=${encodeURIComponent(name)}`;
  alert(`Employee added!\nName: ${name}\nPassword: ${pass}\nLink: ${link}`);

  document.getElementById("empName").value = "";
  document.getElementById("empPass").value = "";
  document.getElementById("addEmpForm").classList.add("hidden");
});

// RENDER EMPLOYEES
function renderEmployees() {
  const list = document.getElementById("empList");
  list.innerHTML = "";
  employees.forEach(e => {
    const li = document.createElement("li");
    li.textContent = `${e.name} — Password: ${e.pass}`;
    list.appendChild(li);
  });
}

// THEME TOGGLE
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// SEND REPORT
sendReportBtn.addEventListener("click", () => {
  const txt = document.getElementById("reportText").value.trim();
  if (!txt) return alert("Please write something.");
  alert("Report submitted!");
  document.getElementById("reportText").value = "";
});

// TABS
document.querySelectorAll(".tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".tab-content").forEach(tc => tc.classList.add("hidden"));
    document.getElementById(tab).classList.remove("hidden");
  });
});

// SHOW PANELS
function showPanel(type) {
  document.getElementById("login-section").classList.add("hidden");
  document.getElementById("admin-section").classList.add("hidden");
  document.getElementById("employee-section").classList.add("hidden");

  if (type === "admin") document.getElementById("admin-section").classList.remove("hidden");
  else if (type === "employee") document.getElementById("employee-section").classList.remove("hidden");
}
