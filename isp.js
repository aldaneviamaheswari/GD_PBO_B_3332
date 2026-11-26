const kamera = {
  ambilFoto() { console.log(`${this.nama} mengambil foto.`); }
};
const internet = {
  bukaBrowser() { console.log(`${this.nama} membuka browser.`); }
};
const telepon = {
  panggil() { console.log(`${this.nama} melakukan panggilan.`); }
};

function applyCapabilities(Kelas, ...kemampuan) {
  Object.assign(Kelas.prototype, ...kemampuan);
}

class TabletWifi {
  constructor(nama) { this.nama = nama; }
}
class PonselJadul {
  constructor(nama) { this.nama = nama; }
}

applyCapabilities(TabletWifi, kamera, internet);
applyCapabilities(PonselJadul, telepon);

const Tablet_3332 = new TabletWifi("Tablet_3332");
const Ponsel_3332 = new PonselJadul("Ponsel_3332");

Tablet_3332.ambilFoto();
Tablet_3332.bukaBrowser();
Ponsel_3332.panggil();

console.log(`${Ponsel_3332.nama} bisa mengambil foto?`, typeof Ponsel_3332.ambilFoto === "function");
console.log(`${Tablet_3332.nama} bisa melakukan panggilan?`, typeof Tablet_3332.panggil === "function");