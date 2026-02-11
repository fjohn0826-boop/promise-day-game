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
} else if (today === "2026-02-11") {
  enterTerraceMemory();
}else {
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

function enterTerraceMemory() {
  document.body.innerHTML = `
    <div class="terrace-scene">
    <div class="terrace-glow"></div>

      <div class="sky-layer"></div>
      <div class="moon"></div>
      <div class="city-line"></div>
      <div class="terrace-floor"></div>

      <img src="you_terrace.png" class="character you">
      <img src="her_terrace.png" class="character her">

      <div class="dialogue-box">
        <p id="terraceDialogue">Do you remember this night…?</p>
        <button onclick="nextTerraceLine()">...</button>
      </div>

      <div class="answer-box" id="terraceAnswerBox" style="display:none;">
  <p>What made that night special?</p>

  <div class="mcq-options">
    <button onclick="checkTerraceAnswer(1)">25/12/23</button>
    <button onclick="checkTerraceAnswer(2)">1/1/24</button>
    <button onclick="checkTerraceAnswer(3)">25/11/23</button>
  </div>

  <p id="terraceError"></p>
</div>

      <audio id="ambience" autoplay loop>
  <source src="night_ambience.mp3" type="audio/mpeg">
</audio>

<audio id="bgm" autoplay loop>
  <source src="soft_piano.mp3" type="audio/mpeg">
</audio>

    </div>
  `;setTimeout(() => {
  const ambience = document.getElementById("ambience");
  const bgm = document.getElementById("bgm");

  ambience.volume = 0.5; // night sounds
  bgm.volume = 0.25;     // soft emotional layer
}, 500);
}
function nextTerraceLine() {
  const dialogue = document.getElementById("terraceDialogue");
  const button = document.querySelector(".dialogue-box button");

  dialogue.innerText = "How well do you know about this moment…";
  button.style.display = "none";

  document.getElementById("terraceAnswerBox").style.display = "block";
}
function checkTerraceAnswer(choice) {
  const correctChoice = 2; // CHANGE THIS to 1, 2, or 3 later

 if (choice === correctChoice) {
  document.querySelector('.terrace-scene').classList.add('twinkle');
  document.querySelector('.terrace-glow').classList.add('active');

  setTimeout(() => {
    stopAllAudio();                // 🔇 stop terrace sounds
    document.querySelector('.terrace-scene').classList.add('fade-out');
  }, 2000);

  setTimeout(() => {
    enterBeachMemory();           // 🌊 go to Room 2
  }, 3500);
} else {
    document.getElementById("terraceError").innerText =
      "Hmm… look at the sky again. You’ll remember.";
  }
}
function stopAllAudio() {
  const sounds = document.querySelectorAll("audio");
  sounds.forEach(sound => {
    sound.pause();
    sound.currentTime = 0;
  });
}
function enterBeachMemory() {
  document.body.innerHTML = `
    <div class="beach-scene">

      <img src="beach_bg.png" class="beach-bg">

      <div class="beach-dialogue">
        <p id="beachDialogue">Do you remember this morning?</p>
        <button onclick="nextBeachLine()">Tell me more</button>
      </div>

      <div class="beach-answer-box" id="beachAnswerBox" style="display:none;">
        <p>What were was special here?</p>

        <div class="mcq-options">
          <button onclick="checkBeachAnswer(1)">The sunrise</button>
          <button onclick="checkBeachAnswer(2)">The waves</button>
          <button onclick="checkBeachAnswer(3)">YOU</button>
        </div>

        <p id="beachError"></p>
      </div>

      <audio id="waves" autoplay loop>
        <source src="waves.mp3" type="audio/mpeg">
      </audio>

      <audio id="morningAmbience" autoplay loop>
        <source src="morning_ambience.mp3" type="audio/mpeg">
      </audio>

    </div>
  `;

  setTimeout(() => {
    document.getElementById("waves").volume = 0.5;
    document.getElementById("morningAmbience").volume = 0.35;
  }, 500);
}
function nextBeachLine() {
  document.getElementById("beachDialogue").innerText =
    "It felt like the world was quiet… just us and the sea.";
  
  document.querySelector(".beach-dialogue button").style.display = "none";
  document.getElementById("beachAnswerBox").style.display = "block";
}
function checkBeachAnswer(choice) {
  const correctChoice = 3; // change later if needed

  if (choice === correctChoice) {
    document.querySelector('.beach-scene').classList.add('fade-to-memory');

    const waves = document.getElementById("waves");
const morning = document.getElementById("morningAmbience");

let fadeAudio = setInterval(() => {
  if (waves.volume > 0.05) waves.volume -= 0.05;
  if (morning.volume > 0.05) morning.volume -= 0.05;
}, 150);

setTimeout(() => {
  clearInterval(fadeAudio);
  stopAllAudio();
}, 2000);


    setTimeout(() => {
      enterCafeMemory(); // Room 3 (we build next)
    }, 3000);

  } else {
    document.getElementById("beachError").innerText =
      "Not quite… listen to the waves again 🌊";
  }
}
function enterCafeMemory() {
  document.body.innerHTML = `
    <div class="cafe-scene">
      <img src="cafe-bg.png" class="scene-bg">

      <div class="cafe-dialogue">
        How late did we usually go back from here?
      </div>

      <div class="cafe-answer-box">
        <button onclick="checkCafeAnswer(1)">5 PM</button>
        <button onclick="checkCafeAnswer(2)">7 PM</button>
        <button onclick="checkCafeAnswer(3)">9 PM</button>
        <div id="cafeError" style="margin-top:8px;color:#ffb3b3;"></div>
      </div>

      <audio id="cafeAmbience" src="cafe-ambience.mp3" loop></audio>
    </div>
  `;

  const cafeSound = document.getElementById("cafeAmbience");
  cafeSound.volume = 0.6;
  cafeSound.play();
}
function checkCafeAnswer(choice) {
  const correctChoice = 2; // 7 PM

  if (choice === correctChoice) {
    const cafeSound = document.getElementById("cafeAmbience");

    let fadeAudio = setInterval(() => {
      if (cafeSound.volume > 0.05) cafeSound.volume -= 0.05;
    }, 150);

    document.querySelector('.cafe-scene').classList.add('fade-to-evening');

    setTimeout(() => {
      clearInterval(fadeAudio);
      cafeSound.pause();
      enterFinalRoom(); // Penultimate room
    }, 3000);

  } else {
    document.getElementById("cafeError").innerText =
      "Nooo… remember how dark it used to get when we left 🌆";
  }
}
/* ================= FINAL SCENE SETUP ================= */

function enterFinalRoom() {
  document.body.innerHTML = `
    <div class="final-room">

      <img src="final_room_bg.png" class="final-bg blurred" id="finalBg">

      <img src="heart.png" class="heart" id="heart">

      <img src="envelope.png" class="envelope hidden" id="envelope">

      <audio id="finalAmbience" autoplay loop>
        <source src="final_ambience.mp3" type="audio/mpeg">
      </audio>

    </div>
  `;

  // 🔊 Ensure audio starts (browser safety)
  const finalAudio = document.getElementById("finalAmbience");
  finalAudio.volume = 0.6;
  finalAudio.play().catch(() => {});

  // ❤️ HEART CLICK
  document.getElementById("heart").addEventListener("click", () => {
    document.getElementById("heart").style.opacity = "0";
    document.getElementById("finalBg").classList.remove("blurred");
    document.getElementById("envelope").classList.remove("hidden");
  });

  // 📩 CREATE LETTER IMAGE (THIS WAS IN WRONG PLACE BEFORE)
  const letterImg = document.createElement("img");
  letterImg.src = "letter.png";
  letterImg.className = "final-letter";
  letterImg.id = "finalLetter";
  document.body.appendChild(letterImg);

  // 📩 ENVELOPE CLICK → SHOW LETTER
  document.getElementById("envelope").addEventListener("click", () => {
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("finalLetter");

    envelope.style.opacity = "0";
    envelope.style.pointerEvents = "none";

    setTimeout(() => {
      letter.classList.add("show");
    }, 500);
  });
}

