[← Return to Main Journal](../README.md)

---

# FULL STACK DEVELOPMENT – JOURNAL

**DAY 3 – 21 DECEMBER 2026**

# JAVASCRIPT EXPERIMENT LAB – STUDENT RECORD EXPLORER

---

## INTRODUCTION

Today, I continued my Full Stack Development lab by developing an interactive, browser-based application called **Student Record Explorer**. This project demonstrates the practical implementation of JavaScript concepts through a student record management system.

The application allows users to add, view, search, filter, and delete student records. It also provides summary statistics, grade calculations, data visualisation, and JSON file import/export functionality.

In addition to application development, I published the project online using GitHub Pages, making it accessible through a live web link.

### Concepts & Technologies Covered

1. JavaScript Functions
2. JavaScript Arrays & Array Methods
3. String Manipulation & Search
4. JavaScript Objects
5. JSON & Browser File API Handling
6. DOM Manipulation & Event Handling
7. HTML5 & CSS3
8. GitHub Pages Deployment

---

# 1. AIM & PROJECT STRUCTURE

## Aim

To design and develop a browser-based Student Record Explorer application using JavaScript functions, arrays, strings, objects, and file handling concepts.

## Requirements

- A modern web browser
- Visual Studio Code (Code Editor)
- HTML5 and CSS3
- JavaScript
- A GitHub account for online deployment

**Note:** This is a client-side application. No backend server, database, or external JavaScript library is required.

## Project Structure

```text
javascript-experiment-lab/
|
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

### Technologies Used

| Technology | Purpose |
| :--- | :--- |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| JSON | Data storage and exchange |
| GitHub | Version control and repository management |
| GitHub Pages | Live application hosting |

---

# 2. FUNCTIONS & OBJECTS IMPLEMENTATION

## Overview

**JavaScript Objects** are used to store individual student information in key-value pairs, including student ID, name, subject, and mark.

**JavaScript Functions** are reusable blocks of code used to perform specific operations, such as calculating grades, finding the average mark, identifying the highest mark, and updating dashboard information.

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

Student information was successfully stored using JavaScript objects. Reusable functions were implemented to calculate grades, total records, average marks, and the highest mark.

---

# 3. ARRAYS & STRING MANIPULATION

## Overview

**Arrays** are used to store multiple student objects in a single collection. JavaScript array methods such as `push()`, `forEach()`, `filter()`, `reduce()`, and `map()` help manage and process student records.

**String Manipulation** is implemented using methods such as `trim()`, `toLowerCase()`, and `includes()` to perform case-insensitive searches.

## Code Implementation

```javascript
// Student Records Array
const students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];

// Adding a New Student
students.push(newStudent);

// Case-Insensitive Search
const searchText = query.trim().toLowerCase();

const found = name.toLowerCase().includes(searchText);
```

## Result

The application successfully supports adding and deleting student records. Users can also search and filter student information instantly using student names and subjects.

## WORKBENCH – SCREENSHOT 01

**Student Record Explorer – Dashboard and Student Management**

The following screenshot demonstrates the application interface, including student records, search functionality, and dashboard statistics such as total students, average marks, and highest marks.

![Student Record Explorer UI](../Screenshots/07-js-student-explorer.png)

---

# 4. FILE HANDLING (JSON IMPORT & EXPORT)

## Overview

JavaScript provides browser-based file handling capabilities through the **File API**.

The application uses `JSON.stringify()` to convert student records into JSON text and `JSON.parse()` to convert JSON text back into JavaScript objects.

A `Blob` object is used to generate downloadable JSON files. The application also validates imported data to prevent invalid records from being added.

## Code Implementation

```javascript
// Export Records as JSON
const jsonText = JSON.stringify(students, null, 2);

const blob = new Blob([jsonText], {
    type: "application/json"
});

// Import & Parse JSON File
const text = await file.text();

const records = JSON.parse(text);
```

## Result

Student records were successfully exported as downloadable JSON files. The application also supports importing previously exported files with validation checks.

## WORKBENCH – SCREENSHOT 02

**JSON Import and Export Verification**

The following screenshot demonstrates the JSON file download and import functionality implemented in the application.

![JSON Import Export](../Screenshots/08-js-json-handling.png)

---

# 5. DASHBOARD DESIGN & USER INTERFACE

## Overview

A modern and user-friendly dashboard was developed to make student record management simple and organised.

The interface includes a sidebar navigation menu, dashboard summary cards, a student records table, search and filter options, an analytics section, and file management controls.

### Main Features

1. **Dashboard Overview** – Displays total students, average marks, highest marks, and subject count.
2. **Student Management** – Allows users to add, view, search, and delete student records.
3. **Search & Filter** – Helps locate student records using names and subjects.
4. **Grade Calculation** – Automatically calculates grades based on student marks.
5. **Analytics** – Displays a visual summary of student performance.
6. **JSON Import & Export** – Allows users to download and upload student records.
7. **Responsive Interface** – Provides a structured layout across different screen sizes.

## Result

The application was successfully developed with an interactive dashboard and organised navigation. The design makes student information easier to access and manage.

---

# 6. DEPLOYMENT USING GITHUB PAGES

## Overview

**GitHub Pages** is a hosting service that allows static websites to be published directly from a GitHub repository.

The Student Record Explorer application was deployed using GitHub Pages, making it accessible online without requiring a separate hosting server.

## Deployment Procedure

1. Added the project files to the `Full-stack-web-development` GitHub repository.
2. Organised the deployment files inside the `docs` folder.
3. Opened the repository **Settings** section.
4. Navigated to the **Pages** option.
5. Selected **Deploy from a branch** as the deployment method.
6. Selected the `main` branch and `/docs` folder.
7. Saved the configuration and waited for the deployment process to complete.
8. Opened the generated GitHub Pages link to verify the live application.

## LIVE PROJECT LINK

**Student Record Explorer – Live Application**

🔗 [Click Here to View the Live Student Record Explorer](https://github.io)

**GitHub Repository:** [Full Stack Web Development – GitHub](https://github.com)

## Result

The Student Record Explorer application was successfully deployed using GitHub Pages. The live application can be accessed through the published link without installing any additional software.

## WORKBENCH – SCREENSHOT 03

**Live Application Hosted on GitHub Pages**

The following screenshot demonstrates the successfully deployed Student Record Explorer application running online.

![GitHub Pages Deployment](../Screenshots/09-github-pages-live.png)

---

# 7. ASSESSMENT RUBRIC

| Component | Marks |
| :--- | :--- |
| **Functions** | 10 |
| **Arrays** | 10 |
| **String Manipulation** | 10 |
| **Objects** | 10 |
| **File Import / Export** | 10 |
| **Total** | **50** |

---

# LEARNING OUTCOMES

Through this practical session, I gained hands-on experience in:

- Creating reusable JavaScript functions for grade calculations and statistical operations.
- Storing and managing structured information using JavaScript objects.
- Manipulating arrays using `push()`, `filter()`, `reduce()`, `map()`, and `forEach()`.
- Implementing case-insensitive search using string methods.
- Handling browser-based file uploads and downloads using the File API and Blob objects.
- Working with JSON data using `JSON.stringify()` and `JSON.parse()`.
- Developing interactive web interfaces using HTML, CSS, and JavaScript.
- Deploying and hosting a static web application using GitHub Pages.

---

# CONCLUSION

The Student Record Explorer practical experiment provided hands-on experience in applying fundamental JavaScript concepts to a real-world application.

By combining functions, arrays, objects, string manipulation, DOM operations, and JSON file handling, I successfully developed an interactive student record management system.

The deployment process using GitHub Pages also helped me understand how frontend applications can be published and accessed online.

Overall, this experiment strengthened my understanding of JavaScript programming, frontend development, and basic project deployment.

---

---

## JOURNAL NAVIGATION

[← Previous: Week 2 Journal](Day_2_Journal.md)

[Next: Week 4 Journal →](Day_4_Journal.md)
