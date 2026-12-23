const durum = document.querySelector("#durum");
let kavramlar = [];

async function kavramlariYukle() {
  durum.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");

    if (!yanit.ok) {
      throw new Error(`Sunucu ${yanit.status} durum kodu döndürdü`);
    }

    kavramlar = await yanit.json();
    console.log(kavramlar);
    durum.textContent = "";
  } catch (hata) {
    durum.textContent = "Kavramlar yüklenemedi: " + hata.message;
  }
}

kavramlariYukle();