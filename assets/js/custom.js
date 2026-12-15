document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const results = document.getElementById("formResults");

    const inputs = form.querySelectorAll("[required]");

    // Check whether all fields are completed
   // Enable submit only when the entire form is valid
function checkForm() {
    submitBtn.disabled = !form.checkValidity();
}

// Check whenever the user changes a field
form.addEventListener("input", checkForm);
form.addEventListener("change", checkForm);

// Check when the page loads
checkForm();

    // Handle form submission
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        console.log("SUBMIT EVENT FIRED");

        const formData = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            address: document.getElementById("address").value,
            htmlRating: Number(document.getElementById("rating1").value),
            programmingRating: Number(document.getElementById("rating2").value),
            communicationRating: Number(document.getElementById("rating3").value)
        };

        const average = (
            formData.htmlRating +
            formData.programmingRating +
            formData.communicationRating
        ) / 3;

        console.log(formData);


results.innerHTML = `
    <h3>Submitted Information</h3>
    <p>First name: ${formData.firstName}</p>
    <p>Last name: ${formData.lastName}</p>
    <p>Email: ${formData.email}</p>
    <p>Phone number: ${formData.phone}</p>
    <p>Address: ${formData.address}</p>
    <h4>Average Rating: ${average.toFixed(2)}</h4>
`;

results.scrollIntoView({ behavior: "smooth" });
  });
});