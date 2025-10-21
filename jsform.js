const form = document.getElementById("form");

form.addEventListener("input", (e) => validateField(e.target));

function validateField(field) {
  const value = field.value.trim();
  const errorDiv = field.parentElement.querySelector(".error");

  if (field.id === "planetname" || field.id === "landinglocation") {
    if (field.selectedIndex === 0) return markInvalid(field, errorDiv);
    else return markValid(field, errorDiv);
  }

  if (field.id === "antenna") {
    if (!value || value < 0 || value % 2 !== 0) return markInvalid(field, errorDiv);
    else return markValid(field, errorDiv);
  }

  if (field.id === "aname") {
    if (!/^[A-Za-z ]+$/.test(value)) return markInvalid(field, errorDiv);
    else return markValid(field, errorDiv);
  }

  // Simple Alien ID Pattern: ZOR-9999-UFO
  if (field.id === "aid") {
    const regex = /^ZOR-\d{4}-UFO$/;
    if (!regex.test(value)) return markInvalid(field, errorDiv);
    else return markValid(field, errorDiv);
  }

  if (field.id === "landingdate") {
    const today = new Date().toISOString().split("T")[0];
    if (value < today) return markInvalid(field, errorDiv);
    else return markValid(field, errorDiv);
  }
}

function markInvalid(field, errorDiv) {
  field.classList.remove("success");
  field.classList.add("error");
  if (errorDiv) errorDiv.style.display = "block";
  // Ensure input always visible
  field.style.display = "block";
  field.style.visibility = "visible";
  field.style.opacity = "1";
}

function markValid(field, errorDiv) {
  field.classList.remove("error");
  field.classList.add("success");
  if (errorDiv) errorDiv.style.display = "none";
  field.style.display = "block";
  field.style.visibility = "visible";
  field.style.opacity = "1";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  [...form.elements].forEach((el) => {
    if (el.tagName === "INPUT" || el.tagName === "SELECT") {
      validateField(el);
      if (el.classList.contains("error")) valid = false;
    }
  });
  if (valid) alert("Alien Immigration Form Submitted Successfully!");
});
