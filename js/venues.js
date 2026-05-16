// // ===============================
// // STATE
// // ===============================

// let activeTab = "indoor";

// let index = 0;

// // ===============================
// // ELEMENTS
// // ===============================

// const venueImage = document.getElementById("venueImage");

// const venueTitle = document.getElementById("venueTitle");

// const venueType = document.getElementById("venueType");

// const venueLink = document.getElementById("venueLink");

// const indoorBtn = document.getElementById("indoorBtn");

// const outdoorBtn = document.getElementById("outdoorBtn");

// const prevBtn = document.getElementById("prevBtn");

// const nextBtn = document.getElementById("nextBtn");

// const dotsContainer = document.getElementById(
//   "dotsContainer"
// );

// // ===============================
// // GET FILTERED DATA
// // ===============================

// function getData() {
//   return venues.filter(
//     (venue) => venue.type === activeTab
//   );
// }

// // ===============================
// // UPDATE SLIDER
// // ===============================

// function updateSlider() {
//   const data = getData();

//   const currentItem = data[index];

//   // Image
//   venueImage.src = currentItem.heroImage;

//   venueImage.alt = currentItem.title;

//   // Text
//   venueTitle.textContent = currentItem.title;

//   venueType.textContent = currentItem.type;

//   // Dynamic Link
//   venueLink.href = `./about.html?id=${currentItem.id}`;

//   // Dots
//   renderDots();
// }

// // ===============================
// // DOTS
// // ===============================

// function renderDots() {
//   const data = getData();

//   dotsContainer.innerHTML = "";

//   data.forEach((_, i) => {
//     const dot = document.createElement("span");

//     dot.className = `
//       w-2
//       h-2
//       rounded-full
//       transition-all
//       ${
//         i === index
//           ? "bg-white"
//           : "bg-white/50"
//       }
//     `;

//     dotsContainer.appendChild(dot);
//   });
// }

// // ===============================
// // NEXT
// // ===============================

// function nextSlide() {
//   const data = getData();

//   index = (index + 1) % data.length;

//   updateSlider();
// }

// // ===============================
// // PREV
// // ===============================

// function prevSlide() {
//   const data = getData();

//   index = (index - 1 + data.length) % data.length;

//   updateSlider();
// }

// // ===============================
// // INDOOR TAB
// // ===============================

// indoorBtn.addEventListener("click", () => {
//   activeTab = "indoor";

//   index = 0;

//   indoorBtn.classList.add(
//     "gradient-bg",
//     "text-white"
//   );

//   indoorBtn.classList.remove(
//     "border-[#C9A14A]",
//     "gradient-text"
//   );

//   outdoorBtn.classList.remove(
//     "gradient-bg",
//     "text-white"
//   );

//   outdoorBtn.classList.add(
//     "border-[#C9A14A]",
//     "gradient-text"
//   );

//   updateSlider();
// });

// // ===============================
// // OUTDOOR TAB
// // ===============================

// outdoorBtn.addEventListener("click", () => {
//   activeTab = "outdoor";

//   index = 0;

//   outdoorBtn.classList.add(
//     "gradient-bg",
//     "text-white"
//   );

//   outdoorBtn.classList.remove(
//     "border-[#C9A14A]",
//     "gradient-text"
//   );

//   indoorBtn.classList.remove(
//     "gradient-bg",
//     "text-white"
//   );

//   indoorBtn.classList.add(
//     "border-[#C9A14A]",
//     "gradient-text"
//   );

//   updateSlider();
// });

// // ===============================
// // BUTTON EVENTS
// // ===============================

// nextBtn.addEventListener("click", nextSlide);

// prevBtn.addEventListener("click", prevSlide);

// // ===============================
// // INITIAL LOAD
// // ===============================

// updateSlider();

let activeTab = "indoor";

let index = 0;

// ===============================
// ELEMENTS
// ===============================

const venueImage = document.getElementById("venueImage");

const venueTitle = document.getElementById("venueTitle");

const venueType = document.getElementById("venueType");

const venueLink = document.getElementById("venueLink");

const indoorBtn = document.getElementById("indoorBtn");

const outdoorBtn = document.getElementById("outdoorBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const dotsContainer = document.getElementById("dotsContainer");

// ===============================
// GET FILTERED DATA
// ===============================

function getData() {
  return venues.filter((venue) => venue.type === activeTab);
}

// ===============================
// UPDATE SLIDER
// ===============================

function updateSlider() {
  const data = getData();

  const currentItem = data[index];

  // Image
  venueImage.src = currentItem.heroImage;

  venueImage.alt = currentItem.title;

  // Text
  venueTitle.textContent = currentItem.title;

  venueType.textContent = currentItem.type;

  // Dynamic Link
  venueLink.href = `./about.html?id=${currentItem.id}`;

  // Dots
  renderDots();
}

// ===============================
// DOTS
// ===============================

function renderDots() {
  const data = getData();

  dotsContainer.innerHTML = "";

  data.forEach((_, i) => {
    const dot = document.createElement("span");

    dot.className = `
      w-2 
      h-2 
      rounded-full 
      transition-all
      ${i === index ? "bg-white" : "bg-white/50"}
    `;

    dotsContainer.appendChild(dot);
  });
}

// ===============================
// NEXT
// ===============================

function nextSlide() {
  const data = getData();

  index = (index + 1) % data.length;

  updateSlider();
}

// ===============================
// PREV
// ===============================

function prevSlide() {
  const data = getData();

  index = (index - 1 + data.length) % data.length;

  updateSlider();
}

// ===============================
// INDOOR TAB
// ===============================

indoorBtn.addEventListener("click", () => {
  activeTab = "indoor";

  index = 0;

  indoorBtn.classList.add("gradient-bg", "text-black");

  indoorBtn.classList.remove("border-[#C9A14A]", "gradient-text");

  outdoorBtn.classList.remove("gradient-bg", "text-black");

  outdoorBtn.classList.add("border-[#C9A14A]", "gradient-text");

  updateSlider();
});

// ===============================
// OUTDOOR TAB
// ===============================

outdoorBtn.addEventListener("click", () => {
  activeTab = "outdoor";

  index = 0;

  outdoorBtn.classList.add("gradient-bg", "text-black");

  outdoorBtn.classList.remove("border-[#C9A14A]", "gradient-text");

  indoorBtn.classList.remove("gradient-bg", "text-black");

  indoorBtn.classList.add("border-[#C9A14A]", "gradient-text");

  updateSlider();
});

// ===============================
// BUTTON EVENTS
// ===============================

nextBtn.addEventListener("click", nextSlide);

prevBtn.addEventListener("click", prevSlide);

// ===============================
// INITIAL LOAD
// ===============================

updateSlider();
