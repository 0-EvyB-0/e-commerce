
function cambiaTitolo() {
  document.getElementById("titolo").textContent = "Benvenuti nel Super Negozio di Eva!";
}
function cambiaSfondo() {
  document.body.style.backgroundColor = "#ffe4e9"; 
}
function cambiaIndirizzo() {
  document.getElementById("footer").innerHTML = "<p>AmazFake -via della luna 67, cagliari</p>";
}
function aggiungiClasseAiLink() {
  const links = document.querySelectorAll("table a");
  links.forEach(link => {
    link.classList.add("amazon-link");
  });
}
function toggleImmagini() {
  const immagini = document.querySelectorAll("table img");
  immagini.forEach(img => {
    img.classList.toggle("invisibile");
  });
}
function cambiaColorePrezzi() {
  const colori = ["red", "green", "blue", "orange", "purple"];
  const prezzi = document.querySelectorAll(".prezzo");
  prezzi.forEach(prezzo => {
    const colore = colori[Math.floor(Math.random() * colori.length)];
    prezzo.style.color = colore;
  });
}