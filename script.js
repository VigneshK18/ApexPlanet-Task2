// Contact Form Validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if (!name || !email || !message) {
        document.getElementById("formMessage").textContent = "All fields are required.";
      } else if (!email.match(emailPattern)) {
        document.getElementById("formMessage").textContent = "Enter a valid email address.";
      } else {
        document.getElementById("formMessage").textContent = "Form submitted successfully!";
        form.reset();
      }
    });
  }
});

// To-Do List
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText !== "") {
    const li = document.createElement("li");
    li.textContent = taskText;

    // Toggle completed on click
    li.onclick = () => li.classList.toggle("completed");

    document.getElementById("taskList").appendChild(li);
    input.value = "";
  }
}

// Change Layout Function
function changeLayout() {
  const container = document.getElementById("layoutContainer");
  const selected = document.getElementById("layoutSelect").value;

  container.className = ""; // reset classes
  container.classList.add(selected);
}

