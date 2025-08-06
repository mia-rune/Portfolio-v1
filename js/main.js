const closeBtn = document.getElementById('rBtn');
const dockIcons = document.querySelectorAll(".dockIcon");
const windowEl = document.getElementById('window');
const header = document.getElementById('windowHeader');
const toggleBtn = document.getElementById("toggle")
const flipCard = document.getElementById('flipCard');
const techBtn = document.getElementById('techBtn');
const othersBtn = document.getElementById('othersBtn');
const slides = document.querySelectorAll('.mySlides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

const closeSound = new Audio("assets/sounds/sound-3.mp3");
const openSound = new Audio("assets/sounds/sound-1.mp3");
const toggleSound = new Audio("assets/sounds/sound-14.mp3");
const slideSound = new Audio("assets/sounds/short-ui-sound.mp3");

let isDragging = false;
let offsetX, offsetY;
let hoveringSlide = null

let isToTarget = true;
let interval;
let frame = 0;
let slideIndex = 1;

const windowTitle = document.getElementById("windowTitle");
const sections = ["home", "profile", "projects", "skills", "contact"];
const sectionElements = {
  home: document.getElementById("homeSection"),
  profile: document.getElementById("profileSection"),
  projects: document.getElementById("projectsSection"),
  skills: document.getElementById("skillSection"),
  contact: document.getElementById("contactSection"),
};


// ---- CAROUSEL ----
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex - 1].style.display = "block";
}

prev.addEventListener("click", () => {
  plusSlides(-1);
  slideSound.play();
});
next.addEventListener("click", () => {
  plusSlides(1)
  slideSound.play()
});

// ---- hover au dessus de chaque slide ----
slides.forEach(slide => {
  slide.addEventListener('mouseenter', () => {
    if (hoveringSlide) {
      hoveringSlide.classList.remove('hovering');
    }
    slide.classList.add('hovering');
    hoveringSlide = slide;
  });

  slide.addEventListener('mouseleave', () => {
    slide.classList.remove('hovering');
    hoveringSlide = null;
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
function startScrambleCycle() {
  const from = isToTarget ? "Maurine" : "Mia_rune";
  const to = isToTarget ? "Mia_rune" : "Maurine";
  scramble(from, to);
  isToTarget = !isToTarget;
}

function scramble(from, to) {
  const chars = "maurine_";
  const nameElement = document.getElementById("scramble");
  let output = "";
  let queue = [];
  frame = 0;
  for (let i = 0; i < to.length; i++) {
    const fromChar = from[i] || "";
    const toChar = to[i] || "";
    const start = Math.floor(Math.random() * 40);
    const end = start + Math.floor(Math.random() * 40);
    queue.push({ fromChar, toChar, start, end, char: "" });
  }
  cancelAnimationFrame(interval);
  function update() {
    output = "";
    let complete = 0;
    queue.forEach((item) => {
      if (frame >= item.end) {
        output += item.toChar;
        complete++;
      } else if (frame >= item.start) {
        if (!item.char || Math.random() < 0.30) {
          item.char = chars[Math.floor(Math.random() * chars.length)];
        }
        output += `<span class="glitch">${item.char}</span>`;
      } else {
        output += item.fromChar;
      }
    });
    nameElement.innerHTML = output;
    if (complete < queue.length) {
      interval = requestAnimationFrame(update);
    } else {
      setTimeout(startScrambleCycle, 1500);
    }
    frame++;
  }
  update();
}
startScrambleCycle();
