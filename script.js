const form = document.getElementById("studentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let id = document.getElementById("id").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let department = document.getElementById("department").value;
  let password = document.getElementById("password").value;
  let dob = document.getElementById("dob").value;

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (
    name === "" ||
    id === "" ||
    email === "" ||
    phone === "" ||
    department === "" ||
    password === "" ||
    dob === ""
  ) {
    message.style.color = "red";
    message.innerText = "Please fill all required fields!";
    return;
  }

  if (!email.match(emailPattern)) {
    message.style.color = "red";
    message.innerText = "Enter a valid email!";
    return;
  }

  if (phone.length < 10 || isNaN(phone)) {
    message.style.color = "red";
    message.innerText = "Enter a valid phone number!";
    return;
  }

  if (password.length < 6) {
    message.style.color = "red";
    message.innerText = "Password must be at least 6 characters!";
    return;
  }

  message.style.color = "green";
  message.innerText = "Form submitted successfully!";

  setTimeout(() => {
    form.reset();
    message.innerText = "";
  }, 2000);
});

/* Clear message when reset button clicked */
form.addEventListener("reset", () => {
  message.innerText = "";
});
