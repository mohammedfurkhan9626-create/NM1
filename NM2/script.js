// Select form
const form = document.getElementById("registrationForm");
const tableBody = document.getElementById("tableBody");
const successMsg = document.getElementById("successMsg");

// Inputs
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const eventSelect = document.getElementById("event");
const college = document.getElementById("college");
const confirmBox = document.getElementById("confirm");

// Regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form Submit
form.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent reload

    let valid = true;

    // Reset styles
    document.querySelectorAll("input, select").forEach(el => {
        el.classList.remove("error", "success");
    });

    // Name
    if (name.value.trim() === "") {
        name.classList.add("error");
        valid = false;
    } else {
        name.classList.add("success");
    }

    // Email
    if (!emailRegex.test(email.value)) {
        email.classList.add("error");
        valid = false;
    } else {
        email.classList.add("success");
    }

    // Phone
    if (!/^\d{10}$/.test(phone.value)) {
        phone.classList.add("error");
        valid = false;
    } else {
        phone.classList.add("success");
    }

    // DOB
    if (dob.value === "") {
        dob.classList.add("error");
        valid = false;
    } else {
        dob.classList.add("success");
    }

    // Gender
    const gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
        alert("Select Gender");
        valid = false;
    }

    // Event
    if (eventSelect.value === "") {
        eventSelect.classList.add("error");
        valid = false;
    } else {
        eventSelect.classList.add("success");
    }

    // Mode
    const mode = document.querySelector('input[name="mode"]:checked');
    if (!mode) {
        alert("Select Mode");
        valid = false;
    }

    // College
    if (college.value.trim() === "") {
        college.classList.add("error");
        valid = false;
    } else {
        college.classList.add("success");
    }

    // Checkbox
    if (!confirmBox.checked) {
        alert("Please confirm details");
        valid = false;
    }

    // If invalid stop
    if (!valid) return;

    // Add to table
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name.value}</td>
        <td>${email.value}</td>
        <td>${phone.value}</td>
        <td>${eventSelect.value}</td>
        <td>${mode.value}</td>
    `;

    tableBody.appendChild(row);

    // Success message
    successMsg.textContent = "Registration Successful!";
    setTimeout(() => {
        successMsg.textContent = "";
    }, 3000);

    // Reset form
    form.reset();

});