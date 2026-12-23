const durum = document.querySelector("#durum");
const kartlar = document.querySelector("#kartlar");
let kavramlar = [];

function kartlariCiz(liste) {
  kartlar.replaceChildren();

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim;

    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = " " + kavram.ingilizce;
    baslik.append(ingilizce);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + kavram.hafta;

    const aciklama = document.createElement("p");
    aciklama.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    ornek.textContent = "Örnek: " + kavram.ornek;

    kart.append(baslik, etiket, aciklama, ornek);
    kartlar.append(kart);
  }
}

async function kavramlariYukle() {
  durum.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");

    if (!yanit.ok) {
      throw new Error(`Sunucu ${yanit.status} durum kodu döndürdü`);
    }

    kavramlar = await yanit.json();
    kartlariCiz(kavramlar);
    durum.textContent = "";
  } catch (hata) {
    durum.textContent = "Kavramlar yüklenemedi: " + hata.message;
  }
}

kavramlariYukle();