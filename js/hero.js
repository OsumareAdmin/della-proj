// // ===============================
// // HERO SECTION JAVASCRIPT
// // ===============================

// // Elements
// const hamburgerBtn = document.querySelector(".sm\\:hidden .bg-black");
// const hamburgerMenu = document.querySelector(".sm\\:hidden .absolute.z-10");

// const connectBtn = document.getElementById("connectBtn");

// const connectOptions = document.getElementById("connectOptions");

// console.log(connectBtn, connectOptions);

// const planWeddingBtns = document.querySelectorAll(".plan-wedding-btn");

// const formModal = document.querySelector(".form-modal");

// const formContent = document.querySelector(".form-content");

// const closeFormBtn = document.querySelector(".close-form");

// // ===============================
// // HAMBURGER MENU
// // ===============================

// if (hamburgerBtn && hamburgerMenu) {
//   hamburgerMenu.style.display = "none";

//   hamburgerBtn.addEventListener("click", () => {
//     if (hamburgerMenu.style.display === "none") {
//       hamburgerMenu.style.display = "block";
//     } else {
//       hamburgerMenu.style.display = "none";
//     }
//   });
// }

// // ===============================
// // CONNECT BUTTON
// // ===============================

// if (connectBtn && connectOptions) {
//   connectOptions.style.display = "none";

//   connectBtn.addEventListener("click", () => {
//     if (connectOptions.style.display === "none") {
//       connectOptions.style.display = "flex";
//     } else {
//       connectOptions.style.display = "none";
//     }
//   });
// }

// // ===============================
// // PLAN MY WEDDING MODAL
// // ===============================

// planWeddingBtns.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     if (formModal) {
//       formModal.classList.remove("hidden");
//       document.body.style.overflow = "hidden";
//     }
//   });
// });

// // Close modal on overlay click
// if (formModal) {
//   formModal.addEventListener("click", () => {
//     formModal.classList.add("hidden");
//     document.body.style.overflow = "auto";
//   });
// }

// // Prevent closing when clicking inside form
// if (formContent) {
//   formContent.addEventListener("click", (e) => {
//     e.stopPropagation();
//   });
// }

// // Close button
// if (closeFormBtn) {
//   closeFormBtn.addEventListener("click", () => {
//     formModal.classList.add("hidden");
//     document.body.style.overflow = "auto";
//   });
// }

// // ===============================
// // OPTIONAL NAVIGATION
// // ===============================

// const exploreBtns = document.querySelectorAll(".explore-btn");

// exploreBtns.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     window.location.href = "/#venues";
//   });
// });

// // ===============================
// // FORM VALIDATION
// // ===============================

// const form = document.getElementById("planWeddingForm");

// if (form) {
//   form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     // ===============================
//     // INPUTS
//     // ===============================

//     const name = document.getElementById("name").value.trim();

//     const email = document.getElementById("email").value.trim();

//     const phone = document.getElementById("phone").value.trim();

//     const budget = document.getElementById("budget").value;

//     const weddingDate = document.getElementById("weddingDate").value;

//     const guests = document.getElementById("guests").value;

//     const message = document.getElementById("message").value.trim();

//     // ===============================
//     // ERROR ELEMENTS
//     // ===============================

//     const nameError = document.getElementById("nameError");

//     const emailError = document.getElementById("emailError");

//     const phoneError = document.getElementById("phoneError");

//     const budgetError = document.getElementById("budgetError");

//     const weddingDateError = document.getElementById("weddingDateError");

//     const guestsError = document.getElementById("guestsError");

//     const messageError = document.getElementById("messageError");

//     // ===============================
//     // CLEAR PREVIOUS ERRORS
//     // ===============================

//     nameError.textContent = "";

//     emailError.textContent = "";

//     phoneError.textContent = "";

//     budgetError.textContent = "";

//     weddingDateError.textContent = "";

//     guestsError.textContent = "";

//     messageError.textContent = "";

//     let isValid = true;

//     // ===============================
//     // NAME
//     // ===============================

//     if (name.length < 3) {
//       nameError.textContent = "Name must be at least 3 characters";

//       isValid = false;
//     }

//     // ===============================
//     // EMAIL
//     // ===============================

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email)) {
//       emailError.textContent = "Enter valid email address";

//       isValid = false;
//     }

//     // ===============================
//     // PHONE
//     // ===============================

//     const phoneRegex = /^[0-9]{10}$/;

//     if (!phoneRegex.test(phone)) {
//       phoneError.textContent = "Enter valid 10 digit number";

//       isValid = false;
//     }

//     // ===============================
//     // BUDGET
//     // ===============================

//     if (!budget) {
//       budgetError.textContent = "Please select budget";

//       isValid = false;
//     }

//     // ===============================
//     // DATE
//     // ===============================

//     if (!weddingDate) {
//       weddingDateError.textContent = "Please select wedding date";

//       isValid = false;
//     }

//     // ===============================
//     // GUESTS
//     // ===============================

//     if (!guests) {
//       guestsError.textContent = "Please select guest count";

//       isValid = false;
//     }

//     // ===============================
//     // MESSAGE
//     // ===============================

//     if (message.length < 10) {
//       messageError.textContent = "Message must be at least 10 characters";

//       isValid = false;
//     }

//     // ===============================
//     // SUCCESS
//     // ===============================

//     if (isValid) {
//       const formData = new FormData();

//       formData.append("name", name);
//       formData.append("email", email);
//       formData.append("phone", phone);
//       formData.append("budget", budget);
//       formData.append("weddingDate", weddingDate);
//       formData.append("guests", guests);
//       formData.append("message", message);

//       fetch(
//         "https://script.google.com/macros/s/AKfycbyzs0nRUY7I2utwPlBh5zJ-rcHm6mbh17w6e2RMgEZ2gmvKAFqtpFBbj2rCMruatNI7/exec",
//         {
//           method: "POST",
//           body: formData,
//         },
//       )
//         .then((res) => res.text())

//         .then((data) => {
//           alert("Form submitted successfully!");

//           form.reset();

//           formModal.classList.add("hidden");

//           document.body.style.overflow = "auto";

//           console.log(data);
//         })

//         .catch((err) => {
//           console.log(err);

//           alert("Something went wrong!");
//         });
//     }
//   });
// }

// // form

// // https://script.google.com/macros/s/AKfycbzZd2bVta0S0esggDv4ZD2boCcrpYwdyet7phOlHhAvV8LJcU6Wu-wCzwJLVZAAOdth/exec

// ===============================
// HERO SECTION JAVASCRIPT
// ===============================

// Elements
const hamburgerBtn = document.getElementById("mobileMenuBtn");
const hamburgerMenu = document.getElementById("mobileMenu");
const connectBtn = document.getElementById("connectBtn");

const connectOptions = document.getElementById("connectOptions");

console.log(connectBtn, connectOptions);

const planWeddingBtns = document.querySelectorAll(".plan-wedding-btn");

const formModal = document.querySelector(".form-modal");

const formContent = document.querySelector(".form-content");

const closeFormBtn = document.querySelector(".close-form");

// ===============================
// HAMBURGER MENU
// ===============================

if (hamburgerBtn && hamburgerMenu) {
  hamburgerBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Close menu when a menu item is clicked
  hamburgerMenu.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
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
    window.location.href = "/#venues";
  });
});

// ===============================
// FORM VALIDATION
// ===============================

const form = document.getElementById("planWeddingForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // ===============================
    // INPUTS
    // ===============================

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const budget = document.getElementById("budget").value;

    const weddingDate = document.getElementById("weddingDate").value;

    const guests = document.getElementById("guests").value;

    const message = document.getElementById("message").value.trim();

    // ===============================
    // ERROR ELEMENTS
    // ===============================

    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const phoneError = document.getElementById("phoneError");

    const budgetError = document.getElementById("budgetError");

    const weddingDateError = document.getElementById("weddingDateError");

    const guestsError = document.getElementById("guestsError");

    const messageError = document.getElementById("messageError");

    // ===============================
    // CLEAR PREVIOUS ERRORS
    // ===============================

    nameError.textContent = "";

    emailError.textContent = "";

    phoneError.textContent = "";

    budgetError.textContent = "";

    weddingDateError.textContent = "";

    guestsError.textContent = "";

    messageError.textContent = "";

    let isValid = true;

    // ===============================
    // NAME
    // ===============================

    if (name.length < 3) {
      nameError.textContent = "Name must be at least 3 characters";

      isValid = false;
    }

    // ===============================
    // EMAIL
    // ===============================

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      emailError.textContent = "Enter valid email address";

      isValid = false;
    }

    // ===============================
    // PHONE
    // ===============================

    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone)) {
      phoneError.textContent = "Enter valid 10 digit number";

      isValid = false;
    }

    // ===============================
    // BUDGET
    // ===============================

    if (!budget) {
      budgetError.textContent = "Please select budget";

      isValid = false;
    }

    // ===============================
    // DATE
    // ===============================

    if (!weddingDate) {
      weddingDateError.textContent = "Please select wedding date";

      isValid = false;
    }

    // ===============================
    // GUESTS
    // ===============================

    if (!guests) {
      guestsError.textContent = "Please select guest count";

      isValid = false;
    }

    // ===============================
    // MESSAGE
    // ===============================

    if (message.length < 10) {
      messageError.textContent = "Message must be at least 10 characters";

      isValid = false;
    }

    // ===============================
    // SUCCESS
    // ===============================

    if (isValid) {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("budget", budget);
      formData.append("weddingDate", weddingDate);
      formData.append("guests", guests);
      formData.append("message", message);

      fetch(
        "https://script.google.com/macros/s/AKfycbyzs0nRUY7I2utwPlBh5zJ-rcHm6mbh17w6e2RMgEZ2gmvKAFqtpFBbj2rCMruatNI7/exec",
        {
          method: "POST",
          body: formData,
        },
      )
        .then((res) => res.text())

        .then((data) => {
          console.log(data);

          form.reset();

          formModal.classList.add("hidden");

          document.body.style.overflow = "auto";

          // ✅ Redirect to Thank You page
          window.location.href = "./thankyou.html";
        })

        .catch((err) => {
          console.log(err);

          alert("Something went wrong. Please try again!");
        });
    }
  });
}
