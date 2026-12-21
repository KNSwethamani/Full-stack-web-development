[← Return to Main Journal](../README.md)

---
# FULL STACK DEVELOPMENT – JOURNAL
 DAY 2 – 14 DECEMBER 2026
# INSTALATION OF FRAMEWORKS 
---

## INTRODUCTION

Today, I continued my Full Stack Development lab by learning about the essential technologies used in modern web application development. I explored their official websites, understood their basic functionalities, and practised installing and configuring them on my Windows system.

### Technologies Covered

1. Node.js
2. MongoDB
3. Express.js
4. Angular
5. React.js

---

# 1. NODE.JS INSTALLATION

## Overview

**Node.js** is an open-source JavaScript runtime environment that allows developers to execute JavaScript outside a web browser. It is commonly used for server-side programming and backend development.

**Official Website:** https://nodejs.org/en/download

## Installation Procedure

1. Visited the official Node.js website.
2. Selected the LTS (Long Term Support) version for Windows.
3. Downloaded the Windows Installer (.msi) package.
4. Opened the downloaded installer.
5. Followed the installation wizard and accepted the default settings.
6. Completed the installation process.
7. Opened Command Prompt (CMD) to verify the installation.
8. Executed the following commands to check the installed versions.

### Commands Executed

```bash
node -v
npm -v
```

## Result

Node.js and npm were successfully installed on my Windows system. Their respective versions were displayed in Command Prompt, confirming successful installation.

## WORKBENCH – SCREENSHOT 01

**Node.js Installation and Version Verification**

The following screenshot demonstrates the Node.js installation process and the verification of Node.js and npm versions using Command Prompt.

![Node.js Installation](../Screenshots/01-nodejs-installation.png)

---

# 2. MONGODB INSTALLATION

## Overview

**MongoDB** is a NoSQL database management system that stores information in flexible, document-oriented formats. It is widely used in full stack applications to store and manage application data.

**Official Website:** https://www.mongodb.com/try/download/community

## Installation Procedure

1. Visited the official MongoDB Community Server website.
2. Selected Windows as the operating system.
3. Downloaded the MongoDB MSI installer.
4. Opened the downloaded installer.
5. The installer detected an existing MongoDB installation.
6. Selected the **Repair** option instead of performing a fresh installation.
7. Completed the repair process.
8. Restarted my Windows system.
9. Opened Windows Services using the `services.msc` command.
10. Located MongoDB Server and checked its service status.

## Result

The existing MongoDB installation was successfully repaired. After restarting the system, I checked MongoDB Server in Windows Services and confirmed that its status was **Running**.

## WORKBENCH – SCREENSHOT 02

**MongoDB Installation and Server Verification**

The following screenshot represents the MongoDB installation and verification process. The MongoDB Server service was checked through Windows Services to confirm that it was running successfully.

![MongoDB Installation](../Screenshots/02-mongodb-installation.png)

---

# 3. EXPRESS.JS INSTALLATION

## Overview

**Express.js** is a lightweight and flexible web application framework built on Node.js. It simplifies backend development by providing features for creating web servers, handling HTTP requests, and developing APIs.

**Official Website:** https://expressjs.com/

## Installation Procedure

1. Visited the official Express.js website.
2. Opened Command Prompt.
3. Initialized a new Node.js project using npm.
4. Installed Express.js as a project dependency.
5. Waited for the package installation to complete.
6. Verified that Express.js was added to the project dependencies.

### Commands Executed

```bash
npm init -y
npm install express
```

## Result

Express.js was successfully installed using npm. A `package.json` file was generated to maintain the project configuration and dependencies.

## WORKBENCH – SCREENSHOT 03

**Express.js Package Installation**

The following screenshot shows the initialization of a Node.js project and the installation of the Express.js framework using npm in Command Prompt.

![Express Installation](../Screenshots/03-express-installation.png)

---

# 4. ANGULAR CLI INSTALLATION

## Overview

**Angular** is a web application development framework used to create dynamic and interactive web applications. Angular CLI (Command Line Interface) provides tools to create, develop, and manage Angular projects.

**Official Website:** https://angular.dev/

## Installation Procedure

1. Visited the official Angular website.
2. Opened Command Prompt.
3. Installed Angular CLI globally using npm.
4. Waited for the installation process to complete.
5. Executed the version command to verify the installation.
6. Checked the installed Angular CLI details.

### Commands Executed

```bash
npm install -g @angular/cli
ng version
```

## Result

Angular CLI was successfully installed globally on my Windows system. The installed version and related details were displayed in Command Prompt.

## WORKBENCH – SCREENSHOT 04

**Angular CLI Installation and Version Verification**

The following screenshot demonstrates the installation of Angular CLI using npm and the verification of its version through Command Prompt.

![Angular Installation](../Screenshots/04-angular-installation.png)

---

# 5. REACT.JS INSTALLATION – USING VITE

## Overview

**React.js** is a JavaScript library used to develop interactive user interfaces. It follows a component-based architecture that allows developers to build reusable and maintainable UI components.

For this practical session, I used **Vite** as the development tool to create and configure the React application.

### Official Websites

- React: https://react.dev/
- Vite: https://vite.dev/

## Installation Procedure

1. Visited the official React documentation.
2. Used Vite as the development tool for creating a React application.
3. Opened Command Prompt.
4. Executed the Vite project creation command.
5. Selected the React template.
6. Created a project named `my-react-app`.
7. Installed the required project dependencies using npm.
8. Started the development server.

### Commands Executed

```bash
npm create vite@latest my-react-app -- --template react --no-interactive
npm install
npm run dev
```

## Result

The React project was successfully created using Vite. All required dependencies were installed, and the development server started successfully.

## WORKBENCH – SCREENSHOT 05

**React Project Creation and Execution in Command Prompt**

The following screenshot shows the creation of the React application using Vite, the installation of project dependencies, and the execution of the development server.

![React CMD](../Screenshots/05-react-cmd.png)

---

# 6. REACT APPLICATION – EXECUTION IN BROWSER

## Execution Procedure

1. Started the React development server using the `npm run dev` command.
2. Identified the local development URL displayed in Command Prompt.
3. Opened Google Chrome.
4. Entered the local development URL in the browser's address bar.
5. Loaded the React application.
6. Verified that the application interface was displayed successfully.

## Result

The React application was successfully executed and accessed through Google Chrome using the Vite development server.

## WORKBENCH – SCREENSHOT 06

**React Application Running in Google Chrome**

The following screenshot demonstrates the successful execution of the React application in Google Chrome through the local Vite development server.

![React Browser](../Screenshots/06-react-browser.png)

---

# LEARNING OUTCOMES

Through today's practical session, I gained knowledge and hands-on experience in:

- Understanding the roles of Node.js, MongoDB, Express.js, Angular, and React.js.
- Installing and configuring development tools on Windows.
- Using npm to manage JavaScript packages and dependencies.
- Verifying software installations through Command Prompt.
- Creating a React application using Vite.
- Executing and testing a web application in Google Chrome.

---

# CONCLUSION

Today's practical session provided a foundation for understanding the tools and technologies used in full stack web development. I successfully installed and configured the required development environment, verified the installations, and executed a React application in the browser.

This session improved my practical understanding of development tools and prepared me for the upcoming full stack development activities.

---

---

## JOURNAL NAVIGATION

[← Previous: Week 1 Journal](Day_1_Journal.md)

[Next: Week 3 Journal →](Day_3_Journal.md)
