var CONFIG = { whatsapp: "221778315362", date: "25 décembre" };

function wa(txt) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(txt);
}

var elDate = document.getElementById("date");
var elSn = document.getElementById("wa-sn");
var elEu = document.getElementById("wa-eu");

if (elDate) elDate.textContent = CONFIG.date;
if (elSn) elSn.href = wa("Salut IMOO, je veux l’accès anticipé à DLB (Sénégal, 3 000 FCFA).");
if (elEu) elEu.href = wa("Salut IMOO, je veux l’accès anticipé à DLB (International, 10 €).");

var rows = document.querySelectorAll(".ex");

rows.forEach(function (r) {
  var a = r.querySelector("audio");
  var b = r.querySelector("button");
  var bar = r.querySelector(".bar i");
  if (!a || !b) return;

  b.addEventListener("click", function () {
    if (a.paused) {
      document.querySelectorAll(".ex audio").forEach(function (x) {
        if (x !== a) x.pause();
      });
      a.play().catch(function (e) {
        console.log("Erreur audio :", e);
      });
    } else {
      a.pause();
    }
  });

  a.addEventListener("play", function () { b.textContent = "❚❚"; });
  a.addEventListener("pause", function () { b.textContent = "▶"; });
  a.addEventListener("ended", function () {
    b.textContent = "▶";
    if (bar) bar.style.width = "0";
  });
  a.addEventListener("timeupdate", function () {
    if (a.duration && bar) {
      bar.style.width = (a.currentTime / a.duration * 100) + "%";
    }
  });
});