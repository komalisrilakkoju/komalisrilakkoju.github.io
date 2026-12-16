document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const results = document.getElementById("formResults");
    const clearBtn = document.getElementById("clearBtn");
const phoneInput = document.getElementById("phone");

// Automatically format Lithuanian phone numbers
phoneInput.addEventListener("input", function () {

    let digits = phoneInput.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    if (digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        phoneInput.value = "";
    } else {
        phoneInput.value =
            "+370 " +
            digits.slice(0, 3) +
            (digits.length > 3 ? " " + digits.slice(3) : "");
    }

});
    const fieldIds = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "address",
        "rating1",
        "rating2",
        "rating3"
    ];

    const touched = new Set();

    // Create an error message below each field
    fieldIds.forEach(function (id) {
        const input = document.getElementById(id);

        const error = document.createElement("small");
        error.className = "field-error";
        error.style.display = "none";

        input.insertAdjacentElement("afterend", error);
    });

    // Validate individual fields
    function validateField(input) {

        const value = input.value.trim();
        let message = "";

        if (value === "") {
            message = "This field is required.";
        }

        else if (input.id === "firstName" || input.id === "lastName") {
            if (!/^[\p{L}\s'-]+$/u.test(value)) {
                message = "Please enter letters only.";
            }
        }

        else if (input.id === "email") {
            if (!input.validity.valid) {
                message = "Please enter a valid email address.";
            }
        }
else if (input.id === "phone") {
    if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
        message = "Enter a valid Lithuanian mobile number.";
    }
}
        else if (input.id.startsWith("rating")) {
            const number = Number(value);

            if (!Number.isInteger(number) || number < 1 || number > 10) {
                message = "Rating must be between 1 and 10.";
            }
        }

        return message;
    }

    // Show or hide validation errors
    function checkField(input) {

        const error = input.nextElementSibling;
        const message = validateField(input);

        if (message !== "") {
            input.classList.add("invalid");
            input.classList.remove("valid");

            error.textContent = message;
            error.style.display = "block";
        }

        else {
            input.classList.remove("invalid");
            input.classList.add("valid");

            error.textContent = "";
            error.style.display = "none";
        }

        return message === "";
    }

    // Check the entire form
    function checkForm() {

        let formIsValid = true;

        fieldIds.forEach(function (id) {
            const input = document.getElementById(id);

            const valid = checkField(input);

            if (!valid) {
                formIsValid = false;
            }
        });

        submitBtn.disabled = !formIsValid;
    }

    // Real-time validation
    fieldIds.forEach(function (id) {

        const input = document.getElementById(id);

        input.addEventListener("input", function () {
            touched.add(id);
            checkField(input);
            checkForm();
        });

        input.addEventListener("blur", function () {
            touched.add(id);
            checkField(input);
            checkForm();
        });

    });

    // Initially disable Submit
    submitBtn.disabled = true;

    // Handle form submission
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        checkForm();

        if (submitBtn.disabled) {
            return;
        }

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
// Clear the entire form
clearBtn.addEventListener("click", function () {
    form.reset();

    // Clear submitted results
    results.innerHTML = "";

    // Clear validation errors
    touched.clear();

    fieldIds.forEach(function (id) {
        const input = document.getElementById(id);
        input.classList.remove("invalid", "valid");

        const error = input.nextElementSibling;
        if (error && error.classList.contains("field-error")) {
            error.textContent = "";
            error.style.display = "none";
        }
    });

    // Keep Submit disabled
    checkForm();
});
});
// LAB 12 - Skills Data and Dynamic Cards

document.addEventListener("DOMContentLoaded", function () {

    const skills = [
        { name: "Machine Learning", status: "Planned", xp: 70 },
        { name: "Data Analysis", status: "Planned", xp: 60 },
        { name: "Python Programming", status: "In Progress", xp: 80 },
        { name: "C++ Programming", status: "In Progress", xp: 50 },
        { name: "HTML and CSS", status: "Completed", xp: 40 },
        { name: "Git and GitHub", status: "Completed", xp: 40 }
    ];

    // Calculate XP, level, rank and progress
    // Update skill statistics
function updateStatistics() {
    const completedSkills = skills.filter(
        skill => skill.status === "Completed"
    );

    const totalSkills = skills.length;
    const completedCount = completedSkills.length;
    const completion = Math.round(
        (completedCount / totalSkills) * 100
    );

    document.getElementById("totalSkills").textContent = totalSkills;
    document.getElementById("completedSkillsCount").textContent = completedCount;
    document.getElementById("completionRate").textContent = completion + "%";
}
function updateProgress() {

   const completedSkills = skills.filter(
    skill => skill.status === "Completed"
);

const totalXP = completedSkills.reduce(
    (total, skill) => total + skill.xp, 0
);


    let level, rank, currentLevelXP, nextLevelXP;

    if (totalXP < 50) {
        level = 1;
        rank = "Beginner";
        currentLevelXP = 0;
        nextLevelXP = 50;
    } else if (totalXP < 150) {
        level = 2;
        rank = "Trainee";
        currentLevelXP = 50;
        nextLevelXP = 150;
    } else if (totalXP < 300) {
        level = 3;
        rank = "Specialist";
        currentLevelXP = 150;
        nextLevelXP = 300;
    } else {
        level = 4;
        rank = "Professional";
        currentLevelXP = 300;
        nextLevelXP = 300;
    }

    const progress = level === 4
        ? 100
        : ((totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

    document.getElementById("totalXP").textContent = totalXP + " XP";
    document.getElementById("currentLevel").textContent = "Level " + level;
    document.getElementById("currentRank").textContent = rank;
    document.getElementById("currentXP").textContent = totalXP + " XP";
    document.getElementById("nextLevelXP").textContent = nextLevelXP + " XP";
    document.getElementById("xpProgressFill").style.width = progress + "%";
}


// Generate skill cards
function renderSkills() {

    const columns = {
        "Planned": document.getElementById("plannedSkills"),
        "In Progress": document.getElementById("inProgressSkills"),
        "Completed": document.getElementById("completedSkills")
    };

    // Remove old cards
    Object.values(columns).forEach(column => {
        column.querySelectorAll(".skill-card").forEach(card => card.remove());
    });

    // Generate new cards
    skills.forEach(skill => {

        const card = document.createElement("div");
        card.className = "skill-card";

        card.innerHTML = `
            <h4>${skill.name}</h4>
            <p>Status: ${skill.status}</p>
            <span>${skill.xp} XP</span>
        `;

        const statusSelect = document.createElement("select");
        statusSelect.className = "form-control";

        ["Planned", "In Progress", "Completed"].forEach(status => {

            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            if (status === skill.status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", function () {
            skill.status = this.value;
            renderSkills();
            updateProgress();
            updateStatistics();
        });

        card.appendChild(statusSelect);
        columns[skill.status].appendChild(card);
    });
}


// Initial display
renderSkills();
updateProgress();
updateStatistics();
});