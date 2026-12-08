# Ex09 Event Registration Web Application
## Date:

**Name:** Manoj.B  
**Register Number:** 26011811

## AIM:
To design, develop and deploy a web application for event registration using Figma UI tool.

## UI DESIGN TOOL:
Figma

## DESIGN STEPS:
### Step 1:
Use frames to represent screens or sections.

### Step 2:
Add column grids for consistent spacing and alignment.

### Step 3:
Insert shapes, text, buttons, and icons.

### Step 4:
Use Auto Layout for flexible, responsive design.

### Step 5:
Define color, text, and effect styles globally for consistency.

### Step 6:
Name layers logically and group related elements.

### Step 7:
Link frames to show navigation or interactions.

### Step 8:
Select the specific frame while generating code using Anima plugin.

## CODE:
### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TechFest 2027 - Event Registration</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="navbar">
    <a href="#home" class="logo">TechFest 2027</a>
    <nav>
      <a href="#home">Home</a>
      <a href="#events">Events</a>
      <a href="#register">Register</a>
    </nav>
  </header>

  <main>
    <section id="home" class="screen">
      <div class="hero">
        <h1>Learn. Build. Compete.</h1>
        <p>A one-day technical fest with hackathons, workshops and contests for students.</p>
        <a href="#register" class="btn btn-light">Register Now</a>
      </div>
    </section>

    <section id="events" class="screen">
      <h2>Our Events</h2>
      <div class="grid">
        <article class="card">
          <span class="icon">&#128187;</span>
          <h3>Hackathon</h3>
          <p>Build a working prototype in a team within six hours.</p>
          <a href="#register" class="btn" data-event="Hackathon">Register</a>
        </article>
        <article class="card">
          <span class="icon">&#127912;</span>
          <h3>UI/UX Workshop</h3>
          <p>Design screens and clickable prototypes using Figma.</p>
          <a href="#register" class="btn" data-event="UI/UX Workshop">Register</a>
        </article>
        <article class="card">
          <span class="icon">&#129504;</span>
          <h3>Tech Quiz</h3>
          <p>Test your knowledge of programming and technology.</p>
          <a href="#register" class="btn" data-event="Tech Quiz">Register</a>
        </article>
      </div>
    </section>

    <section id="register" class="screen">
      <h2>Registration Form</h2>
      <form id="form" class="panel">
        <label for="name">Full Name</label>
        <input id="name" type="text" required pattern=".*\S.*" placeholder="Enter your name">

        <label for="email">Email</label>
        <input id="email" type="email" required placeholder="you@example.com">

        <label for="phone">Phone Number</label>
        <input id="phone" type="tel" required pattern="[0-9]{10}" maxlength="10" placeholder="10-digit number">

        <label for="college">College</label>
        <input id="college" type="text" required pattern=".*\S.*" placeholder="Your college name">

        <label for="event">Event</label>
        <select id="event" required>
          <option value="">Select an event</option>
          <option>Hackathon</option>
          <option>UI/UX Workshop</option>
          <option>Tech Quiz</option>
        </select>

        <button type="submit" class="btn">Submit</button>
      </form>
    </section>

    <section id="success" class="screen">
      <div class="panel center">
        <span class="icon">&#9989;</span>
        <h2>Registration Successful!</h2>
        <p id="message">Thank you for registering.</p>
        <a href="#home" class="btn">Back to Home</a>
      </div>
    </section>
  </main>

  <footer>Designed by Manoj.B (26011811)</footer>
  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
:root {
  --primary: #4f46e5;
  --primary-dark: #3730a3;
  --bg: #f5f6fb;
  --text: #1f2937;
  --shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: "Segoe UI", Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 8%;
  background: #fff;
  box-shadow: var(--shadow);
}

.navbar a { text-decoration: none; color: var(--text); margin-right: 20px; }
.navbar .logo { color: var(--primary); font-weight: 700; font-size: 1.2rem; }

main { flex: 1; width: 100%; max-width: 1100px; margin: 0 auto; padding: 40px 20px; }

/* Each section works like one Figma frame */
.screen { display: none; }
.screen.active { display: block; }

h2 { text-align: center; margin-bottom: 28px; }

.hero {
  text-align: center;
  padding: 90px 24px;
  border-radius: 20px;
  color: #fff;
  background: linear-gradient(135deg, var(--primary), #7c3aed);
}

.hero h1 { font-size: 2.6rem; margin-bottom: 16px; }
.hero p { margin-bottom: 28px; font-size: 1.1rem; }

.btn {
  display: inline-block;
  border: none;
  border-radius: 8px;
  padding: 12px 28px;
  background: var(--primary);
  color: #fff;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
}

.btn:hover { background: var(--primary-dark); }
.btn-light, .btn-light:hover { background: #fff; color: var(--primary); }

.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

.card, .panel {
  background: #fff;
  border-radius: 14px;
  padding: 28px;
  box-shadow: var(--shadow);
}

.card { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; }
.card p { flex: 1; }
.icon { font-size: 2.4rem; }

.panel { max-width: 460px; margin: 0 auto; display: flex; flex-direction: column; }
.panel label { font-weight: 600; margin-bottom: 6px; }

.panel input, .panel select {
  padding: 11px;
  margin-bottom: 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
}

.center { align-items: center; text-align: center; gap: 16px; }
.center h2 { margin: 0; }

footer { text-align: center; padding: 16px; font-size: 0.9rem; color: #6b7280; }

@media (max-width: 760px) {
  .grid { grid-template-columns: 1fr; }
  .hero h1 { font-size: 2rem; }
}
```

### script.js
```javascript
const screens = document.querySelectorAll(".screen");
const form = document.getElementById("form");

// Show the screen named in the address bar (like Figma prototype links)
function showScreen() {
  const id = location.hash.slice(1);
  const target = [...screens].find(s => s.id === id) || screens[0];
  screens.forEach(s => s.classList.toggle("active", s === target));
  window.scrollTo(0, 0);
}

// Pre-select the event chosen on the Events screen
document.querySelectorAll("[data-event]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("event").value = button.dataset.event;
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const eventName = document.getElementById("event").value;
  document.getElementById("message").textContent =
    `Thank you ${name}, you are registered for ${eventName}.`;
  form.reset();
  location.hash = "success";
});

window.addEventListener("hashchange", showScreen);
showScreen();
```

## OUTPUT:
### Home
![Home](screenshots/1-home.png)

### Events
![Events](screenshots/2-events.png)

### Registration Form
![Registration Form](screenshots/3-register.png)

### Confirmation
![Confirmation](screenshots/4-success.png)

## RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
