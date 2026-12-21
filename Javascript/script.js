// Sample Student Records
const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Chemistry", mark: 65 }
];

let students = [...sampleStudents];

// Function to Calculate Grade
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs Practice";
}

// Function to Calculate Average
function calculateAverage() {
    if (students.length === 0) return 0;

    const total = students.reduce((sum, student) => sum + student.mark, 0);

    return (total / students.length).toFixed(2);
}

// Function to Find Highest Mark
function findHighestMark() {
    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}

// Function to Update Summary
function updateSummary() {
    document.getElementById("totalStudents").textContent = students.length;
    document.getElementById("averageMark").textContent = calculateAverage();
    document.getElementById("highestMark").textContent = findHighestMark();
}

// Function to Display Student Records
function displayStudents(records = students) {
    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    if (records.length === 0) {
        studentList.textContent = "No student records found.";
        return;
    }

    records.forEach(student => {
        const card = document.createElement("div");
        card.className = "student-card";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = student.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + student.subject;

        const mark = document.createElement("p");
        mark.textContent = "Mark: " + student.mark;

        const grade = document.createElement("p");
        grade.textContent = "Grade: " + getGrade(student.mark);

        details.append(name, subject, mark, grade);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        card.append(details, deleteButton);
        studentList.appendChild(card);
    });
}

// Function to Refresh Application
function refreshView() {
    updateSummary();
    displayStudents();
}

// Function to Add Student
document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const mark = Number(document.getElementById("mark").value);

    if (!name || !subject || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        showMessage("Please enter valid student details.");
        return;
    }

    const newStudent = {
        id: Date.now(),
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    this.reset();

    showMessage("Student added successfully!");

    refreshView();
});

// Function to Delete Student
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);

    showMessage("Student deleted successfully!");

    refreshView();
}

// Function to Search Students
document.getElementById("searchInput").addEventListener("input", function() {
    const searchText = this.value.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.subject.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// Function to Display Messages
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Function to Export JSON File
document.getElementById("exportBtn").addEventListener("click", function() {
    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");
});

// Function to Validate Imported Data
function validateStudents(records) {
    return Array.isArray(records) &&
        records.every(student =>
            student !== null &&
            typeof student === "object" &&
            !Array.isArray(student) &&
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
        ) &&
        new Set(records.map(student => student.id)).size === records.length;
}

// Function to Import JSON File
document.getElementById("importFile").addEventListener("change", async function(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const text = await file.text();
        const records = JSON.parse(text);

        if (!validateStudents(records)) {
            throw new Error("Invalid student data.");
        }

        students = records.map(student => ({
            ...student,
            name: student.name.trim(),
            subject: student.subject.trim()
        }));

        showMessage("Student records imported successfully!");

        refreshView();

    } catch (error) {
        showMessage("Invalid JSON file. Please select a valid file.");
    }

    this.value = "";
});

// Function to Reset Sample Data
document.getElementById("resetBtn").addEventListener("click", function() {
    students = [...sampleStudents];

    showMessage("Sample data restored successfully!");

    refreshView();
});

// Initial Application Display
refreshView();
