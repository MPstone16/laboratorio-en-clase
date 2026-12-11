// assets/js/main.js
var form = document.querySelector("form");
var status = document.getElementById("status");
var contacts = document.getElementById("contacts");
function addContact(contact) {
  const li = document.createElement("li");
  li.dataset.id = contact.id;
  const text = document.createElement("span");
  text.textContent = `${contact.id}: ${contact.name} <${contact.email}>`;
  const btn = document.createElement("button");
  btn.textContent = "x";
  btn.addEventListener("click", () => deleteContact(contact.id, li));
  li.append(text, btn);
  contacts.prepend(li);
}
async function deleteContact(id, li) {
  try {
    const response = await fetch(`${"http://localhost:8080"}/contact/${id}`, {
      method: "DELETE"
    });
    if (response.ok)
      li.remove();
  } catch {
    status.textContent = "server unavailable";
  }
}
async function loadContacts() {
  try {
    const response = await fetch(`${"http://localhost:8080"}/contact`);
    const list = await response.json();
    for (const contact of list)
      addContact(contact);
  } catch {
    status.textContent = "server unavailable";
  }
}
if (typeof io !== "undefined") {
  const socket = io("http://localhost:8080");
  socket.on("contact:created", addContact);
  socket.on("contact:deleted", (contact) => {
    const li = contacts.querySelector(`li[data-id="${contact.id}"]`);
    if (li)
      li.remove();
  });
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  try {
    const response = await fetch(`${"http://localhost:8080"}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
    if (response.ok) {
      const contact = await response.json();
      status.textContent = `Guardado con id ${contact.id}`;
      form.reset();
    } else {
      const error = await response.json();
      status.textContent = error.error;
    }
  } catch {
    status.textContent = "server unavailable";
  }
});
loadContacts();
