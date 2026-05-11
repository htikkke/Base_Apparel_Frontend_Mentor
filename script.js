const errorIcon = document.querySelector(".error-icon");
const inputEmail = document.querySelector(".input-email");
const errorMessage = document.querySelector(".error-message");
const sumbitButton = document.querySelector(".input-arrow");
sumbitButton.addEventListener("click", (e) => {
  const emailValue = inputEmail.value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailValue)) {
    inputEmail.classList.add("error");
    errorIcon.style.display = "block";
    errorMessage.style.display = "block";

    //disappear after 3-seconds.
    setTimeout(() => {
      inputEmail.classList.remove("error");
      errorIcon.style.display = "none";
      errorMessage.style.display = "none";
      inputEmail.value = "";
    }, 3000);
  } else {
    inputEmail.classList.add("valid");

    setTimeout(() => {
      inputEmail.classList.remove("valid");
      inputEmail.value = "";
    }, 3000);
  }
});
