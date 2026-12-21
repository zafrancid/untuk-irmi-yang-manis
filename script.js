
// ===================================
// PROPOSAL BUTTONS
// ===================================

const yesButton = document.getElementById("yesButton");
const laterButton = document.getElementById("laterButton");

const responseMessage = document.getElementById("responseMessage");


// WHEN YES BUTTON IS CLICKED

yesButton.addEventListener("click", function() {

    responseMessage.innerHTML =
        "Yay! Thank you, Irmi. Let's start with a simple hello. ♡";

});


// WHEN I NEED SOME TIME BUTTON IS CLICKED

laterButton.addEventListener("click", function() {

    responseMessage.innerHTML =
        "Of course, take your time. No pressure, Irmi. ♡";

});
