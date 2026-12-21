@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
    --wine: #672638;
    --wine-dark: #451825;
    --wine-light: #8c465a;
    --rose: #ead5d8;
    --blush: #f5e9e8;
    --cream: #faf6f1;
    --white: #ffffff;
    --text: #34272a;
    --muted: #927f81;
    --border: #eadde0;
    --shadow: 0 8px 28px rgba(78, 35, 48, 0.07);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', sans-serif;
    background:
        radial-gradient(circle at 90% 10%, #f2e3e2 0, transparent 28%),
        radial-gradient(circle at 10% 90%, #f4e9df 0, transparent 30%),
        var(--cream);
    color: var(--text);
}

/* DASHBOARD LAYOUT */

.dashboard {
    display: flex;
    min-height: 100vh;
}

/* SIDEBAR */

.sidebar {
    width: 255px;
    min-height: 100vh;
    padding: 30px 20px;
    background:
        linear-gradient(160deg, rgba(255,255,255,0.035), transparent 45%),
        linear-gradient(145deg, var(--wine), var(--wine-dark));
    color: white;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    box-shadow: 8px 0 30px rgba(69, 24, 37, 0.12);
    z-index: 10;
}

.logo {
    font-family: 'Playfair Display', serif;
    font-size: 25px;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 10px 12px 35px;
}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.sidebar nav a {
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 14px 16px;
    color: #ead9dc;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    border-radius: 10px;
    transition: 0.3s ease;
}

.sidebar nav a:hover,
.sidebar nav a.active {
    background: rgba(255, 255, 255, 0.14);
    color: white;
    transform: translateX(4px);
}

/* MAIN CONTENT */

.main-content {
    width: calc(100% - 255px);
    margin-left: 255px;
    padding: 32px 40px;
}

/* TOPBAR */

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 35px;
}

.topbar h2 {
    font-family: 'Playfair Display', serif;
    font-size: 27px;
    color: var(--wine-dark);
    font-weight: 600;
}

.top-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--white);
    padding: 9px 16px;
    border-radius: 30px;
    box-shadow: var(--shadow);
    font-size: 13px;
    color: var(--wine);
}

/* WELCOME SECTION */

.welcome {
    background:
        linear-gradient(110deg, rgba(69, 24, 37, 0.97), rgba(116, 48, 68, 0.91)),
        radial-gradient(circle at right, #c58b98, transparent);
    color: white;
    padding: 32px;
    border-radius: 18px;
    margin-bottom: 28px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 12px 30px rgba(103, 38, 56, 0.16);
}

.welcome::after {
    content: "";
    position: absolute;
    width: 220px;
    height: 220px;
    border: 1px solid rgba(255,255,255,0.13);
    border-radius: 50%;
    right: -55px;
    top: -100px;
    box-shadow: 0 0 0 25px rgba(255,255,255,0.025),
                0 0 0 50px rgba(255,255,255,0.025);
}

.welcome h1 {
    font-family: 'Playfair Display', serif;
    font-size: 29px;
    margin-bottom: 9px;
}

.welcome p {
    color: #f0dfe2;
    font-size: 14px;
}

/* SUMMARY CARDS */

.summary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 30px;
}

.summary > div {
    background: linear-gradient(145deg, #fff, #fbf0ef);
    padding: 25px;
    border: 1px solid var(--border);
    border-radius: 15px;
    box-shadow: var(--shadow);
    transition: 0.3s ease;
    position: relative;
    overflow: hidden;
}

.summary > div::after {
    content: "";
    position: absolute;
    width: 75px;
    height: 75px;
    border-radius: 50%;
    background: rgba(103, 38, 56, 0.045);
    right: -20px;
    bottom: -25px;
}

.summary > div:hover {
    transform: translateY(-5px);
    box-shadow: 0 14px 30px rgba(103, 38, 56, 0.12);
}

.summary h3 {
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 14px;
}

.summary p {
    color: var(--wine);
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
}

/* GENERAL SECTIONS */

.main-content h2 {
    color: var(--wine-dark);
}

.main-content section,
.main-content .records-section,
.main-content .file-section {
    margin-bottom: 25px;
}

/* FORMS */

#studentForm {
    background: var(--white);
    padding: 27px;
    border: 1px solid var(--border);
    border-radius: 16px;
    box-shadow: var(--shadow);
    margin-top: 18px;
}

#studentForm input,
#searchInput {
    padding: 13px 15px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: #fdfafa;
    color: var(--text);
    font-family: inherit;
    font-size: 13px;
    outline: none;
    transition: 0.3s;
}

#studentForm input:focus,
#searchInput:focus {
    border-color: var(--wine-light);
    box-shadow: 0 0 0 3px rgba(103, 38, 56, 0.08);
}

/* BUTTONS */

button {
    border: none;
    padding: 12px 19px;
    border-radius: 9px;
    background: var(--wine);
    color: white;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
}

button:hover {
    background: var(--wine-dark);
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(103, 38, 56, 0.17);
}

/* TABLE SECTION */

#studentList {
    margin-top: 18px;
    background: var(--white);
    border-radius: 16px;
    padding: 22px;
    box-shadow: var(--shadow);
    border: 1px solid var(--border);
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

th {
    background: var(--blush);
    color: var(--wine-dark);
    padding: 15px;
    font-size: 12px;
    font-weight: 700;
}

td {
    padding: 15px;
    font-size: 13px;
    border-bottom: 1px solid #f0e7e7;
    color: var(--text);
}

tr:hover td {
    background: #fdf7f6;
}

/* FILE MANAGEMENT */

#importButton,
#exportBtn,
#resetBtn {
    margin: 8px 7px 8px 0;
}

#resetBtn {
    background: #98717b;
}

#resetBtn:hover {
    background: var(--wine-dark);
}

#message {
    margin-top: 15px;
    color: var(--wine);
    font-size: 13px;
    font-weight: 600;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    .sidebar {
        width: 210px;
    }

    .main-content {
        margin-left: 210px;
        width: calc(100% - 210px);
        padding: 25px;
    }

    .summary {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {
    .dashboard {
        display: block;
    }

    .sidebar {
        position: relative;
        width: 100%;
        min-height: auto;
    }

    .main-content {
        width: 100%;
        margin-left: 0;
        padding: 20px;
    }

    .topbar {
        gap: 15px;
        flex-wrap: wrap;
    }

    .welcome h1 {
        font-size: 23px;
    }

    #studentForm {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
}
