const textarea = document.querySelector("#participants");
const countLabel = document.querySelector("#name-count");
const errorMessage = document.querySelector("#error-message");
const setupPanel = document.querySelector("#setup-panel");
const revealPanel = document.querySelector("#reveal-panel");
const completePanel = document.querySelector("#complete-panel");
const sampleNames = ["Maya Chen", "Alex Rivera", "Jordan Lee", "Sam Patel", "Riley Morgan"];
let draw = [];
let revealIndex = 0;
let hasRevealed = false;

function getNames() {
  return textarea.value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
}

function updateCount() {
  const names = getNames();
  countLabel.textContent = `${names.length} ${names.length === 1 ? "name" : "names"}`;
  errorMessage.hidden = true;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  textarea.setAttribute("aria-invalid", "true");
}

function makeDraw(names) {
  // Fisher–Yates over the complete roster, repeated until the permutation has no fixed points.
  // Every valid permutation is equally likely; retrying yields a uniform derangement.
  let shuffled;
  do {
    shuffled = [...names];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  } while (shuffled.some((person, index) => person.toLocaleLowerCase() === names[index].toLocaleLowerCase()));
  return names.map((giver, index) => ({ giver, recipient: shuffled[index] }));
}

function startDraw() {
  const names = getNames();
  const normalized = names.map((name) => name.toLocaleLowerCase());
  textarea.removeAttribute("aria-invalid");
  if (names.length < 2) return showError("Add at least two people to make a little magic.");
  if (new Set(normalized).size !== names.length) return showError("There are duplicate names. Give each person a unique name.");

  errorMessage.hidden = true;
  draw = makeDraw(names);
  revealIndex = 0;
  hasRevealed = false;
  setupPanel.hidden = true;
  completePanel.hidden = true;
  revealPanel.hidden = false;
  document.querySelector("#card-title").textContent = "A little reveal, one at a time.";
  document.querySelector("#step-kicker").textContent = "THE SECRET REVEAL";
  document.querySelector(".step-number").textContent = "02";
  document.querySelector(".step-count").setAttribute("aria-label", "Step 2 of 2");
  renderReveal();
  document.querySelector("#reveal-button").focus();
}

function renderReveal() {
  const assignment = draw[revealIndex];
  document.querySelector("#reveal-progress-text").textContent = `PERSON ${revealIndex + 1} OF ${draw.length}`;
  document.querySelector("#progress-fill").style.width = `${((revealIndex + 1) / draw.length) * 100}%`;
  document.querySelector("#giver-name").textContent = assignment.giver;
  document.querySelector("#recipient-name").textContent = assignment.recipient;
  document.querySelector("#recipient-wrap").hidden = !hasRevealed;
  document.querySelector("#reveal-stage").classList.toggle("is-revealed", hasRevealed);
  document.querySelector("#reveal-overline").textContent = hasRevealed ? "YOU’RE SECRET SANTA FOR" : "PASS THE DEVICE TO";
  document.querySelector("#reveal-instruction").hidden = hasRevealed;
  const buttonText = document.querySelector("#reveal-button span:first-child");
  if (!hasRevealed) {
    buttonText.textContent = "Reveal my person";
    document.querySelector("#reveal-note").innerHTML = '<span aria-hidden="true">♧</span> Keep it a secret! Hide the screen before passing it on.';
  } else if (revealIndex < draw.length - 1) {
    buttonText.textContent = "Hide & pass the device";
    document.querySelector("#reveal-note").innerHTML = '<span aria-hidden="true">♧</span> Make sure the next person can’t see your screen.';
  } else {
    buttonText.textContent = "Finish the draw";
    document.querySelector("#reveal-note").textContent = "Everyone has a person. Keep the surprises coming.";
  }
}

function advanceReveal() {
  if (!hasRevealed) {
    hasRevealed = true;
    renderReveal();
    return;
  }
  if (revealIndex < draw.length - 1) {
    revealIndex += 1;
    hasRevealed = false;
    renderReveal();
    return;
  }
  draw = [];
  revealPanel.hidden = true;
  completePanel.hidden = false;
  document.querySelector("#card-title").textContent = "That’s a wrap.";
  document.querySelector("#step-kicker").textContent = "DRAW COMPLETE";
  document.querySelector("#restart-button").focus();
}

function restart() {
  draw = [];
  revealIndex = 0;
  hasRevealed = false;
  completePanel.hidden = true;
  revealPanel.hidden = true;
  setupPanel.hidden = false;
  document.querySelector("#card-title").textContent = "Who’s joining in?";
  document.querySelector("#step-kicker").textContent = "THE GUEST LIST";
  document.querySelector(".step-number").textContent = "01";
  document.querySelector(".step-count").setAttribute("aria-label", "Step 1 of 2");
  textarea.value = "";
  updateCount();
  textarea.focus();
}

textarea.addEventListener("input", updateCount);
document.querySelector("#sample-button").addEventListener("click", () => {
  textarea.value = sampleNames.join("\n");
  updateCount();
  textarea.focus();
});
document.querySelector("#draw-button").addEventListener("click", startDraw);
document.querySelector("#reveal-button").addEventListener("click", advanceReveal);
document.querySelector("#restart-button").addEventListener("click", restart);
