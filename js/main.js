const closeBtn = document.getElementById('rBtn');
const dockIcons = document.querySelectorAll(".dockIcon");
const windowEl = document.getElementById('window');
const header = document.getElementById('windowHeader');
const toggleBtn = document.getElementById("toggle")
const flipCard = document.getElementById('flipCard');
const techBtn = document.getElementById('techBtn');
const othersBtn = document.getElementById('othersBtn');
const swiperButtons = document.querySelectorAll('.swiper-button-next, .swiper-button-prev');

const closeSound = new Audio("assets/sounds/sound-3.mp3");
const openSound = new Audio("assets/sounds/sound-1.mp3");
const toggleSound = new Audio("assets/sounds/sound-14.mp3");
const slideSound = new Audio("assets/sounds/short-ui-sound.mp3");

let isDragging = false;
let offsetX, offsetY;

const windowTitle = document.getElementById("windowTitle");
const sections = ["home", "profile", "projects", "skills", "contact"];
const sectionElements = {
  home: document.getElementById("homeSection"),
  profile: document.getElementById("profileSection"),
  projects: document.getElementById("projectsSection"),
  skills: document.getElementById("skillSection"),
  contact: document.getElementById("contactSection"),
};

//SWIPER
const swiper = new Swiper('.mySwiper', {
  // Paramètres de base
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,

  // Boutons de navigation
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Effets
  effect: 'slide', // 'fade', 'cube', 'coverflow', 'flip'

  // Responsive
  breakpoints: {
    640: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
  },
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') {
    swiper.slidePrev();
  } else if (e.key === 'ArrowRight') {
    swiper.slideNext();
  }
});

swiperButtons.forEach(button => {
    button.addEventListener('click', () => {
        slideSound.play();
    });
});

// ---- FLIP CARD ----
function showTech() {
  flipCard.classList.remove('flipped');
  techBtn.classList.add('active');
  othersBtn.classList.remove('active');
  toggleSound.play()
}

function showOthers() {
  flipCard.classList.add('flipped');
  othersBtn.classList.add('active');
  techBtn.classList.remove('active');
  toggleSound.play()
}

techBtn.addEventListener('click', showTech);
othersBtn.addEventListener('click', showOthers);

// ---- TOGGLE LANGUAGE BTN -----
toggleBtn.addEventListener("click", () => {
  toggleSound.play()
})


// ---- DRAG WINDOW ----
header.addEventListener("mousedown", (e) => {
  e.preventDefault();
  isDragging = true;
  offsetX = e.clientX - windowEl.offsetLeft;
  offsetY = e.clientY - windowEl.offsetTop;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    windowEl.style.left = e.clientX - offsetX + "px";
    windowEl.style.top = e.clientY - offsetY + "px";
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});


// ---- OPEN WINDOW + ACTIVE ICON ----
dockIcons.forEach((icon, index) => {
  icon.addEventListener("click", () => {
    dockIcons.forEach(btn => btn.classList.remove("active"));
    icon.classList.add("active");
    windowEl.classList.remove("hidden");
    openSound.play();
    const target = sections[index];
    windowTitle.textContent = target
    Object.entries(sectionElements).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== target);
    });
  });
});


// ---- CLOSE WINDOW ----
closeBtn.addEventListener("click", () => {
  windowEl.classList.add('hidden')
  dockIcons.forEach((btn) => btn.classList.remove("active"));
  closeSound.play();
})


// ---- SCRAMBLE TEXT ----
new TypeIt("#scramble", {
  strings: ["aurine_", "ia_rune"],
  speed: 80,
  breakLines: false,
  loop: true,
  loopDelay: 1500,
  deleteSpeed: 50,
  cursor: false,
})
.go();
