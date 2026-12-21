Full Stack Web Development 
Day 2 – 14 December 2026
Introduction

Today, I started working on my Full Stack Development lab. I learned about the different technologies used in full stack web development and practised installing them on my Windows system.

The technologies I studied today are:

Node.js
MongoDB
Express.js
Angular
React.js
1. Node.js Installation
About Node.js

Node.js is a JavaScript runtime environment used to execute JavaScript outside the web browser. It is commonly used for backend development.

Official Website: https://nodejs.org/en/download

Installation Steps
Visited the official Node.js website.
Selected the LTS version for Windows.
Downloaded the Windows MSI installer.
Opened the installer and followed the installation wizard.
Completed the installation using the default settings.
Opened Command Prompt to verify the installation.
Checked the installed Node.js and npm versions.

Commands Used:

bash
node -v
npm -v


Result: Node.js and npm were successfully installed and their versions were verified.

Screenshot – Node.js Installation

Workbench Observation: This screenshot shows the Node.js installation process on my Windows system and the successful verification of Node.js using Command Prompt.

!Node.js Installation

2. MongoDB Installation
About MongoDB

MongoDB is a NoSQL database used to store and manage application data in flexible, document-based formats.

Official Website: https://www.mongodb.com/try/download/community

Installation Steps
Visited the official MongoDB Community Server website.
Selected the Windows operating system.
Downloaded the MSI installer.
Opened the installer.
The installer detected an existing MongoDB installation.
Selected the Repair option instead of performing a fresh installation.
Completed the repair process.
Restarted my system.
Opened Windows Services using services.msc.
Located MongoDB Server and checked its service status.

Result: The MongoDB installation was repaired successfully, and MongoDB Server was verified as Running in Windows Services.

Screenshot – MongoDB Installation

Workbench Observation: This screenshot documents the MongoDB installation and verification process. I checked the MongoDB Server service in Windows Services and confirmed that its status was Running.

!MongoDB Installation

3. Express.js Installation
About Express.js

Express.js is a lightweight web application framework for Node.js. It is used to develop backend applications and APIs.

Official Website: https://expressjs.com/

Installation Steps
Visited the official Express.js website.
Opened Command Prompt.
Initialized a new Node.js project.
Installed Express.js using npm.
Waited for the installation to complete.
Verified that Express.js was added to the project dependencies.

Commands Used:

bash
npm init -y
npm install express


Result: Express.js was successfully installed using npm, and the project configuration file was created.

Screenshot – Express.js Installation

Workbench Observation: This screenshot shows the Express.js installation using npm in Command Prompt. The required package was added to the Node.js project successfully.

!Express Installation

4. Angular CLI Installation
About Angular

Angular is a web application development framework used to build dynamic and interactive web applications.

Official Website: https://angular.dev/

Installation Steps
Visited the official Angular website.
Opened Command Prompt.
Installed Angular CLI globally using npm.
Waited for the installation to complete.
Checked the Angular CLI version to verify the installation.

Commands Used:

bash
npm install -g @angular/cli
ng version


Result: Angular CLI was successfully installed globally, and its version was displayed in Command Prompt.

Screenshot – Angular CLI Installation

Workbench Observation: This screenshot displays the Angular CLI installation process and the version verification performed using the ng version command.

!Angular Installation

5. React.js Installation – Using CMD
About React.js

React.js is a JavaScript library used to build interactive user interfaces. It helps developers create reusable components for web applications.

Official Websites:

React: https://react.dev/
Vite: https://vite.dev/
Installation Steps
Visited the official React documentation.
Used Vite to create a new React project.
Opened Command Prompt.
Executed the project creation command.
Selected the React template.
Created a project named my-react-app.
Installed the required project dependencies.
Started the development server.

Commands Used:

bash
npm create vite@latest my-react-app -- --template react --no-interactive
npm install
npm run dev


Result: A React application was successfully created using Vite, and the development server started successfully.

Screenshot – React Installation in CMD

Workbench Observation: This screenshot shows the React project creation process using Vite in Command Prompt. It also documents the installation of dependencies and the execution of the development server.

!React CMD

6. React Application – Running in Browser
Execution Steps
Started the React development server using npm run dev.
Checked the local development URL displayed in Command Prompt.
Opened Google Chrome.
Entered the local development URL in the browser.
Verified that the React application opened successfully.

Result: The React application was successfully executed and displayed in Google Chrome.

Screenshot – React Application in Browser

Workbench Observation: This screenshot demonstrates the successful execution of the React application in Google Chrome through the Vite development server.

!React Browser

What I Learned Today
Learned about Node.js, MongoDB, Express.js, Angular, and React.js.
Practised installing and verifying development tools on Windows.
Understood how npm is used to install JavaScript packages.
Learned to create a React project using Vite.
Successfully executed a React application in Google Chrome.
Gained practical experience using Command Prompt for development tasks.
Conclusion

Today's session helped me understand the basic tools and technologies required for full stack web development. I gained practical experience installing and configuring the development environment and successfully running my first React application.
