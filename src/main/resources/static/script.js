
const API = "/api/v1/employees";

// Prevent duplicate submissions
let isAddingEmployee = false;
let isUpdatingEmployee = false;

/* =====================================
   DATE FUNCTIONS
===================================== */

function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
    if (!dateString) return "";

    const parts = dateString.split("-");

    if (parts.length !== 3) return dateString;

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/* =====================================
   VALIDATION FUNCTIONS
===================================== */

function isValidName(name) {
    return /^[\p{L}]+(?:\s+[\p{L}]+)*$/u.test(name.trim());
}

// Salary: positive whole number, maximum 8 digits
function isValidSalary(salary) {
    return /^\d{1,8}$/.test(String(salary)) &&
        Number(salary) > 0 &&
        Number.isSafeInteger(Number(salary));
}

function isValidDate(date) {
    return date !== "" && date <= getToday();
}

function isValidPositiveInteger(value) {
    return /^\d+$/.test(String(value)) &&
        Number(value) > 0 &&
        Number.isSafeInteger(Number(value));
}

function isValidNonNegativeInteger(value) {
    return /^\d+$/.test(String(value)) &&
        Number.isSafeInteger(Number(value));
}

/* =====================================
   INPUT RESTRICTIONS
===================================== */

function restrictNameInput(input) {
    if (!input) return;

    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^\p{L}\s]/gu, "");
    });
}

// Restrict numbers and optionally set maximum digits
function restrictIntegerInput(input, maxDigits = null) {
    if (!input) return;

    input.addEventListener("input", function () {
        let value = this.value.replace(/\D/g, "");

        if (maxDigits !== null) {
            value = value.slice(0, maxDigits);
        }

        this.value = value;
    });
}

/* =====================================
   MESSAGE FUNCTIONS
===================================== */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function showMessage(elementId, message, type = "danger") {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.innerHTML = `
        <div class="alert alert-${type}">
            ${escapeHTML(message)}
        </div>
    `;
}

function clearMessage(elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.innerHTML = "";
    }
}

async function getErrorMessage(response) {
    try {
        const data = await response.json();

        return data.message ||
            data.error ||
            data.detail ||
            "Something went wrong.";

    } catch {
        return `Request failed. HTTP status: ${response.status}`;
    }
}

/* =====================================
   SECTION NAVIGATION
===================================== */

function showSection(id) {
    document.querySelectorAll("main > .section").forEach(section => {
        section.classList.add("hidden");
    });

    const selectedSection = document.getElementById(id);

    if (!selectedSection) return;

    selectedSection.classList.remove("hidden");

    document.querySelectorAll(".navbar .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        `.navbar .nav-link[onclick="showSection('${id}')"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    if (id === "dashboard" || id === "view") {
        loadEmployees();
    }

    if (id === "add") {
        document.getElementById("doj").max = getToday();
    }

    if (id === "editEmployee") {
        document.getElementById("editDoj").max = getToday();
    }

    if (id === "reports") {
        resetReports();
    }

    const navbar = document.getElementById("navigationMenu");

    if (navbar && navbar.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbar).hide();
    }
}

/* =====================================
   RESET REPORTS
===================================== */

function resetReports() {
    document.getElementById("prefix").value = "";
    document.getElementById("years").value = "";
    document.getElementById("minSalary").value = "";

    document.getElementById("prefixResult").innerHTML = "";
    document.getElementById("experienceResult").innerHTML = "";
    document.getElementById("salaryResult").innerHTML = "";

    openReportTab(
        "prefixReportTab",
        document.querySelector(".report-tab")
    );
}

/* =====================================
   REPORT TAB NAVIGATION
===================================== */

function openReportTab(tabId, button) {
    document.querySelectorAll(".report-panel").forEach(panel => {
        panel.classList.add("hidden");
    });

    document.querySelectorAll(".report-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selectedPanel = document.getElementById(tabId);

    if (selectedPanel) {
        selectedPanel.classList.remove("hidden");
    }

    if (button) {
        button.classList.add("active");
    }
}

/* =====================================
   EMPLOYEE TABLE
===================================== */

function createEmployeeRow(employee) {
    const id = Number(employee.empNo);

    return `
        <tr>
            <td>${escapeHTML(employee.empNo)}</td>
            <td>${escapeHTML(employee.empName)}</td>
            <td>${escapeHTML(formatDate(employee.doj))}</td>
            <td>${escapeHTML(employee.gender)}</td>
            <td>₹${Number(employee.bsalary).toLocaleString("en-IN")}</td>
            <td>
                <button type="button"
                        class="btn btn-warning btn-sm"
                        onclick="updateEmployee(${id})">
                    Edit
                </button>

                <button type="button"
                        class="btn btn-danger btn-sm"
                        onclick="deleteEmployee(${id})">
                    Delete
                </button>
            </td>
        </tr>
    `;
}

function displayEmployees(employees, tableId = "employeeTable") {
    const table = document.getElementById(tableId);

    if (!table) return;

    if (!Array.isArray(employees) || employees.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No employees found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = employees.map(createEmployeeRow).join("");
}

/* =====================================
   LOAD ALL EMPLOYEES
===================================== */

async function loadEmployees() {
    const table = document.getElementById("employeeTable");

    if (table) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    Loading employees...
                </td>
            </tr>
        `;
    }

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employees = await response.json();

        document.getElementById("totalEmployees").textContent =
            employees.length;

        displayEmployees(employees);

    } catch (error) {
        if (table) {
            table.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-danger">
                        ${escapeHTML(error.message)}
                    </td>
                </tr>
            `;
        }

        console.error("Load employees error:", error);
    }
}

/* =====================================
   ADD EMPLOYEE
===================================== */

async function addEmployee(event) {
    event.preventDefault();

    // Prevent duplicate submission
    if (isAddingEmployee) return;

    const nameInput = document.getElementById("empName");
    const dateInput = document.getElementById("doj");
    const salaryInput = document.getElementById("bsalary");

    const empName = nameInput.value.trim();
    const doj = dateInput.value;
    const salary = salaryInput.value.trim();

    // Read selected gender radio button
    const gender = document.querySelector(
        'input[name="gender"]:checked'
    )?.value;

    clearMessage("formMessage");

    if (!isValidName(empName)) {
        showMessage(
            "formMessage",
            "Enter a valid employee name. Only letters and spaces are allowed!"
        );
        return;
    }

    if (!isValidDate(doj)) {
        showMessage(
            "formMessage",
            "Enter a valid date of joining. Future dates are not allowed!"
        );
        return;
    }

    if (!gender) {
        showMessage("formMessage", "Please select gender!");
        return;
    }

    if (!isValidSalary(salary)) {
        showMessage(
            "formMessage",
            "Enter a positive whole number for salary (maximum 8 digits)!"
        );
        return;
    }

    const employee = {
        empName: empName,
        doj: doj,
        gender: gender,
        bsalary: Number(salary)
    };

    isAddingEmployee = true;

    const submitButton = document.querySelector(
        '#employeeForm button[type="submit"]'
    );

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Adding...";
    }

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const savedEmployee = await response.json();

        document.getElementById("employeeForm").reset();

        showMessage(
            "formMessage",
            "Employee added successfully! Employee ID: " +
            savedEmployee.empNo,
            "success"
        );

        await loadEmployees();

    } catch (error) {
        console.error("Add Employee Error:", error);

        showMessage(
            "formMessage",
            error.message || "Unable to add employee!"
        );

    } finally {
        isAddingEmployee = false;

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Add Employee";
        }
    }
}

/* =====================================
   SEARCH EMPLOYEE
===================================== */

async function searchEmployee() {
    const id = document.getElementById("searchId").value.trim();
    const result = document.getElementById("searchResult");

    result.innerHTML = "";

    if (!isValidPositiveInteger(id)) {
        showMessage(
            "searchResult",
            "Enter a valid positive employee number."
        );
        return;
    }

    try {
        const response = await fetch(
            `${API}/${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employee = await response.json();

        result.innerHTML = `
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    <thead>
                        <tr>
                            <th>Employee No</th>
                            <th>Employee Name</th>
                            <th>Date of Joining</th>
                            <th>Gender</th>
                            <th>Basic Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${createEmployeeRow(employee)}
                    </tbody>
                </table>
            </div>
        `;

    } catch (error) {
        showMessage("searchResult", error.message);
    }
}

/* =====================================
   EDIT EMPLOYEE
===================================== */

async function updateEmployee(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employee = await response.json();

        document.getElementById("editEmpNo").value = employee.empNo;
        document.getElementById("editEmpName").value = employee.empName;
        document.getElementById("editDoj").value = employee.doj;
        document.getElementById("editBsalary").value = employee.bsalary;

        // Select existing gender
        document.querySelectorAll(
            'input[name="editGender"]'
        ).forEach(radio => {
            radio.checked = radio.value === employee.gender;
        });

        document.getElementById("editDoj").max = getToday();

        // Apply 8-digit restriction to edit salary
        document.getElementById("editBsalary").value =
            String(employee.bsalary).slice(0, 8);

        clearMessage("editMessage");

        showSection("editEmployee");

    } catch (error) {
        console.error("Open Edit Employee Error:", error);

        alert("Unable to open employee for editing: " + error.message);
    }
}

/* =====================================
   SAVE UPDATED EMPLOYEE
===================================== */

async function saveUpdatedEmployee(event) {
    event.preventDefault();

    // Prevent duplicate update requests
    if (isUpdatingEmployee) return;

    const id = document.getElementById("editEmpNo").value;
    const empName = document.getElementById("editEmpName").value.trim();
    const doj = document.getElementById("editDoj").value;

    // Read selected edit gender radio button
    const gender = document.querySelector(
        'input[name="editGender"]:checked'
    )?.value;

    const bsalary = document.getElementById("editBsalary").value.trim();

    clearMessage("editMessage");

    if (!isValidName(empName)) {
        showMessage(
            "editMessage",
            "Please enter a valid employee name. Only letters and spaces are allowed."
        );
        return;
    }

    if (!isValidDate(doj)) {
        showMessage(
            "editMessage",
            "Please enter a valid date of joining."
        );
        return;
    }

    if (!gender) {
        showMessage("editMessage", "Please select gender.");
        return;
    }

    if (!isValidSalary(bsalary)) {
        showMessage(
            "editMessage",
            "Please enter a positive whole number for basic salary (maximum 8 digits)."
        );
        return;
    }

    const confirmation =
        "Are you sure you want to update this employee's details?\n\n" +
        "Employee Number: " + id + "\n" +
        "Updated Employee Name: " + empName + "\n" +
        "Updated Date of Joining: " + formatDate(doj) + "\n" +
        "Updated Gender: " + gender + "\n" +
        "Updated Basic Salary: " + bsalary;

    if (!confirm(confirmation)) {
        return;
    }

    isUpdatingEmployee = true;

    const submitButton = document.querySelector(
        '#editEmployeeForm button[type="submit"]'
    );

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Updating...";
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                empName: empName,
                doj: doj,
                gender: gender,
                bsalary: Number(bsalary)
            })
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        alert("Employee details updated successfully!");

        document.getElementById("editEmployeeForm").reset();

        clearMessage("editMessage");

        // This also reloads employees through showSection()
        showSection("view");

    } catch (error) {
        console.error("Update Employee Error:", error);

        showMessage("editMessage", error.message);

    } finally {
        isUpdatingEmployee = false;

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Update Employee";
        }
    }
}

/* =====================================
   CANCEL EDIT
===================================== */

function cancelEdit() {
    clearMessage("editMessage");

    document.getElementById("editEmployeeForm").reset();

    showSection("view");
}

/* =====================================
   DELETE EMPLOYEE
===================================== */

async function deleteEmployee(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employee = await response.json();

        const message =
            "Are you sure you want to DELETE this employee?\n\n" +
            "Employee Number: " + employee.empNo + "\n" +
            "Employee Name: " + employee.empName + "\n" +
            "Date of Joining: " + formatDate(employee.doj) + "\n" +
            "Gender: " + employee.gender + "\n" +
            "Basic Salary: " + employee.bsalary + "\n\n" +
            "This action cannot be undone.";

        if (!confirm(message)) return;

        const deleteResponse = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!deleteResponse.ok) {
            throw new Error(await getErrorMessage(deleteResponse));
        }

        alert("Employee deleted successfully!");

        await loadEmployees();

    } catch (error) {
        console.error("Delete Employee Error:", error);

        alert("Error: " + error.message);
    }
}

/* =====================================
   COMMON REPORT TABLE
===================================== */

function showReport(employees, resultId) {
    const result = document.getElementById(resultId);

    if (!result) return;

    if (!Array.isArray(employees) || employees.length === 0) {
        result.innerHTML = `
            <div class="alert alert-warning">
                No employees found.
            </div>
        `;
        return;
    }

    result.innerHTML = `
        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead>
                    <tr>
                        <th>Employee No</th>
                        <th>Employee Name</th>
                        <th>Date of Joining</th>
                        <th>Gender</th>
                        <th>Basic Salary</th>
                    </tr>
                </thead>
                <tbody>
                    ${employees.map(employee => `
                        <tr>
                            <td>${escapeHTML(employee.empNo)}</td>
                            <td>${escapeHTML(employee.empName)}</td>
                            <td>${escapeHTML(formatDate(employee.doj))}</td>
                            <td>${escapeHTML(employee.gender)}</td>
                            <td>₹${Number(employee.bsalary).toLocaleString("en-IN")}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

/* =====================================
   NAME PREFIX REPORT
===================================== */

async function prefixReport() {
    const prefix = document.getElementById("prefix").value.trim();

    if (!prefix || !/^[\p{L}]+$/u.test(prefix)) {
        showMessage(
            "prefixResult",
            "Enter a valid alphabetic name prefix."
        );
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/prefix?letter=${encodeURIComponent(prefix)}`
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employees = await response.json();

        showReport(employees, "prefixResult");

    } catch (error) {
        showMessage("prefixResult", error.message);
    }
}

/* =====================================
   EXPERIENCE REPORT
===================================== */

async function experienceReport() {
    const years = document.getElementById("years").value.trim();

    if (
        years === "" ||
        !isValidNonNegativeInteger(years) ||
        Number(years) === 0
    ) {
        showMessage("experienceResult", "Enter a valid year!");
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/experience?years=${encodeURIComponent(years)}`
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employees = await response.json();

        showReport(employees, "experienceResult");

    } catch (error) {
        showMessage("experienceResult", error.message);
    }
}

/* =====================================
   SALARY REPORT
===================================== */

async function salaryReport() {
    const minSalary = document.getElementById("minSalary").value.trim();

    if (!isValidSalary(minSalary)) {
        showMessage("salaryResult", "Enter a valid salary!");
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/salary?minSalary=${encodeURIComponent(minSalary)}`
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const employees = await response.json();

        showReport(employees, "salaryResult");

    } catch (error) {
        showMessage("salaryResult", error.message);
    }
}

/* =====================================
   PAGE INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Do not add form submit listeners here.
    // HTML already uses inline onsubmit handlers.

    // Name restrictions
    restrictNameInput(document.getElementById("empName"));
    restrictNameInput(document.getElementById("editEmpName"));
    restrictNameInput(document.getElementById("prefix"));

    // Salary restrictions: maximum 8 digits
    restrictIntegerInput(document.getElementById("bsalary"), 8);
    restrictIntegerInput(document.getElementById("editBsalary"), 8);

    // Other number restrictions
    restrictIntegerInput(document.getElementById("searchId"));
    restrictIntegerInput(document.getElementById("years"));
    restrictIntegerInput(document.getElementById("minSalary"));

    // Joining date restrictions
    document.getElementById("doj").max = getToday();
    document.getElementById("editDoj").max = getToday();

    // Open Dashboard initially
    showSection("dashboard");

    // Open first report tab
    openReportTab(
        "prefixReportTab",
        document.querySelector(".report-tab")
    );
});
