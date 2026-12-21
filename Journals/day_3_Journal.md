# WEEK 03 – JAVASCRIPT EXPERIMENT LAB (STUDENT RECORD EXPLORER)

<p align="center">
  <img src="https://shields.io"/>
  <img src="https://shields.io"/>
  <img src="https://shields.io"/>
</p>

---

# 1. AIM

To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects and file handling through student-record management.

---

# 2. OBJECTIVES

* Create reusable functions for calculations and display.
* Store and manipulate records using arrays.
* Process and search text using string methods.
* Represent student records as JavaScript objects.
* Import and export data using JSON and browser file APIs.
* Publish the application using GitHub Pages.

---

# 3. REQUIREMENTS & PROJECT STRUCTURE

## 3.1 Requirements
* A modern web browser
* A text editor (Visual Studio Code)
* A GitHub account for online deployment
* *Note: No server, database, Node.js installation or external library is required.*

## 3.2 Project Structure

```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

---

# 4. CONCEPTS & IMPLEMENTATION

## 4.1 Functions
A function is a reusable block of code that performs a particular task such as calculating grades, finding averages, identifying the highest mark, and rendering records.

```javascript
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}
```

## 4.2 Arrays
An array stores an ordered collection of student objects and manipulates them using `push()`, `forEach()`, `filter()`, `reduce()`, and `map()`.

```javascript
const students = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];
students.push(newStudent);
```

## 4.3 Strings
String methods are used to process and search text—`trim()` removes surrounding whitespace, `toLowerCase()` standardises case, and `includes()` checks for matching text.

```javascript
const searchText = query.trim().toLowerCase();
const found = name.toLowerCase().includes(searchText);
```

## 4.4 Objects
An object stores related student information as key-value properties.

```javascript
const student = {
  id: 1,
  name: "Asha",
  subject: "Computer Science",
  mark: 92
};
console.log(student.name);
```

## 4.5 File Handling
The browser File API reads user-selected files, JSON methods convert between text and JavaScript data, and `Blob` generates downloadable JSON files.

```javascript
const jsonText = JSON.stringify(students, null, 2);
const text = await file.text();
const records = JSON.parse(text);
const blob = new Blob([jsonText], { type: "application/json" });
```

---

# 5. PROCEDURE & DEPLOYMENT

## 5.1 Execution & Testing Steps
1. Open `index.html` in a modern browser.
2. Observe the sample student records.
3. Add a student name, subject and mark.
4. Search by student name or subject.
5. Observe record count, average and highest mark.
6. Delete a record and observe the updated results.
7. Download the records as JSON.
8. Import the saved JSON file.
9. Test an invalid file and observe the validation message.
10. Reset the sample data.

## 5.2 Publishing via GitHub Pages
1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all four project files (`index.html`, `style.css`, `script.js`, `README.md`) to the repository root.
3. Open **Settings**, then navigate to **Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)` folder, then click **Save**.

---

# 6. ASSESSMENT & OUTPUT

| Component | Marks |
| :--- | :--- |
| **Functions** | 10 |
| **Arrays** | 10 |
| **String manipulation** | 10 |
| **Objects** | 10 |
| **File import/export** | 10 |
| **Total** | **50** |

## Expected Result
A working web application displays student records and supports adding, searching, deleting, summary calculations, JSON export and JSON import.

---

# 7. CONCLUSION

This experiment demonstrates the practical use of JavaScript functions, arrays, strings and objects in a browser-based application, together with JSON file import and export. GitHub Pages makes the project accessible online without a backend server.

