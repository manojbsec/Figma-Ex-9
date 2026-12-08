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
