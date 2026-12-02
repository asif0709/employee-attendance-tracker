
const API = {
    employees: "/api/employees",
    attendance: "/api/attendance"
};

let employees = [];
let attendanceRecords = [];

const $ = id => document.getElementById(id);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Request failed: ${response.status}`);
    }

    if (response.status === 204) return null;

    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

function showMessage(message, success = true) {
    const element = $("message");
    element.textContent = message;
    element.className = success ? "message-success" : "message-error";

    setTimeout(() => {
        element.textContent = "";
        element.className = "";
    }, 5000);
}

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    $(pageId).classList.remove("hidden");

    if (pageId === "dashboard") loadDashboard();
    if (pageId === "employees") loadEmployees();
    if (pageId === "attendance") loadEmployees();
    if (pageId === "reports") loadAttendance();
}

// EMPLOYEES


async function loadEmployees() {
    try {
        const data = await apiRequest(API.employees);

        if (!Array.isArray(data)) {
            throw new Error("Employee API did not return an array.");
        }

        employees = data;

        console.log("Employees loaded:", employees);

        // Render only when the corresponding HTML element exists
        if ($("employeeTable")) {
            renderEmployees();
        }

        if ($("attendanceEmployee")) {
            renderEmployeeOptions();
        }

        if ($("dashboardEmployees")) {
            renderDashboardEmployees();
        }

        await updateDashboardCounts();

    } catch (error) {
        console.error("Employee loading error:", error);
        showMessage("Unable to load employees: " + error.message, false);
    }
}

function renderEmployees() {
    const search = ($("employeeSearch")?.value || "").toLowerCase();

    const filtered = employees.filter(employee =>
        `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.department}`
            .toLowerCase().includes(search)
    );

    $("employeeTable").innerHTML = filtered.map(employee => `
        <tr>
            <td>${escapeHTML(employee.employeeId)}</td>
            <td>${escapeHTML(employee.firstName)} ${escapeHTML(employee.lastName)}</td>
            <td>${escapeHTML(employee.email)}</td>
            <td>${escapeHTML(employee.department)}</td>
            <td>${escapeHTML(employee.designation)}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editEmployee(${Number(employee.employeeId)})">
                    Edit
                </button>
                <button class="action-btn delete-btn"
                    onclick="deleteEmployee(${Number(employee.employeeId)})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


function renderDashboardEmployees() {
    const table = $("dashboardEmployees");

    if (!table) {
        console.error("HTML element dashboardEmployees was not found.");
        return;
    }

    table.innerHTML = employees.slice(0, 5).map(employee => `
        <tr>
            <td>${escapeHTML(employee.employeeId)}</td>
            <td>${escapeHTML(employee.firstName)} ${escapeHTML(employee.lastName)}</td>
            <td>${escapeHTML(employee.email)}</td>
            <td>${escapeHTML(employee.department)}</td>
            <td>${escapeHTML(employee.designation)}</td>
        </tr>
    `).join("");
}


function renderEmployeeOptions() {
    $("attendanceEmployee").innerHTML =
        '<option value="">Select employee</option>' +
        employees.map(employee => `
            <option value="${Number(employee.employeeId)}">
                ${escapeHTML(employee.firstName)} ${escapeHTML(employee.lastName)}
                (ID: ${Number(employee.employeeId)})
            </option>
        `).join("");
}

$("employeeForm").addEventListener("submit", async event => {
    event.preventDefault();

    const id = $("employeeId").value;

    const employee = {
        firstName: $("firstName").value.trim(),
        lastName: $("lastName").value.trim(),
        email: $("email").value.trim(),
        phone: $("phone").value.trim(),
        department: $("department").value.trim(),
        designation: $("designation").value.trim(),
        joiningDate: $("joiningDate").value
    };

    try {
        if (id) {
            await apiRequest(`${API.employees}/${id}`, {
                method: "PUT",
                body: JSON.stringify(employee)
            });
            showMessage("Employee updated successfully!");
        } else {
            await apiRequest(API.employees, {
                method: "POST",
                body: JSON.stringify(employee)
            });
            showMessage("Employee added successfully!");
        }

        resetEmployeeForm();
        await loadEmployees();
    } catch (error) {
        showMessage("Employee save failed: " + error.message, false);
    }
});

function editEmployee(id) {
    const employee = employees.find(item => item.employeeId === id);
    if (!employee) return;

    $("employeeId").value = employee.employeeId;
    $("firstName").value = employee.firstName || "";
    $("lastName").value = employee.lastName || "";
    $("email").value = employee.email || "";
    $("phone").value = employee.phone || "";
    $("department").value = employee.department || "";
    $("designation").value = employee.designation || "";
    $("joiningDate").value = employee.joiningDate || "";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetEmployeeForm() {
    $("employeeForm").reset();
    $("employeeId").value = "";
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete employee ID " + id + "?")) {
        return;
    }

    try {
        await apiRequest(`${API.employees}/${id}`, {
            method: "DELETE"
        });

        showMessage("Employee deleted successfully!");
        await loadEmployees();
    } catch (error) {
        showMessage(
            "Cannot delete employee. Check whether attendance records exist. " + error.message,
            false
        );
    }
}

// ATTENDANCE

$("attendanceForm").addEventListener("submit", async event => {
    event.preventDefault();

    const status = $("attendanceStatus").value;
    const checkIn = $("checkIn").value;
    const checkOut = $("checkOut").value;

    if (status === "Present" && (!checkIn || !checkOut)) {
        showMessage("Enter both check-in and check-out times.", false);
        return;
    }

    const record = {
        employeeId: Number($("attendanceEmployee").value),
        attendanceDate: $("attendanceDate").value,
        status: status,
        checkIn: status === "Present" ? checkIn : null,
        checkOut: status === "Present" ? checkOut : null
    };

    try {
        await apiRequest(API.attendance, {
            method: "POST",
            body: JSON.stringify(record)
        });

        showMessage("Attendance marked successfully!");
        $("attendanceForm").reset();
        await loadAttendance();
        await updateDashboardCounts();
    } catch (error) {
        showMessage("Attendance failed: " + error.message, false);
    }
});


async function loadAttendance() {
    try {
        if (employees.length === 0) {
            employees = await apiRequest(API.employees);
        }

        attendanceRecords = await apiRequest(API.attendance);

        const employeeMap = new Map(
            employees.map(employee => [
                String(employee.employeeId),
                `${employee.firstName} ${employee.lastName}`
            ])
        );

        $("attendanceTable").innerHTML = attendanceRecords.map(record => {
            const employeeName =
                employeeMap.get(String(record.employeeId)) || "Unknown Employee";

            return `
                <tr>
                    <td>${escapeHTML(employeeName)}</td>
                    <td>${escapeHTML(record.attendanceDate)}</td>
                    <td>${escapeHTML(record.checkIn || "-")}</td>
                    <td>${escapeHTML(record.checkOut || "-")}</td>
                    <td>${escapeHTML(record.status)}</td>
                </tr>
            `;
        }).join("");

        updateDashboardCounts();

    } catch (error) {
        showMessage(
            "Unable to load attendance: " + error.message,
            false
        );
    }
}


// DASHBOARD

async function updateDashboardCounts() {
    try {
        if (attendanceRecords.length === 0) {
            attendanceRecords = await apiRequest(API.attendance);
        }

        const today = new Date().toLocaleDateString("en-CA");

        const todaysRecords = attendanceRecords.filter(record =>
            record.attendanceDate === today
        );

        $("totalEmployees").textContent = employees.length;
        $("presentCount").textContent =
            todaysRecords.filter(record => record.status === "Present").length;
        $("absentCount").textContent =
            todaysRecords.filter(record => record.status === "Absent").length;
        $("leaveCount").textContent =
            todaysRecords.filter(record => record.status === "Leave").length;
    } catch (error) {
        console.error("Dashboard count error:", error);
    }
}

async function loadDashboard() {
    await loadEmployees();
    await loadAttendance();
}

// INITIAL LOAD


document.addEventListener("DOMContentLoaded", async () => {
    console.log("AttendEase application starting...");

    const requiredIds = [
        "dashboardEmployees",
        "totalEmployees",
        "presentCount",
        "absentCount",
        "leaveCount",
        "employeeTable",
        "attendanceTable"
    ];

    requiredIds.forEach(id => {
        console.log(
            id,
            document.getElementById(id) ? "FOUND" : "MISSING"
        );
    });

    const dateInput = $("attendanceDate");

    if (dateInput) {
        dateInput.value = new Date().toLocaleDateString("en-CA");
    }

    await loadDashboard();

    console.log("Dashboard loading completed.");
    console.log("Employee records:", employees);
});
