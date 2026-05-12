// ===============================
// HERO SECTION JAVASCRIPT
// ===============================

// Elements
const hamburgerBtn = document.querySelector(".sm\\:hidden .bg-black");
const hamburgerMenu = document.querySelector(
  ".sm\\:hidden .absolute.z-10"
);

const connectBtn = document.querySelector(
  'button img[src="/assets/connect.png"]'
);

const connectOptions = document.querySelector(
  ".absolute.bottom-10 .flex.flex-col.gap-3"
);

const planWeddingBtns = document.querySelectorAll(
  ".plan-wedding-btn"
);

const formModal = document.querySelector(".form-modal");

const formContent = document.querySelector(".form-content");

const closeFormBtn = document.querySelector(".close-form");

// ===============================
// HAMBURGER MENU
// ===============================

if (hamburgerBtn && hamburgerMenu) {
  hamburgerMenu.style.display = "none";

  hamburgerBtn.addEventListener("click", () => {
    if (hamburgerMenu.style.display === "none") {
      hamburgerMenu.style.display = "block";
    } else {
      hamburgerMenu.style.display = "none";
    }
  });
}

// ===============================
// CONNECT BUTTON
// ===============================

if (connectBtn && connectOptions) {
  connectOptions.style.display = "none";

  connectBtn.addEventListener("click", () => {
    if (connectOptions.style.display === "none") {
      connectOptions.style.display = "flex";
    } else {
      connectOptions.style.display = "none";
    }
  });
}

// ===============================
// PLAN MY WEDDING MODAL
// ===============================

planWeddingBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (formModal) {
      formModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  });
});

// Close modal on overlay click
if (formModal) {
  formModal.addEventListener("click", () => {
    formModal.classList.add("hidden");
    document.body.style.overflow = "auto";
  });
}

// Prevent closing when clicking inside form
if (formContent) {
  formContent.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

// Close button
if (closeFormBtn) {
  closeFormBtn.addEventListener("click", () => {
    formModal.classList.add("hidden");
    document.body.style.overflow = "auto";
  });
}

// ===============================
// OPTIONAL NAVIGATION
// ===============================

const exploreBtns = document.querySelectorAll(".explore-btn");

exploreBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.href = "/about.html";
  });
});