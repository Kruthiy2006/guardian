/* ===============================
   PAGE NAVIGATION
================================ */
function go(page) {
  window.location.href = page;
}

/* ===============================
   PHONE NUMBER VALIDATION
   (ALL PHONE INPUTS)
================================ */
document.addEventListener("input", e => {
  if (e.target.type === "tel") {
    e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
  }
});

/* ===============================
   ADD MULTIPLE CONTACTS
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
   BASIC FIELD VALIDATION (ON NEXT)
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

