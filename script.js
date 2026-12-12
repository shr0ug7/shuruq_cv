document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const copyBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");
  const feedback = document.getElementById("copy-feedback");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", function () {
      const email = emailText.textContent.trim();
      navigator.clipboard.writeText(email).then(function () {
        feedback.textContent = "Email copied to clipboard!";
        setTimeout(function () {
          feedback.textContent = "";
        }, 2500);
      });
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");

      projectCards.forEach(function (card) {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
});