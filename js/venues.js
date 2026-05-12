const indoorData = [
  { title: "Ballroom", img: "./ballroom.jpg", route: "/#" },
  { title: "Ashem Vohu", img: "./ashem-vohu.png", route: "/#" },
  { title: "Mazda", img: "./mazda.png", route: "/#" },
  { title: "P18", img: "./p18.png", route: "/#" },
  { title: "Parvanda Tarosh", img: "./parvanda-taronish.png", route: "/#" },
  { title: "Maratha Banquet", img: "./maratha-banquet.jpg", route: "/#" },
];

const outdoorData = [
  { title: "Ballroom Lawn", img: "./ballroom-lawn.png", route: "/about" },
  { title: "Della Gallery Lawn", img: "./della-gallery-lawn.png", route: "/#" },
  { title: "Garden Villa Lawn", img: "./garden-villa-lawn.png", route: "/#" },
  { title: "P18 Lawn", img: "./p18-Lawn.jpg", route: "/#" },
  { title: "PNF Lawn", img: "./pnf-lawn.jpg", route: "/#" },
];

let activeTab = "indoor";
let index = 0;

const venueImage = document.getElementById("venueImage");
const venueTitle = document.getElementById("venueTitle");
const venueType = document.getElementById("venueType");
const venueLink = document.getElementById("venueLink");

const indoorBtn = document.getElementById("indoorBtn");
const outdoorBtn = document.getElementById("outdoorBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const dotsContainer = document.getElementById("dotsContainer");

function getData() {
  return activeTab === "indoor" ? indoorData : outdoorData;
}

function updateSlider() {
  const data = getData();
  const currentItem = data[index];

  venueImage.src = currentItem.img;
  venueImage.alt = currentItem.title;

  venueTitle.textContent = currentItem.title;
  venueType.textContent = activeTab;

  venueLink.href = currentItem.route;

  renderDots();
}

function renderDots() {
  const data = getData();

  dotsContainer.innerHTML = "";

  data.forEach((_, i) => {
    const dot = document.createElement("span");

    dot.className = `w-2 h-2 rounded-full ${
      i === index ? "bg-white" : "bg-white/50"
    }`;

    dotsContainer.appendChild(dot);
  });
}

function nextSlide() {
  const data = getData();

  index = (index + 1) % data.length;

  updateSlider();
}

function prevSlide() {
  const data = getData();

  index = (index - 1 + data.length) % data.length;

  updateSlider();
}

indoorBtn.addEventListener("click", () => {
  activeTab = "indoor";
  index = 0;

  indoorBtn.classList.add("bg-[#C9A14A]", "text-white");
  indoorBtn.classList.remove("border-[#C9A14A]", "text-[#C9A14A]");

  outdoorBtn.classList.remove("bg-[#C9A14A]", "text-white");
  outdoorBtn.classList.add("border-[#C9A14A]", "text-[#C9A14A]");

  updateSlider();
});

outdoorBtn.addEventListener("click", () => {
  activeTab = "outdoor";
  index = 0;

  outdoorBtn.classList.add("bg-[#C9A14A]", "text-white");
  outdoorBtn.classList.remove("border-[#C9A14A]", "text-[#C9A14A]");

  indoorBtn.classList.remove("bg-[#C9A14A]", "text-white");
  indoorBtn.classList.add("border-[#C9A14A]", "text-[#C9A14A]");

  updateSlider();
});

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

updateSlider();
