// const indoorData = [
//   { title: "Ballroom", img: "./assets/Venues/ballroom.jpg", route: "/about.html" },
//   { title: "Ashem Vohu", img: "./assets/Venues/ashem-vohu.png", route: "/#" },
//   { title: "Mazda", img: "./assets/Venues/mazda.png", route: "/#" },
//   { title: "P18", img: "./assets/Venues/p18.png", route: "/#" },
//   { title: "Parvanda Tarosh", img: "./assets/Venues/parvanda-taronish.png", route: "/#" },
//   { title: "Maratha Banquet", img: "./assets/Venues/maratha-banquet.jpg", route: "/#" },
// ];

// const outdoorData = [
//   { title: "Ballroom Lawn", img: "./assets/Venues/ballroom-lawn.png", route: "/about" },
//   { title: "Della Gallery Lawn", img: "./assets/Venues/della-gallery-lawn.png", route: "/#" },
//   { title: "Garden Villa Lawn", img: "./assets/Venues/garden-villa-lawn.png", route: "/#" },
//   { title: "P18 Lawn", img: "./assets/Venues/p18-Lawn.jpg", route: "/#" },
//   { title: "PNF Lawn", img: "./assets/Venues/pnf-lawn.jpg", route: "/#" },
// ];

// let activeTab = "indoor";
// let index = 0;

// const venueImage = document.getElementById("venueImage");
// const venueTitle = document.getElementById("venueTitle");
// const venueType = document.getElementById("venueType");
// const venueLink = document.getElementById("venueLink");

// const indoorBtn = document.getElementById("indoorBtn");
// const outdoorBtn = document.getElementById("outdoorBtn");

// const prevBtn = document.getElementById("prevBtn");
// const nextBtn = document.getElementById("nextBtn");

// const dotsContainer = document.getElementById("dotsContainer");

// function getData() {
//   return activeTab === "indoor" ? indoorData : outdoorData;
// }

// function updateSlider() {
//   const data = getData();
//   const currentItem = data[index];

//   venueImage.src = currentItem.img;
//   venueImage.alt = currentItem.title;

//   venueTitle.textContent = currentItem.title;
//   venueType.textContent = activeTab;

//   venueLink.href = currentItem.route;

//   renderDots();
// }

// function renderDots() {
//   const data = getData();

//   dotsContainer.innerHTML = "";

//   data.forEach((_, i) => {
//     const dot = document.createElement("span");

//     dot.className = `w-2 h-2 rounded-full ${
//       i === index ? "bg-white" : "bg-white/50"
//     }`;

//     dotsContainer.appendChild(dot);
//   });
// }

// function nextSlide() {
//   const data = getData();

//   index = (index + 1) % data.length;

//   updateSlider();
// }

// function prevSlide() {
//   const data = getData();

//   index = (index - 1 + data.length) % data.length;

//   updateSlider();
// }

// indoorBtn.addEventListener("click", () => {
//   activeTab = "indoor";
//   index = 0;

//   indoorBtn.classList.add("gradient-bg", "text-white");
//   indoorBtn.classList.remove("border-[#C9A14A]", "gradient-text");

//   outdoorBtn.classList.remove("gradient-bg", "text-white");
//   outdoorBtn.classList.add("border-[#C9A14A]", "gradient-text");

//   updateSlider();
// });

// outdoorBtn.addEventListener("click", () => {
//   activeTab = "outdoor";
//   index = 0;

//   outdoorBtn.classList.add("gradient-bg", "text-white");
//   outdoorBtn.classList.remove("border-[#C9A14A]", "gradient-text");

//   indoorBtn.classList.remove("gradient-bg", "text-white");
//   indoorBtn.classList.add("border-[#C9A14A]", "gradient-text");

//   updateSlider();
// });

// nextBtn.addEventListener("click", nextSlide);
// prevBtn.addEventListener("click", prevSlide);

// updateSlider();


// ===============================
// STATE
// ===============================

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

const dotsContainer = document.getElementById(
  "dotsContainer"
);

// ===============================
// GET FILTERED DATA
// ===============================

function getData() {
  return venues.filter(
    (venue) => venue.type === activeTab
  );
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
      ${
        i === index
          ? "bg-white"
          : "bg-white/50"
      }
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

  indoorBtn.classList.add(
    "gradient-bg",
    "text-white"
  );

  indoorBtn.classList.remove(
    "border-[#C9A14A]",
    "gradient-text"
  );

  outdoorBtn.classList.remove(
    "gradient-bg",
    "text-white"
  );

  outdoorBtn.classList.add(
    "border-[#C9A14A]",
    "gradient-text"
  );

  updateSlider();
});

// ===============================
// OUTDOOR TAB
// ===============================

outdoorBtn.addEventListener("click", () => {
  activeTab = "outdoor";

  index = 0;

  outdoorBtn.classList.add(
    "gradient-bg",
    "text-white"
  );

  outdoorBtn.classList.remove(
    "border-[#C9A14A]",
    "gradient-text"
  );

  indoorBtn.classList.remove(
    "gradient-bg",
    "text-white"
  );

  indoorBtn.classList.add(
    "border-[#C9A14A]",
    "gradient-text"
  );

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