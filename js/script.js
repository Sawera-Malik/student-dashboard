const STORAGE_KEY = "studentDeskRecords";
const sampleStudents = [
  {id:1,name:"Ayesha Khan",email:"ayesha@example.com",course:"BS Computer Science",marks:86},
  {id:2,name:"Hamza Ali",email:"hamza@example.com",course:"BS Information Technology",marks:72},
  {id:3,name:"Fatima Noor",email:"fatima@example.com",course:"BS Computer Science",marks:45},
  {id:4,name:"Usman Ahmed",email:"usman@example.com",course:"BBA",marks:91}
];
let students = loadStudents();
const $ = (id) => document.getElementById(id);
const tableBody = $("studentTableBody");
const modalBackdrop = $("modalBackdrop");
let toastTimer;

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleStudents;
  } catch (error) {
    console.error("Could not read saved records:", error);
    return sampleStudents;
  }
}
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}
function getInitials(name) {
  return name.trim().split(/\s+/).slice(0,2).map(part => part[0].toUpperCase()).join("");
}
function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
}
function updateStats() {
  const passed = students.filter(student => Number(student.marks) >= 50).length;
  const totalMarks = students.reduce((sum, student) => sum + Number(student.marks), 0);
  $("totalCount").textContent = students.length;
  $("passedCount").textContent = passed;
  $("failedCount").textContent = students.length - passed;
  $("averageMarks").textContent = students.length ? `${Math.round(totalMarks / students.length)}%` : "0%";
}
function renderStudents() {
  const query = $("searchInput").value.trim().toLowerCase();
  const status = $("statusFilter").value;
  const sort = $("sortSelect").value;
  let visibleStudents = students.filter(student => {
    const matchesText = student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query) || student.course.toLowerCase().includes(query);
    const passed = Number(student.marks) >= 50;
    const matchesStatus = status === "all" || (status === "pass" && passed) || (status === "fail" && !passed);
    return matchesText && matchesStatus;
  });
  if (sort === "name") visibleStudents.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "marks") visibleStudents.sort((a,b) => Number(b.marks) - Number(a.marks));
  if (sort === "newest") visibleStudents.sort((a,b) => b.id - a.id);

  tableBody.innerHTML = "";
  visibleStudents.forEach(student => {
    const row = document.createElement("tr");
    const resultClass = Number(student.marks) >= 50 ? "pass" : "fail";
    const resultText = Number(student.marks) >= 50 ? "Passed" : "Needs improvement";
    row.innerHTML = `
      <td><div class="student-cell"><span class="student-avatar">${getInitials(student.name)}</span>${escapeHTML(student.name)}</div></td>
      <td>${escapeHTML(student.email)}</td>
      <td>${escapeHTML(student.course)}</td>
      <td><strong>${Number(student.marks)}%</strong></td>
      <td><span class="status ${resultClass}">${resultText}</span></td>
      <td><div class="action-buttons"><button data-action="edit" data-id="${student.id}">Edit</button><button class="delete" data-action="delete" data-id="${student.id}">Delete</button></div></td>`;
    tableBody.appendChild(row);
  });
  $("emptyState").style.display = visibleStudents.length ? "none" : "block";
  $("recordSummary").textContent = `Showing ${visibleStudents.length} of ${students.length} records`;
  updateStats();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function openModal(student = null) {
  $("studentForm").reset();
  $("formError").textContent = "";
  $("studentId").value = student ? student.id : "";
  $("modalTitle").textContent = student ? "Edit student" : "Add new student";
  $("saveButton").textContent = student ? "Update student" : "Save student";
  if (student) {
    $("studentName").value = student.name;
    $("studentEmail").value = student.email;
    $("studentCourse").value = student.course;
    $("studentMarks").value = student.marks;
  }
  modalBackdrop.classList.add("show");
  modalBackdrop.setAttribute("aria-hidden","false");
  $("studentName").focus();
}
function closeModal() {
  modalBackdrop.classList.remove("show");
  modalBackdrop.setAttribute("aria-hidden","true");
}
function handleFormSubmit(event) {
  event.preventDefault();
  const id = $("studentId").value;
  const name = $("studentName").value.trim();
  const email = $("studentEmail").value.trim();
  const course = $("studentCourse").value.trim();
  const marks = Number($("studentMarks").value);
  if (!name || !email || !course || $("studentMarks").value === "") {
    $("formError").textContent = "Please complete all fields.";
    return;
  }
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
    $("formError").textContent = "Marks must be a number between 0 and 100.";
    return;
  }
  const duplicateEmail = students.some(student => student.email.toLowerCase() === email.toLowerCase() && String(student.id) !== id);
  if (duplicateEmail) {
    $("formError").textContent = "A student with this email already exists.";
    return;
  }
  if (id) {
    students = students.map(student => student.id === Number(id) ? {...student,name,email,course,marks} : student);
    showToast("Student record updated.");
  } else {
    students.push({id:Date.now(),name,email,course,marks});
    showToast("Student added successfully.");
  }
  saveStudents();
  renderStudents();
  closeModal();
}
function handleTableAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const student = students.find(item => item.id === id);
  if (!student) return;
  if (button.dataset.action === "edit") openModal(student);
  if (button.dataset.action === "delete") {
    if (confirm(`Delete ${student.name}'s record?`)) {
      students = students.filter(item => item.id !== id);
      saveStudents();
      renderStudents();
      showToast("Student record deleted.");
    }
  }
}
$("studentForm").addEventListener("submit", handleFormSubmit);
$("addStudent").addEventListener("click", () => openModal());
$("addStudentTop").addEventListener("click", () => openModal());
$("closeModal").addEventListener("click", closeModal);
$("cancelModal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal(); });
tableBody.addEventListener("click", handleTableAction);
$("searchInput").addEventListener("input", renderStudents);
$("statusFilter").addEventListener("change", renderStudents);
$("sortSelect").addEventListener("change", renderStudents);
$("menuButton").addEventListener("click", () => $("sidebar").classList.toggle("open"));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
$("todayLabel").textContent = new Intl.DateTimeFormat("en", {weekday:"short",month:"short",day:"numeric"}).format(new Date());
saveStudents();
renderStudents();
