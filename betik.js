const durum = document.querySelector("#durum");
const kartlar = document.querySelector("#kartlar");
const arama = document.querySelector("#arama");
const sayac = document.querySelector("#sayac");
const temaDugmesi = document.querySelector("#tema-dugmesi");
let kavramlar = [];
let seciliHafta = "tumu";
const dugmeler = document.querySelectorAll(".haftalar button");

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

  sayac.textContent = liste.length + " kavram gösteriliyor";

  if (liste.length === 0) {
    durum.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durum.textContent = "";
  }
}

function listeyiGuncelle() {
  const aranan = arama.value.trim().toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter(kavram => {
    const haftaUygun =
      seciliHafta === "tumu" ||
      kavram.hafta === Number(seciliHafta);

    const aramaUygun =
      kavram.terim.toLocaleLowerCase("tr").includes(aranan) ||
      kavram.tanim.toLocaleLowerCase("tr").includes(aranan);

    return haftaUygun && aramaUygun;
  });

  kartlariCiz(sonuc);
}

async function kavramlariYukle() {
  durum.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");

    if (!yanit.ok) {
      throw new Error(`Sunucu ${yanit.status} durum kodu döndürdü`);
    }

    kavramlar = await yanit.json();
    listeyiGuncelle();
  } catch (hata) {
    durum.textContent = "Kavramlar yüklenemedi: " + hata.message;
  }
}

arama.addEventListener("input", listeyiGuncelle);

dugmeler.forEach(dugme => {
  dugme.addEventListener("click", () => {
    seciliHafta = dugme.dataset.hafta;
    dugmeler.forEach(d => d.classList.remove("secili"));
    dugme.classList.add("secili");
    listeyiGuncelle();
  });
});

temaDugmesi.addEventListener("click", () => {
    const acikMi = document.body.classList.toggle("acik");
    if (acikMi) {
        temaDugmesi.textContent = "Koyu tema";
} 
    else {
        temaDugmesi.textContent = "Açık tema";
}
});
kavramlariYukle();