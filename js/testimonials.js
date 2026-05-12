const videoCards = document.querySelectorAll(".video-card");

const videoPopup = document.getElementById("videoPopup");
const popupVideo = document.getElementById("popupVideo");
const closePopupBtn = document.getElementById("closePopup");

function openPopup(videoSrc) {
  popupVideo.src = videoSrc;

  videoPopup.classList.remove("hidden");
  videoPopup.classList.add("flex");
}

function closePopup() {
  popupVideo.pause();

  popupVideo.src = "";

  videoPopup.classList.add("hidden");
  videoPopup.classList.remove("flex");
}

videoCards.forEach((card) => {
  card.addEventListener("click", () => {
    const videoSrc = card.getAttribute("data-video");

    openPopup(videoSrc);
  });
});

closePopupBtn.addEventListener("click", closePopup);

videoPopup.addEventListener("click", (e) => {
  if (e.target === videoPopup) {
    closePopup();
  }
});
