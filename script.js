// 0. Populate Wikimedia Images & External Links Safely
const commonsBase = ["https://commons.", "wikimedia.org/wiki/", "Special:FilePath/"].join("");
const nasaImg = document.getElementById("nasaImg");
const sanJuanImg = document.getElementById("sanJuanImg");
const mayaguezImg = document.getElementById("mayaguezImg");

if (nasaImg) nasaImg.src = commonsBase + "Power_outage_in_Puerto_Rico_after_Hurricane_Maria.png";
if (sanJuanImg) sanJuanImg.src = commonsBase + "Puerto_Rico_after_Hurricane_Maria_(36562046253).jpg";
if (mayaguezImg) mayaguezImg.src = commonsBase + "Hurricane_Maria_damages_in_El_Man%C3%AD,_Sabanetas,_Mayag%C3%BCez,_Puerto_Rico.jpg";

const gwuLink = document.getElementById("gwuLink");
const pewLink = document.getElementById("pewLink");
const nasaLink = document.getElementById("nasaLink");

if (gwuLink) gwuLink.href = ["https://publichealth.", "gwu.edu/"].join("");
if (pewLink) pewLink.href = ["https://www.", "pewresearch.org/"].join("");
if (nasaLink) nasaLink.href = ["https://earthobservatory.", "nasa.gov/"].join("");

// 1. Tabbed Research Explorer Logic
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabContents.forEach((content) => content.classList.remove("active"));

    button.classList.add("active");
    const targetId = button.getAttribute("data-tab");
    const targetEl = document.getElementById(targetId);
    if (targetEl) targetEl.classList.add("active");
  });
});

// 2. Interactive Recovery & Impact Timeline Slider Logic
const impactSlider = document.getElementById("impactSlider");
const sliderLabel = document.getElementById("sliderLabel");
const scenarioBox = document.getElementById("scenarioBox");

const stages = {
  1: {
    label: "Stage 1: September 2017 (Immediate Landfall)",
    title: "Stage 1: Category 4 Landfall & Total Grid Collapse",
    text: "On September 20, 2017, Hurricane Maria struck Puerto Rico with 155+ mph winds, wiping out 100% of the island's power grid, destroying cell towers, and cutting off clean water and road access for 3.4 million residents."
  },
  2: {
    label: "Stage 2: Six Months Later (Feb 2018)",
    title: "Stage 2: Six Months Later — The Hidden Human Toll",
    text: "By February 2018, hundreds of thousands of Puerto Ricans still lacked electricity. GWU public health researchers estimated <strong>2,975 excess deaths</strong> linked to disrupted medical care, unsafe water, and prolonged grid failure—nearly 46 times higher than the initial official count of 64."
  },
  3: {
    label: "Stage 3: Long-Term Impact (2018–Present)",
    title: "Stage 3: Mass Migration & Ongoing Grid Vulnerability",
    text: "Pew Research Center data shows Puerto Rico's population fell by 3.9% in 2018 to 3.2 million—its steepest single-year drop since 1950. Today, communities continue fighting for resilient solar microgrids and equitable federal recovery funds."
  }
};

if (impactSlider) {
  impactSlider.addEventListener("input", () => {
    const val = impactSlider.value;
    sliderLabel.textContent = stages[val].label;
    scenarioBox.innerHTML = `
      <h4>${stages[val].title}</h4>
      <p>${stages[val].text}</p>
    `;
  });
}

// 3. Interactive Knowledge Check Logic
const quizButtons = document.querySelectorAll(".quiz-btn");
const quizFeedback = document.getElementById("quizFeedback");

quizButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const isCorrect = btn.getAttribute("data-correct") === "true";
    if (isCorrect) {
      quizFeedback.textContent = "🌺 Correct! GWU researchers documented 2,975 excess deaths—far higher than the initial official count of 64.";
      quizFeedback.style.color = "#00f5d4";
    } else {
      quizFeedback.textContent = "🌊 Not quite! Try another option to see what the GWU study found.";
      quizFeedback.style.color = "#ff7b54";
    }
  });
});
