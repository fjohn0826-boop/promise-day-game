const todayTheme = "roseDay";
const themes = {
roseDay: {
  background: "#f6ebe7",
  card: "#fff5f2",
  text: "#5a2e2e",
  notePrimary: `
    Some days don’t need big gestures.
    Just a quiet reminder
    that you are thought of,
    gently, and often.
  `,
  noteSecondary: `
    Not loudly.
    Not to impress.
    Just… sincerely.
  `
}
};
function enterHome() {
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (password === "home") {
  // Get today in YYYY-MM-DD
const today = new Date().toISOString().slice(0, 10);

// Decide what “final room” will be based on day
if (today === "2026-02-07") {
  // Rose Day (today)
  const theme = themes[todayTheme];
  document.body.style.background = theme.background;
  document.body.innerHTML = `
    <div class="room">
      <div 
        class="note" 
        style="background:${theme.card}; color:${theme.text};"
        onclick="revealMore()"
        id="note"
      >
        ${theme.notePrimary}
      </div>
    </div>
  `;
} else if (today === "2026-02-08") {
  // Propose Day (tomorrow) → render ticket room instead of note
  enterTicketRoom(); // we will create this next
} else {
  // fallback
  const theme = themes[todayTheme];
  document.body.style.background = theme.background;
  document.body.innerHTML = `
    <div class="room">
      <div 
        class="note" 
        style="background:${theme.card}; color:${theme.text};"
        onclick="revealMore()"
        id="note"
      >
        ${theme.notePrimary}
      </div>
    </div>
  `;
}
}
 else {
    error.textContent = "That doesn’t feel right.";
  }
}
function revealMore() {
  const theme = themes[todayTheme];
  const note = document.getElementById("note");

  note.innerHTML = `
    ${theme.notePrimary}
    <br><br>
    ${theme.noteSecondary}
    <br><br>
    <button class="enter-room" onclick="enterRoseRoom()">
      There’s something for you
    </button>
  `;
}
function enterRoseRoom() {
  document.body.innerHTML = `
    <div class="rose-room">
  <div class="petals"></div>
  
      <div class="rose-card">
        <img src="rose.png" alt="A bouquet of roses" />
        <p>
          This is how I imagine giving them to you.
          No rush. No crowd. Just us.
        </p>
      </div>

      <audio autoplay loop volume="0.3">
        <source src="warm.mp3" type="audio/mpeg">
      </audio>
    </div>
  `;
    const petalContainer = document.querySelector('.petals');

  for (let i = 0; i < 26; i++) {
  const petal = document.createElement('div');
  petal.classList.add('petal');

  // Depth layers
  const depth = Math.random();

  if (depth < 0.33) {
    // background
    petal.style.width = '10px';
    petal.style.height = '10px';
    petal.style.opacity = '0.35';
    petal.style.animationDuration = 16 + Math.random() * 6 + 's';
  } else if (depth < 0.66) {
    // mid
    petal.style.width = '16px';
    petal.style.height = '16px';
    petal.style.opacity = '0.6';
    petal.style.animationDuration = 12 + Math.random() * 5 + 's';
  } else {
    // foreground
    petal.style.width = '22px';
    petal.style.height = '22px';
    petal.style.opacity = '0.8';
    petal.style.animationDuration = 9 + Math.random() * 4 + 's';
  }

  // Side-weighted placement (more petals on sides)
  const sideBias = Math.random() < 0.5
    ? Math.random() * 25
    : 75 + Math.random() * 25;

  petal.style.left = sideBias + 'vw';
  petal.style.animationDelay = Math.random() * 8 + 's';

  petalContainer.appendChild(petal);
}
}
function enterTicketRoom() {
  document.body.style.background = "#f0e2d0";

  document.body.innerHTML = `
    <div class="ticket-room">
      <div class="room-background">
        <img src="ticket_room_bg.png" class="room-bg">
        <img src="ticket.png" class="ticket" id="ticket">
        <p class="instruction">A little journey awaits you…</p>
      </div>

      <audio autoplay loop>
        <source src="soft_wind.mp3">
      </audio>
    </div>
  `;

  const ticket = document.getElementById("ticket");

  ticket.addEventListener("mouseenter", () => {
    ticket.style.transform = "translateY(-10px) rotate(-2deg)";
  });

  ticket.addEventListener("mouseleave", () => {
    ticket.style.transform = "translateY(0) rotate(0)";
  });

  ticket.addEventListener("click", () => {
    ticket.style.transition = "all 1s ease";
    ticket.style.transform = "translateY(-500px) rotate(10deg) scale(0.5)";
    ticket.style.opacity = "0";

    setTimeout(enterMapJourney, 1200);
  });
}
function enterMapJourney() {
  document.body.innerHTML = `
    <div class="map-journey-room">
      <img src="map_journey_bg.png" class="map-bg">

      <svg class="journey-path" width="100%" height="100%">
        <path id="route"
          d="M180,180 C220,220 300,280 380,320 S500,400 600,460 S720,540 820,600 S900,650 950,700"
          stroke="#FFD700"
          stroke-width="4"
          fill="none"
          stroke-dasharray="1000"
          stroke-dashoffset="1000"/>
      </svg>

      <p class="instruction">Watch our journey…</p>

      <audio autoplay loop>
        <source src="train_sound.mp3">
      </audio>
    </div>
  `;

  const route = document.getElementById("route");
  route.style.filter = "drop-shadow(0 0 12px #FFD700)";
  route.style.strokeLinecap = "round";

  let offset = 1000;

  const draw = setInterval(() => {
    offset -= 5;
    route.style.strokeDashoffset = offset;

    if (offset <= 0) {
      clearInterval(draw);
      document
        .querySelector(".map-journey-room")
        .addEventListener("click", enterArrivalRoom);
    }
  }, 16);

  // Train light
  const svg = document.querySelector(".journey-path");
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");

  dot.setAttribute("r", "6");
  dot.setAttribute("fill", "#FFD700");
  dot.style.filter = "drop-shadow(0 0 10px #FFD700)";
  svg.appendChild(dot);

  let progress = 0;
  const length = route.getTotalLength();

  function moveTrain() {
    progress += 3;
    if (progress <= length) {
      const point = route.getPointAtLength(progress);
      dot.setAttribute("cx", point.x);
      dot.setAttribute("cy", point.y);
      requestAnimationFrame(moveTrain);
    }
  }

  moveTrain();
}
function enterArrivalRoom() {
  document.body.innerHTML = `
    <div class="arrival-room">
      <p class="arrival-text">
        You’re here.<br><br>
        Take a moment.
      </p>

      <button class="arrival-button">Step closer</button>
    </div>
  `;

  document
    .querySelector(".arrival-button")
    .addEventListener("click", enterFinalProposalRoom);
}
function enterFinalProposalRoom() {
  document.body.innerHTML = `
     <div class="final-room">

      <!-- Background -->
      <img src="final_bg.png" class="final-bg" />

      <!-- Characters -->
      <img src="character1.png" class="character left" />
      <!-- Right character container -->
<div class="character-right-container">
  <img src="character2.png" class="character right" />
  <div class="rose-hitbox" onclick="revealMessage()"></div>
</div>

      <!-- Message cloud (HIDDEN INITIALLY) -->
      <div class="message-cloud" id="messageCloud">
        <p>
          Hello Baby Du.<br><br>
          If this feels right to you,<br>
          I’d like us to choose each other.
        </p>
      </div>

      <!-- Sounds -->
      <audio autoplay loop>
        <source src="waves_final.mp3" type="audio/mpeg">
      </audio>

      <audio autoplay loop>
        <source src="guitar_soft.mp3" type="audio/mpeg">
      </audio>

    </div>
  `;
}
function revealMessage() {
  const cloud = document.getElementById("messageCloud");
  if (cloud) {
    cloud.classList.add("show");
  }
}
