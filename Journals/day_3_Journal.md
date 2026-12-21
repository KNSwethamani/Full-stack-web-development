[← Return to Main Journal](../README.md)

---
# FULL STACK DEVELOPMENT – JOURNAL
 DAY 3 – 21 DECEMBER 2026
# JAVASCRIPT EXPERIMENT LAB – STUDENT RECORD EXPLORER
---

## INTRODUCTION

Today, I continued my Full Stack Development lab by building a browser-based application called **Student Record Explorer**. In this session, I applied core JavaScript programming concepts—including functions, arrays, strings, objects, and browser file handling—to manage student records and deployed the live application using GitHub Pages.

### Concepts & Technologies Covered

1. JavaScript Functions
2. JavaScript Arrays & Array Methods
3. String Manipulation & Search
4. JavaScript Objects
5. JSON & Browser File API Handling
6. GitHub Pages Deployment

---

# 1. AIM & PROJECT STRUCTURE

## Aim

To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects, and file handling through student-record management.

## Requirements

* A modern web browser
* A text editor (Visual Studio Code)
* A GitHub account for online deployment
* *Note: No server, database, Node.js installation, or external library is required.*

## Project Structure

```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

---

# 2. FUNCTIONS & OBJECTS IMPLEMENTATION

## Overview

**JavaScript Objects** store related student information as key-value properties (`id`, `name`, `subject`, `mark`), while **Functions** act as reusable blocks of code to calculate grades, compute averages, identify the highest mark, and render records dynamically.

## Code Implementation

```javascript
// Student Object Structure
const student = {
  id: 1,
  name: "Asha",
  subject: "Computer Science",
  mark: 92
};

// Reusable Grade Calculation Function
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}
```

## Result

Student records were successfully modeled as JavaScript objects, and reusable functions dynamically computed grades, record counts, class averages, and highest marks.

---

# 3. ARRAYS & STRING MANIPULATION

## Overview

**Arrays** store the ordered collection of student objects and manipulate them using `push()`, `forEach()`, `filter()`, `reduce()`, and `map()`. **String methods** such as `trim()`, `toLowerCase()`, and `includes()` standardise user input to enable case-insensitive searching by student name or subject.

## Code Implementation

```javascript
const students = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];
students.push(newStudent);

// Case-Insensitive Search
const searchText = query.trim().toLowerCase();
const found = name.toLowerCase().includes(searchText);
```

## Result

Users can add new records, delete existing records, and filter student entries in real time by typing a name or subject.

## WORKBENCH – SCREENSHOT 01

**Student Record Explorer – Adding, Searching, and Summary Statistics**

The following screenshot demonstrates the Student Record Explorer interface displaying sample records, real-time search filtering, and live summary calculations (record count, average, and highest mark).

![Student Record Explorer UI](../Screenshots/07-js-student-explorer.png)

---

# 4. FILE HANDLING (JSON IMPORT & EXPORT)

## Overview

The browser **File API** reads `.json` files selected by the user, while `JSON.stringify()` and `JSON.parse()` convert between JavaScript arrays and JSON text. A `Blob` object generates a downloadable JSON backup file, and input validation ensures malformed files are rejected safely.

## Code Implementation

```javascript
// Export Records as JSON
const jsonText = JSON.stringify(students, null, 2);
const blob = new Blob([jsonText], { type: "application/json" });

// Import & Parse JSON File
const text = await file.text();
const records = JSON.parse(text);
```

## Result

Student records were successfully exported as a downloadable `.json` file and re-imported into the application with proper validation checks for invalid file formats.

## WORKBENCH – SCREENSHOT 02

**JSON Export and Import Verification**

The following screenshot shows the exported JSON file download and the validation/import functionality in action.

![JSON Import Export](../Screenshots/08-js-json-handling.png)

---

# 5. DEPLOYMENT USING GITHUB PAGES

## Deployment Procedure

1. Created a GitHub repository named `javascript-experiment-lab`.
2. Uploaded all four project files (`index.html`, `style.css`, `script.js`, and `README.md`) to the repository root.
3. Opened repository **Settings** and navigated to **Pages**.
4. Selected **Deploy from a branch**, chose the `main` branch and `/(root)` folder, and clicked **Save**.
5. Accessed the live web application via the generated GitHub Pages URL (`https://github.io`).

## Result

The Student Record Explorer application was successfully published online using GitHub Pages without requiring any backend server.

## WORKBENCH – SCREENSHOT 03

**Live Application Hosted on GitHub Pages**

The following screenshot confirms the successful deployment and live execution of the Student Record Explorer via GitHub Pages.

![GitHub Pages Deployment](../Screenshots/09-github-pages-live.png)

---

# 6. ASSESSMENT RUBRIC

| Component | Marks |
| :--- | :--- |
| **Functions** | 10 |
| **Arrays** | 10 |
| **String manipulation** | 10 |
| **Objects** | 10 |
| **File import/export** | 10 |
| **Total** | **50** |

---

# LEARNING OUTCOMES

Through today's practical session, I gained knowledge and hands-on experience in:

* Designing reusable JavaScript functions for grade evaluation and statistical summaries.
* Storing and manipulating structured data using JavaScript objects and array methods (`push`, `filter`, `reduce`, `map`, `forEach`).
* Implementing case-insensitive search filtering using string methods (`trim`, `toLowerCase`, `includes`).
* Handling client-side file downloads and uploads using `Blob`, `JSON.stringify()`, `JSON.parse()`, and the browser File API.
* Hosting and publishing static web applications live using GitHub Pages.

---

# CONCLUSION

Today's practical experiment demonstrated the practical application of core JavaScript concepts—functions, arrays, strings, objects, and JSON file handling—within an interactive browser-based application. Deploying the project on GitHub Pages reinforced how complete frontend applications can be hosted and shared online without a backend server.

---

---

## JOURNAL NAVIGATION

[← Previous: Week 2 Journal](Day_2_Journal.md)

[Next: Week 4 Journal →](Day_4_Journal.md)

