class Karyawan {
  constructor(nama) { 
    this.nama = nama; 
  }
  info() { 
    console.log(`Karyawan: ${this.nama}`); }
}

class KaryawanTetap extends Karyawan {
  hitungLembur(jam) {
    console.log(`${this.nama} lembur ${jam} jam, upah Rp ${jam * 50000}.`);
  }
}

class KaryawanMagang extends Karyawan {
  terimaUangSaku(nominal) {
    console.log(`${this.nama} menerima uang saku Rp ${nominal}.`);
  }
}

class Programmer extends KaryawanTetap {}
class Desainer extends KaryawanTetap {}
class Magang extends KaryawanMagang {}

function prosesLembur(daftar) { daftar.forEach(k => k.hitungLembur(3)); }
function berikanUangSaku(daftar) { daftar.forEach(k => k.terimaUangSaku(1500000)); }

const Budi_3332 = new Programmer("Budi_3332");
const Rina_3332 = new Magang("Rina_3332");
const Sari_3332 = new Desainer("Sari_3332");

[Budi_3332, Rina_3332, Sari_3332].forEach(k => k.info());
prosesLembur([Budi_3332, Sari_3332]);
berikanUangSaku([Rina_3332]);