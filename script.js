
function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  if (!name.value || !email.value || !message.value) {
    alert("Please fill out all fields.");
    return false;
  }
  alert("Form submitted successfully!");
  return true;
}

// Image slider for homepage
let currentImage = 1;
const sliderImage = document.getElementById("sliderImage");
if (sliderImage) {
  setInterval(() => {
    currentImage = currentImage === 1 ? 2 : 1;
    sliderImage.src = `assets/slide${currentImage}.jpg`;
  }, 3000);
}
