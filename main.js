document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("toggleBtn");
  const moreText = document.getElementById("moreText");

  // إذا الصفحة مو index، العناصر ما راح تكون موجودة
  if (!toggleBtn || !moreText) return;

  toggleBtn.addEventListener("click", function () {
    if (moreText.style.display === "none") {
      moreText.style.display = "block";
      toggleBtn.textContent = "إخفاء";
    } else {
      moreText.style.display = "none";
      toggleBtn.textContent = "عرض المزيد";
    }
  });
});

function validateForm(event) {
event.preventDefault(); // Prevent full page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === ""  || email === "" || subject === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you! Your Iceland trip request has been sent.");

    // Reset form after submission
    event.target.reset();
}
