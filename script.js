let stage = 0;
let musicStarted = false;

const bgMusic = document.getElementById("bgMusic");

const gate1 = document.getElementById("gate1");
const gate2 = document.getElementById("gate2");
const puzzleBox = document.getElementById("puzzleBox");

const cityAnswer = document.getElementById("cityAnswer");
const stageTitle = document.getElementById("stageTitle");
const question = document.getElementById("question");
const photo = document.getElementById("photo");
const answerInput = document.getElementById("answerInput");
const loveLine = document.getElementById("loveLine");
const nextBtn = document.getElementById("nextBtn");

const wrongPopup = document.getElementById("wrongPopup");
const wrongText = document.getElementById("wrongText");

const data = [
  { q:"Who said I love you first?", a:"kanab", msg:"I fell first… and harder 😌", img:"photo1.jpeg" },
  { q:"Pitbull’s name at Kanab’s unit?", a:"scout", msg:"Scout approved us before society 🐶", img:"photo2.jpeg" },
  { q:"Who shows more attitude?", a:"geetanjali", msg:"And that attitude is dangerously attractive 😏", img:"photo3.jpeg" },
  { q:"Hotel in Secunderabad?", a:"manohar hotel", msg:"Some places still remember us 🏨", img:"photo4.jpeg" },
  { q:"Hyderabad bike ride food combo?", a:"schezwan dosa and watermelon juice", msg:"Chaos, spice and love ❤️", img:"photo5.jpeg" },
  { q:"If Kanab is Itachi, Geet is?", a:"izumi", msg:"Some bonds are written in pain and love 🖤", img:"photo6.jpeg" },
  { q:"Who loves more?", a:"kanab", msg:"Final verdict. No appeals allowed 😌", img:"photo7.jpeg" }
];

function startMusic() {
  if (!musicStarted) {
    bgMusic.play().catch(()=>{});
    musicStarted = true;
  }
}

function goToGate2() {
  startMusic();
  gate1.classList.add("hidden");
  gate2.classList.remove("hidden");
}

function checkCity() {
  if (cityAnswer.value.trim().toLowerCase() === "chandigarh") {
    gate2.classList.add("hidden");
    puzzleBox.classList.remove("hidden");
    loadStage();
  } else {
    alert("Only Geetanjali knows this 😏");
  }
}

function loadStage() {
  stageTitle.innerText = `Memory ${stage + 1} / 7`;
  question.innerText = data[stage].q;
  photo.src = data[stage].img;
  answerInput.value = "";
  loveLine.classList.add("hidden");
  nextBtn.classList.add("hidden");
}

function checkAnswer() {
  if (answerInput.value.trim().toLowerCase() === data[stage].a) {
    loveLine.innerText = data[stage].msg;
    loveLine.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  } else {
    wrongText.innerHTML = `Correct answer:<br><b>${data[stage].a}</b>`;
    wrongPopup.classList.remove("hidden");
  }
}

function closeWrong() {
  wrongPopup.classList.add("hidden");
}

function nextPuzzle() {
  stage++;
  if (stage < data.length) {
    loadStage();
  } else {
    destinyCalculator();
  }
}

/* DESTINY CALCULATOR */
function destinyCalculator() {
  puzzleBox.innerHTML = `
    <h2>Destiny Calculator 🧭</h2>
    <div class="calc-box" id="calcLog">Initializing timelines...</div>
    <div class="progress"><div class="progress-fill" id="bar"></div></div>
  `;

  const log = document.getElementById("calcLog");
  const bar = document.getElementById("bar");

  const steps = [
    "Scanning universes...",
    "City match ✔",
    "Emotional sync ✔",
    "Ego clashes ✔ acceptable",
    "Distance factor ✔ irrelevant",
    "Separation attempts ❌ failed",
    "Conclusion: Bond inevitable"
  ];

  let i = 0;

  const interval = setInterval(() => {
    log.innerHTML += "<br>" + steps[i];
    bar.style.width = ((i+1)/steps.length)*100 + "%";
    i++;

    if (i === steps.length) {
      clearInterval(interval);
      setTimeout(showContract, 1200);
    }
  }, 600);
}

/* CONTRACT */
function showContract() {
  puzzleBox.innerHTML = `
    <h2>Destiny Contract 📜</h2>
    <p>
      No matter what happens,<br>
      no matter how hard destiny tries,<br><br>
      <b>I will be yours and you will be my Valentine forever.</b>
    </p>
    <p>Do you agree?</p>
    <button onclick="agree()">Yes</button>
    <button onclick="decline()">No</button>
  `;
}

function decline() {
  alert("Nice try 😌 Destiny does not accept NO.");
}

function agree() {
  document.body.innerHTML = `
    <div class="popup">
      <img src="photo9.jpeg">
      <p>
        You can rely on these shoulders forever.<br><br>
        Thanks for being in my life.<br>
        I will always love you — no matter what.
      </p>
    </div>
  `;
}
