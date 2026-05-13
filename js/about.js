// js/about.js

// ===============================
// GET URL PARAM
// ===============================

const params = new URLSearchParams(window.location.search);

const venueId = params.get("id");

// ===============================
// FIND VENUE
// ===============================

const venue = venues.find((item) => item.id === venueId);
console.log(venues)

// ===============================
// FALLBACK
// ===============================

if (!venue) {
  window.location.href = "index.html";
}

// ===============================
// ELEMENTS
// ===============================

const heroImage = document.getElementById("heroImage");

const breadcrumb = document.getElementById("breadcrumb");

const venueType = document.getElementById("venueType");

const venueTitle = document.getElementById("venueTitle");

const venueDescription = document.getElementById(
  "venueDescription"
);

const venueLocation = document.getElementById(
  "venueLocation"
);

const venueContact = document.getElementById(
  "venueContact"
);

const capacityContainer = document.getElementById(
  "capacityContainer"
);

const idealForContainer = document.getElementById(
  "idealForContainer"
);

const galleryContainer = document.getElementById(
  "galleryContainer"
);

// ===============================
// HERO SECTION
// ===============================

heroImage.src = venue.heroImage;

heroImage.alt = venue.title;

breadcrumb.innerHTML = `Home &gt; ${venue.title}`;

venueType.textContent = venue.type;

venueTitle.textContent = venue.title;

venueDescription.textContent = venue.description;

venueLocation.textContent = venue.location;

venueContact.textContent = venue.contact;

// ===============================
// CAPACITY
// ===============================

capacityContainer.innerHTML = "";

venue.capacity.forEach((item) => {
  capacityContainer.innerHTML += `
    
    <div class="flex gap-3 items-center">
      
      <img
        src="${item.icon}"
        class="w-4 h-4"
        alt=""
      />

      <span>${item.text}</span>

    </div>
    
  `;
});

// ===============================
// IDEAL FOR
// ===============================

idealForContainer.innerHTML = "";

venue.idealFor.forEach((item) => {
  idealForContainer.innerHTML += `
    
    <div class="flex gap-3 items-center">
      
      <img
        src="${item.icon}"
        class="w-4 h-4"
        alt=""
      />

      <span>${item.text}</span>

    </div>
    
  `;
});

// ===============================
// GALLERY
// ===============================

galleryContainer.innerHTML = "";

venue.gallery.forEach((img, index) => {
  if (index === 0) {
    galleryContainer.innerHTML += `
      
      <div class="col-span-2 row-span-2 max-md:col-span-4">
        
        <img
          src="${img}"
          class="w-full h-full object-cover"
          alt=""
        />
      
      </div>
      
    `;
  } else {
    galleryContainer.innerHTML += `
      
      <div class="col-span-1 row-span-1 max-md:col-span-2">
        
        <img
          src="${img}"
          class="w-full h-full object-cover"
          alt=""
        />
      
      </div>
      
    `;
  }
});

// ===============================
// PAGE TITLE
// ===============================

document.title = `${venue.title} | Della Weddings`;