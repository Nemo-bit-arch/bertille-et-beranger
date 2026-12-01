const form=document.querySelector("form"), numbers=form.querySelector(".numbers"), statusText=document.querySelector("#status");
function toggleGuests(){numbers.hidden=form.elements.presence.value==="non";for(const field of numbers.querySelectorAll("input"))field.disabled=numbers.hidden}
form.addEventListener("change",toggleGuests);
const ticketPanel = document.querySelector("#ticket");


function qrImage(url) {
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const modules = qr.getModuleCount();
  const quietZone = 4;
  const scale = 12;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = (modules + 2 * quietZone) * scale;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  for (let row = 0; row < modules; row++) {
    for (let col = 0; col < modules; col++) {
      if (qr.isDark(row,col)) ctx.fillRect((col+quietZone)*scale,(row+quietZone)*scale,scale,scale);
    }
  }
  return canvas.toDataURL("image/png");
}

function showTicket(ticket) {
  ticketPanel.hidden = true;
  if (!ticket) return;
  const label = "DEMONSTRATION - Bertille et Beranger - 12.12.2026 - Aucun droit d entree";
  const image = qrImage(label);
  document.querySelector("#ticket-qr").src = image;
  document.querySelector("#download-qr").href = image;
  const adults = ticket.adults + (ticket.adults > 1 ? " adultes" : " adulte");
  const children = ticket.children + (ticket.children > 1 ? " enfants" : " enfant");
  document.querySelector("#ticket-person").textContent = ticket.name + " · " + adults + " · " + children;
  ticketPanel.hidden = false;
}

const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
if (location.hash === "#reponse") location.replace("#rsvp");
const clock = document.querySelector("#count");
const digits = clock.querySelectorAll("b");
const welcome = Date.parse("2026-12-12T10:00:00+01:00");
function tick() {
  const remaining = Math.max(0, Math.floor((welcome - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  digits.forEach((digit, index) => { digit.textContent = String(values[index]).padStart(2, "0"); });
  if (remaining > 0) setTimeout(tick, 1000);
}
tick();
const guestbook = document.querySelector("#guestbook");

form.addEventListener("submit", event => {
  event.preventDefault();
  const present = form.elements.presence.value === "oui";
  statusText.textContent = present ? "Votre exemple de billet est prêt." : "Réponse de démonstration affichée.";
  showTicket(present ? {
    name:form.elements.nom.value.trim(), adults:Number(form.elements.adultes.value),
    children:Number(form.elements.enfants.value)
  } : null);
});
guestbook.addEventListener("submit", event => {
  event.preventDefault();
  guestbook.querySelector("[role=status]").textContent = "Aperçu de votre mot · " + guestbook.elements.message.value.trim();
});
