const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const readyMsg = document.getElementById("ready-msg");
const membershipForm = document.getElementById("membership-form");

// Function to calculate and update form completion percentage
function updateProgress() {
    let filledCount = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });
    // Each of the 4 fields contributes 25%
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";
    // Display message when progress reaches 100%
    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Attach input and change listeners so progress updates as fields are filled or cleared
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle form submission cleanly
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit! Your registration has been received.");
    membershipForm.reset();
    updateProgress();
});
