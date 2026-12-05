// ============================================================
// CONFIG: Persebaran Destinasi Wisata per Provinsi
// ============================================================
const CONFIG = {
  file: 'GeoJSON Wisata.geojson',
  kolom: {
    nama:           'NAME_1',
    pulau:          'Wisata_pulau',
    wisatawan:      'Wisata_jumlah_wisatawan',
    wisata:         'Wisata_jumlah_wisata',
    air_terjun:     'Wisata_jumlah_air_terjun',
    alun_alun:      'Wisata_jumlah_alun_alun',
    bukit:          'Wisata_jumlah_bukit',
    cafe_view:      'Wisata_jumlah_café_view',
    candi:          'Wisata_jumlah_candi',
    gunung:         'Wisata_jumlah_gunung',
    kebun_binatang: 'Wisata_jumlah_kebun_binatang',
    lembah:         'Wisata_jumlah_lembah',
    mall:           'Wisata_jumlah_mall',
    monumen:        'Wisata_jumlah_monumen',
    museum:         'Wisata_jumlah_museum',
    pantai:         'Wisata_jumlah_pantai',
    rumah_adat:     'Wisata_jumlah_rumah_adat',
    taman:          'Wisata_jumlah_taman',
    wahana_keluarga:'Wisata_jumlah_wahana_keluarga',
    wisata_religi:  'Wisata_jumlah_wisata_religi',
    wisata_alam:    'Wisata_jumlah_wisata_alam',
    wisata_edukasi: 'Wisata_jumlah_wisata_edukasi',
    wisata_kerajaan:'Wisata_jumlah_wisata_kerajaan',
    wisata_kuliner: 'Wisata_jumlah_wisata_kuliner',
    wisata_lampion: 'Wisata_jumlah_wisata_lampion',
    wisata_tematik: 'Wisata_jumlah_wisata_tematik'
  }
};

const LABEL = {
  wisatawan:      'Jumlah Wisatawan',
  wisata:         'Jumlah Wisata',
  air_terjun:     'Jumlah Air Terjun',
  alun_alun:      'Jumlah Alun-alun',
  bukit:          'Jumlah Bukit',
  cafe_view:      'Jumlah Café View',
  candi:          'Jumlah Candi',
  gunung:         'Jumlah Gunung',
  kebun_binatang: 'Jumlah Kebun Binatang',
  lembah:         'Jumlah Lembah',
  mall:           'Jumlah Mall',
  monumen:        'Jumlah Monumen',
  museum:         'Jumlah Museum',
  pantai:         'Jumlah Pantai',
  rumah_adat:     'Jumlah Rumah Adat',
  taman:          'Jumlah Taman',
  wahana_keluarga:'Jumlah Wahana Keluarga',
  wisata_religi:  'Jumlah Wisata Religi',
  wisata_alam:    'Jumlah Wisata Alam',
  wisata_edukasi: 'Jumlah Wisata Edukasi',
  wisata_kerajaan:'Jumlah Wisata Kerajaan',
  wisata_kuliner: 'Jumlah Wisata Kuliner',
  wisata_lampion: 'Jumlah Wisata Lampion',
  wisata_tematik: 'Jumlah Wisata Tematik'
};

const PALET = {
  ringkasan: ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'],
  alam:      ['#f7fcf5', '#c7e9c0', '#74c476', '#238b45', '#00441b'],
  air:       ['#f7fbff', '#c6dbef', '#6baed6', '#2171b5', '#08306b'],
  budaya:    ['#ffffe5', '#fec44f', '#d95f0e', '#993404', '#662506'],
  rekreasi:  ['#f7f4f9', '#e7e1ef', '#d4b9da', '#c994c7', '#67001f'],
  kuliner:   ['#fff5eb', '#fdd0a2', '#fd8d3c', '#d94801', '#7f2704']
};

const KELOMPOK = {
  wisatawan: 'ringkasan', wisata: 'ringkasan',
  air_terjun: 'air', pantai: 'air', lembah: 'air',
  gunung: 'alam', bukit: 'alam', taman: 'alam', wisata_alam: 'alam',
  alun_alun: 'budaya', candi: 'budaya', monumen: 'budaya',
  museum: 'budaya', rumah_adat: 'budaya', wisata_religi: 'budaya',
  wisata_kerajaan: 'budaya', wisata_edukasi: 'budaya',
  cafe_view: 'rekreasi', kebun_binatang: 'rekreasi', mall: 'rekreasi',
  wahana_keluarga: 'rekreasi', wisata_lampion: 'rekreasi',
  wisata_kuliner: 'kuliner', wisata_tematik: 'kuliner'
};

const NAMA_KELOMPOK = {
  ringkasan: 'Ringkasan (volume)',
  alam: 'Alam darat',
  air: 'Perairan',
  budaya: 'Budaya & sejarah',
  rekreasi: 'Rekreasi & hiburan',
  kuliner: 'Kuliner & tematik'
};

const BATAS_DEFAULT = [0, 1, 3, 5];

const METRIK = {};
Object.keys(LABEL).forEach(k => {
  let batas = BATAS_DEFAULT;
  if (k === 'wisatawan') batas = [1000000, 5000000, 10000000, 20000000];
  if (k === 'wisata')    batas = [5, 10, 20, 50];

  METRIK[k] = {
    label: LABEL[k],
    batas: batas,
    warna: PALET[KELOMPOK[k]] || PALET.alam,
    urut: -1
  };
});

const K   = CONFIG.kolom;
const $   = id => document.getElementById(id);
const fmt = n  => (n === null || n === undefined || isNaN(n))
  ? '-'
  : Number(n).toLocaleString('id-ID', { maximumFractionDigits: 2 });
const esc = s  => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const num = v  => (v === null || v === undefined || v === '' ? NaN : Number(v));

const map = L.map('map').setView([-2.5, 118], 5);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

let geo = null;
let fitur = [];
let rawData = []; // Menyimpan data mentah untuk logika placeholder

Object.entries(METRIK).forEach(([k, m]) => {
  $('metrik').add(new Option(m.label, k));
});

function warnaUntuk(metrik, v) {
  if (isNaN(v)) return '#cccccc';
  const m = METRIK[metrik];
  return m.warna[m.batas.filter(b => v >= b).length];
}

// --- LOGIKA FILTER BARU ---
function lolos(p) {
  const namaProv    = $('f-nama').value.toLowerCase();
  const pulauVal    = $('f-pulau').value.toLowerCase();
  const minWisata   = $('f-wisata').value;
  const minWisatawan= $('f-wisatawan').value;

  // Cek Provinsi: Jika namaProv ada isinya, dan nama di data BUKAN namaProv, maka gugur
  if (namaProv && String(p[K.nama]).toLowerCase() !== namaProv) return false;
  
  // Cek Pulau: Jika pulauVal ada isinya, dan pulau di data BUKAN pulauVal, maka gugur
  if (pulauVal && String(p[K.pulau]).toLowerCase() !== pulauVal) return false;
  
  if (minWisata   !== '' && !(num(p[K.wisata])    >= +minWisata))    return false;
  if (minWisatawan!== '' && !(num(p[K.wisatawan]) >= +minWisatawan)) return false;

  return true;
}

function gaya(f) {
  const ok = lolos(f.properties);
  const m  = $('metrik').value;
  return ok
    ? { fillColor: warnaUntuk(m, num(f.properties[K[m]])), fillOpacity: 0.85, color: '#ffffff', weight: 1 }
    : { fillColor: '#d5d9de', fillOpacity: 0.45, color: '#ffffff', weight: 0.6 };
}

function render() {
  if (!geo) return;
  const m = $('metrik').value;
  const cfg = METRIK[m];
  geo.setStyle(gaya);

  const cocok = fitur.filter(f => lolos(f.feature.properties));

  const totalWisata    = cocok.reduce((a, f) => a + (num(f.feature.properties[K.wisata]) || 0), 0);
  const totalWisatawan = cocok.reduce((a, f) => a + (num(f.feature.properties[K.wisatawan]) || 0), 0);

  $('s-n').textContent         = cocok.length + '/' + fitur.length;
  $('s-wisata').textContent    = fmt(totalWisata);
  $('s-wisatawan').textContent = fmt(totalWisatawan);

  legenda(m);
}

function legenda(m) {
  const c = METRIK[m], b = c.batas;
  const lab = [
    `< ${fmt(b[0])}`,
    ...b.slice(0, -1).map((x, i) => `${fmt(x)} s/d < ${fmt(b[i + 1])}`),
    `≥ ${fmt(b[b.length - 1])}`
  ];
  $('legend').innerHTML =
    `<b>${esc(c.label)}</b>` +
    `<div class="legend-sub">${esc(NAMA_KELOMPOK[KELOMPOK[m]] || '')}</div>` +
    c.warna.map((w, i) => `<div><i style="background:${w}"></i>${lab[i]}</div>`).join('') +
    '<div><i style="background:#d5d9de"></i>Tidak Ada Data</div>';
}

// --- EVENT LISTENER FILTER MANUAL & LOGIKA PLACEHOLDER ---
$('f-wisata').addEventListener('input', render);
$('f-wisatawan').addEventListener('input', render);
$('metrik').addEventListener('change', render);

$('f-nama').addEventListener('change', (e) => {
  const val = e.target.value;
  
  if (val !== "") {
    // 1. Cari data provinsi yang dipilih
    const dataProv = rawData.find(f => f.properties[K.nama] === val);
    if (dataProv) {
      const namaPulau = dataProv.properties[K.pulau];
      
      // 2. Ubah placeholder (opsi pertama) dropdown Pulau
      const selectPulau = $('f-pulau');
      selectPulau.options[0].textContent = namaPulau;
      
      // 3. Kembalikan nilai dropdown pulau ke kosong (placeholder)
      selectPulau.value = "";
    }
  } else {
    // Jika provinsi di-reset ke "Semua", kembalikan placeholder pulau
    $('f-pulau').options[0].textContent = "Semua Pulau";
  }
  
  render();
});

$('f-pulau').addEventListener('change', (e) => {
  const val = e.target.value;
  const selectNama = $('f-nama');
  
  if (val !== "") {
    // Jika memilih pulau spesifik, reset dropdown Provinsi ke default
    selectNama.value = "";
    selectNama.options[0].textContent = "Semua Provinsi";
  }
  
  render();
});


fetch(CONFIG.file)
  .then(r => {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  })
  .then(data => {
    const p0 = (data.features[0] || {}).properties || {};
    const hilang = Object.values(K).filter(k => !(k in p0));
    if (hilang.length) {
      alert('Kolom tidak ditemukan di GeoJSON: ' + hilang.join(', '));
      return;
    }

    rawData = data.features; // Simpan data mentah

    // --- Isi Dropdown Nama Provinsi ---
    const daftarProvinsi = data.features.map(f => f.properties[K.nama]).filter(Boolean);
    const provinsiUnik = [...new Set(daftarProvinsi)].sort();
    
    const selectNama = $('f-nama');
    provinsiUnik.forEach(nama => {
      const opt = document.createElement('option');
      opt.value = nama;
      opt.textContent = nama;
      selectNama.appendChild(opt);
    });

    // --- Isi Dropdown Pulau ---
    const daftarPulau = data.features.map(f => f.properties[K.pulau]).filter(Boolean);
    const pulauUnik = [...new Set(daftarPulau)].sort();
    
    const selectPulau = $('f-pulau');
    pulauUnik.forEach(pulau => {
      const opt = document.createElement('option');
      opt.value = pulau;
      opt.textContent = pulau;
      selectPulau.appendChild(opt);
    });

    geo = L.geoJSON(data, {
      style: gaya,
      onEachFeature: (f, layer) => {
        const p = f.properties;
        
        const popupHTML = `
          <div class="popup-header">
            <b>${esc(p[K.nama])}</b><br>
            <span style="font-size: 0.85rem; color: #555;">Pulau: ${esc(p[K.pulau])}</span>
          </div>
          
          <div class="popup-grid">
            <div class="popup-col">
              <div class="col-title">Ringkasan</div>
              <div>Jumlah Wisata <b>${fmt(p[K.wisata])}</b></div>
              <div>Jumlah Wisatawan <b>${fmt(p[K.wisatawan])}</b></div>
            </div>

            <div class="popup-col">
              <div class="col-title">Alam & Perairan</div>
              <div>Air Terjun <b>${fmt(p[K.air_terjun])}</b></div>
              <div>Alun-alun <b>${fmt(p[K.alun_alun])}</b></div>
              <div>Bukit <b>${fmt(p[K.bukit])}</b></div>
              <div>Gunung <b>${fmt(p[K.gunung])}</b></div>
              <div>Lembah <b>${fmt(p[K.lembah])}</b></div>
              <div>Pantai <b>${fmt(p[K.pantai])}</b></div>
              <div>Taman <b>${fmt(p[K.taman])}</b></div>
              <div>Wisata Alam <b>${fmt(p[K.wisata_alam])}</b></div>
            </div>

            <div class="popup-col">
              <div class="col-title">Budaya & Sejarah</div>
              <div>Candi <b>${fmt(p[K.candi])}</b></div>
              <div>Monumen <b>${fmt(p[K.monumen])}</b></div>
              <div>Museum <b>${fmt(p[K.museum])}</b></div>
              <div>Rumah Adat <b>${fmt(p[K.rumah_adat])}</b></div>
              <div>Wisata Religi <b>${fmt(p[K.wisata_religi])}</b></div>
              <div>Wisata Kerajaan <b>${fmt(p[K.wisata_kerajaan])}</b></div>
              <div>Wisata Edukasi <b>${fmt(p[K.wisata_edukasi])}</b></div>
            </div>

            <div class="popup-col">
              <div class="col-title">Rekreasi & Hiburan</div>
              <div>Café View <b>${fmt(p[K.cafe_view])}</b></div>
              <div>Kebun Binatang <b>${fmt(p[K.kebun_binatang])}</b></div>
              <div>Mall <b>${fmt(p[K.mall])}</b></div>
              <div>Wahana Keluarga <b>${fmt(p[K.wahana_keluarga])}</b></div>
              <div>Wisata Lampion <b>${fmt(p[K.wisata_lampion])}</b></div>
              <div>Wisata Kuliner <b>${fmt(p[K.wisata_kuliner])}</b></div>
              <div>Wisata Tematik <b>${fmt(p[K.wisata_tematik])}</b></div>
            </div>
          </div>
        `;

        layer.bindPopup(popupHTML, { maxWidth: 700, minWidth: 450 });
        
        layer.on('mouseover', () => layer.setStyle({ weight: 3, color: '#17202a' }));
        layer.on('mouseout', () => geo.resetStyle(layer));
        fitur.push(layer);
      }
    }).addTo(map);

    map.fitBounds(geo.getBounds());
    render();
  })
  .catch(err => {
    alert('Gagal memuat ' + CONFIG.file + ' (' + err.message + ').');
  });