// Trabajo final Emanuel Buczek

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const amountButtons = document.querySelectorAll(".amount-btn");
const frequencyButtons = document.querySelectorAll(".frequency-btn");
const customAmount = document.querySelector("#customAmount");
const impactText = document.querySelector("#impactText");
const termsCheck = document.querySelector("#termsCheck");
const openModal = document.querySelector("#openModal");
const modal = document.querySelector("#impactModal");
const closeModal = document.querySelector("#closeModal");
const modalMessage = document.querySelector("#modalMessage");
const goContact = document.querySelector("#goContact");
const contactForm = document.querySelector("#contactForm");
const formSuccess = document.querySelector("#formSuccess");

let selectedAmount = 10000;
let selectedFrequency = "unica";
const maxDonationAmount = 100000000;

// Uso este formato para que los montos salgan como pesos.
const formatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

function updateImpact() {
  // Aca cambio el texto segun el monto elegido.
  const amount = getDonationAmount();
  const kits = Math.max(1, Math.round(amount / 2500));
  const workshops = Math.max(1, Math.round(amount / 15000));
  const frequencyText = selectedFrequency === "mensual" ? "por mes" : "por unica vez";

  impactText.textContent = `Con ${formatter.format(amount)} ${frequencyText} podes colaborar con materiales para ${kits} chicos o apoyar ${workshops} taller comunitario.`;
}

function getDonationAmount() {
  // Si no se pone otro monto, queda el monto del boton.
  return Number(customAmount.value) || selectedAmount;
}

function hasInvalidCustomAmount() {
  // Reviso que el monto no sea muy chico ni pase los 100 millones.
  const amount = Number(customAmount.value);
  return customAmount.value.trim() !== "" && (amount < 1000 || amount > maxDonationAmount);
}

function openImpactModal() {
  // Antes de abrir la ventana reviso si esta todo bien.
  const amount = getDonationAmount();

  if (hasInvalidCustomAmount()) {
    customAmount.focus();
    impactText.textContent = "Ingresa un monto valido entre $ 1.000 y $ 100.000.000.";
    return;
  }

  if (!termsCheck.checked) {
    termsCheck.focus();
    impactText.textContent = "Para continuar, acepta el registro de datos de la donacion.";
    return;
  }

  modalMessage.textContent = `Elegiste donar ${formatter.format(amount)} en modalidad ${selectedFrequency === "mensual" ? "mensual" : "por unica vez"}. Tu aporte ayuda a sostener programas educativos y comunitarios.`;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  closeModal.focus();
}

function closeImpactModal() {
  // Cierra la ventana del resumen.
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  openModal.focus();
}

menuToggle.addEventListener("click", () => {
  // Abre y cierra el menu del celular.
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

amountButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Marco cual monto eligio la persona.
    amountButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedAmount = Number(button.dataset.amount);
    customAmount.value = "";
    updateImpact();
  });
});

frequencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Cambio si dona una vez o todos los meses.
    frequencyButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedFrequency = button.dataset.frequency;
    updateImpact();
  });
});

customAmount.addEventListener("input", () => {
  // Borro letras y no dejo pasar de 100 millones.
  customAmount.value = customAmount.value.replace(/\D/g, "");
  if (Number(customAmount.value) > maxDonationAmount) {
    customAmount.value = String(maxDonationAmount);
  }
  amountButtons.forEach((item) => item.classList.remove("active"));
  updateImpact();
});

openModal.addEventListener("click", openImpactModal);
closeModal.addEventListener("click", closeImpactModal);

goContact.addEventListener("click", () => {
  // Cierro la ventana para que se vea el contacto.
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeImpactModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("show")) {
    closeImpactModal();
  }
});

contactForm.addEventListener("submit", (event) => {
  // Reviso el formulario antes de mostrar el mensaje.
  event.preventDefault();
  let isValid = true;

  contactForm.querySelectorAll("label").forEach((label) => {
    const field = label.querySelector("input, textarea");

    if (!field) {
      return;
    }

    const fieldValid = field.checkValidity();
    label.classList.toggle("invalid", !fieldValid);

    if (!fieldValid) {
      isValid = false;
    }
  });

  if (isValid) {
    formSuccess.classList.add("show");
    contactForm.reset();
  } else {
    formSuccess.classList.remove("show");
  }
});

updateImpact();
