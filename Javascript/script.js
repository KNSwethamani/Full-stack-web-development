let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Chemistry", mark: 65 }
];

const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const subject = document.getElementById("subject");
const mark = document.getElementById("mark");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "F";
}

function calculateAverage() {
    if (students.length === 0) return 0;

    const total = students.reduce((sum, student) => sum + student.mark, 0);
    return (total / students.length).toFixed(2);
}

function findHighestMark() {
    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}

function updateSummary() {
    document.getElementById("totalStudents").textContent = students.length;
    document.getElementById("averageMark").textContent = calculateAverage();
    document.getElementById("highestMark").textContent = findHighestMark();
}

function displayStudents(records) {
    studentList.replaceChildren();

    if (records.length === 0) {
        studentList.textContent = "No student records found.";
        return;
    }

    const table = document.createElement("table");
    table.className = "student-table";

    const header = document.createElement("tr");

    ["ID", "Name", "Subject", "Mark", "Grade", "Action"].forEach(title => {
        const th = document.createElement("th");
        th.textContent = title;
        header.appendChild(th);
    });

    const thead = document.createElement("thead");
    thead.appendChild(header);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    records.forEach(student => {
        const row = document.createElement("tr");

        [student.id, student.name, student.subject, student.mark].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const gradeCell = document.createElement("td");
        const gradeBadge = document.createElement("span");
        gradeBadge.className = "grade-badge";
        gradeBadge.textContent = getGrade(student.mark);
        gradeCell.appendChild(gradeBadge);
        row.appendChild(gradeCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(student.id));
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    studentList.appendChild(table);
}

function refreshView() {
    updateSummary();
    displayStudents(students);
}

function showMessage(text) {
    message.textContent = text;
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const studentSubject = subject.value.trim();
    const studentMark = Number(mark.value);

    if (!name || !studentSubject || mark.value.trim() === "" ||
        !Number.isFinite(studentMark) || studentMark < 0 || studentMark > 100) {
        showMessage("Please enter valid student details and a mark from 0 to 100.");
        return;
    }

    const newStudent = {
        id: Date.now(),
        name: name,
        subject: studentSubject,
        mark: studentMark
    };

    students.push(newStudent);
    studentForm.reset();
    searchInput.value = "";
    refreshView();
    showMessage("Student added successfully!");
});

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    refreshView();
    showMessage("Student record deleted successfully!");
}

searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.subject.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

document.getElementById("exportBtn").addEventListener("click", function() {
    const jsonData = JSON.stringify(students, null, 4);
    const file = new Blob([jsonData], { type: "application/json" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "student-records.json";
    link.click();

    URL.revokeObjectURL(link.href);
    showMessage("Student records exported successfully!");
});

document.getElementById("importButton").addEventListener("click", function() {
    document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", async function(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const fileText = await file.text();
        const importedData = JSON.parse(fileText);

        if (!Array.isArray(importedData)) {
            throw new Error("Invalid data format");
        }

        const validRecords = importedData.every(student =>
            student &&
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim() !== "" &&
            typeof student.subject === "string" &&
            student.subject.trim() !== "" &&
            typeof student.mark === "number" &&
            Number.isFinite(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100
        );

        const uniqueIds = new Set(importedData.map(student => student.id));

        if (!validRecords || uniqueIds.size !== importedData.length) {
            throw new Error("Invalid student records");
        }

        students = importedData;
        searchInput.value = "";
        refreshView();
        showMessage("Student records imported successfully!");
    } catch (error) {
        showMessage("Invalid JSON file. Please select a valid student records file.");
    }

    event.target.value = "";
});

document.getElementById("resetBtn").addEventListener("click", function() {
    students = [
        { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
        { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
        { id: 3, name: "Priya", subject: "Physics", mark: 76 },
        { id: 4, name: "Arun", subject: "Chemistry", mark: 65 }
    ];

    searchInput.value = "";
    refreshView();
    showMessage("Sample student records restored!");
});

refreshView();

