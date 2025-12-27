/* ===============================
   BASIC NAVIGATION
================================ */
function go(page) {
  if (validatePage()) {
    window.location.href = page;
  }
}

/* ===============================
   PAGE VALIDATION CONTROLLER
================================ */
function validatePage() {

  /* ---------- STEP 2 : EMERGENCY CONTACTS ---------- */
  const contactCards = document.querySelectorAll(".contact-card");

  if (contactCards.length > 0) {
    for (let card of contactCards) {

      const name = card.querySelector("input[type='text'], input:not([type])");
      const phone = card.querySelector("input[type='tel']");
      const relation = card.querySelector("select");

      if (!name || !name.value.trim()) {
        alert("Please enter contact name");
        name.focus();
        return false;
      }

      if (!relation || !relation.value) {
        alert("Please select relationship");
        relation.focus();
        return false;
      }

      if (!phone || !/^[0-9]{10}$/.test(phone.value)) {
        alert("Phone number must be exactly 10 digits");
        phone.focus();
        return false;
      }
    }
  }

  return true;
}


/* ===============================
   ADD MULTIPLE EMERGENCY CONTACTS
================================ */
const addBtn = document.querySelector(".add-contact");
const card = document.querySelector(".card");

if (addBtn && card) {
  addBtn.addEventListener("click", () => {
    const contactHTML = document.createElement("div");
    contactHTML.className = "contact-card";
   contactHTML.innerHTML = `
  <label class="field-title">Contact Name</label>
  <div class="input-box">
    <input placeholder="Enter name">
  </div>

  <label class="field-title">Relationship</label>
  <select class="modern-select">
    <option value="">Select</option>
    <option>Parent</option>
    <option>Sibling</option>
    <option>Friend</option>
    <option>Spouse</option>
    <option>Other</option>
  </select>

  <label class="field-title">Phone Number</label>
  <div class="phone">
    <span>+91</span>
    <input type="tel" maxlength="10" placeholder="Phone Number">
  </div>
`;


    card.insertBefore(contactHTML, addBtn);
  });
}

/* ===============================
   RANGE SLIDER LIVE VALUE
================================ */
const rangeInput = document.querySelector("input[type='range']");
if (rangeInput) {
  const label = document.createElement("div");
  label.style.textAlign = "center";
  label.style.fontSize = "14px";
  label.style.marginTop = "8px";
  label.style.color = "gray";

  rangeInput.parentNode.appendChild(label);

  const update = () =>
    label.textContent = `Current Radius: ${rangeInput.value} meters`;

  update();
  rangeInput.addEventListener("input", update);
}

/* ===============================
   CLICK FEEDBACK (APP FEEL)
================================ */
document.addEventListener("click", e => {
  if (
    e.target.classList.contains("primary") ||
    e.target.classList.contains("secondary") ||
    e.target.classList.contains("pair-option")
  ) {
    e.target.style.opacity = "0.85";
    setTimeout(() => (e.target.style.opacity = "1"), 150);
  }
});

/* ===============================
   PAIR DEVICE CLICK HANDLING
================================ */
document.querySelectorAll(".pair-option").forEach(option => {
  option.addEventListener("click", () => {
    option.style.transform = "scale(0.97)";
    setTimeout(() => (option.style.transform = "scale(1)"), 120);
  });
});

/* ===============================
   SOS ACTIVE ANIMATION
================================ */
const sosBox = document.querySelector(".sos");
if (sosBox) {
  let dots = 0;
  setInterval(() => {
    dots = (dots + 1) % 4;
    sosBox.textContent = "SOS ACTIVE" + ".".repeat(dots);
  }, 600);
}

/* ===============================
   PAGE FADE-IN
================================ */
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.3s ease";
  setTimeout(() => (document.body.style.opacity = "1"), 50);
});
document.querySelectorAll(".segmented button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".segmented button")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById("gender").value = btn.dataset.value;
  });
});
const range = document.querySelector("input[type='range']");
const radiusText = document.getElementById("radiusText");

if (range && radiusText) {
  radiusText.textContent = `Current radius: ${range.value} meters`;

  range.addEventListener("input", () => {
    radiusText.textContent = `Current radius: ${range.value} meters`;
  });
}

