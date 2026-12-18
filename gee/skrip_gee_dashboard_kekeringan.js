// DroughtMap Edu: skrip GEE App "Dashboard Kondisi Kekeringan Jawa Timur (NDDI)"
// Aplikasi: https://ee-kurniawanwahyu669.projects.earthengine.app/view/dashboard-kekeringan
// Isi skrip ini sama dengan skrip di balik aplikasi yang tayang (diperiksa 17 Desember 2026).
// Cara menjalankan: tempel di https://code.earthengine.google.com, lalu tekan Run.
// Lisensi: MIT (lihat LICENSE di folder utama repositori).

// ===================================================================================
// MEDIA PEMBELAJARAN: DASHBOARD KONDISI KEKERINGAN JAWA TIMUR (NDDI)
// ===================================================================================

// --- 1. PENGATURAN TAMPILAN (GAYA) ---
var styles = {
  title: {fontSize: '20px', fontWeight: 'bold', color: '#e67e22', textAlign: 'center', margin: '10px 0 5px 0'},
  subtitle: {fontSize: '12px', textAlign: 'center', color: '#7f8c8d', margin: '0 0 10px 0'},
  // Margin atas 15px ini sekarang akan konsisten untuk semua langkah
  stepTitle: {fontSize: '16px', fontWeight: 'bold', color: '#e67e22', margin: '15px 0 5px 0'},
  explanation: {fontSize: '10px', color: '#555', fontWeight: 'bold', margin: '-2px 0 10px 5px'},
  instructions: {fontSize: '11px', color: '#555', backgroundColor: '#f1f9ff', padding: '10px', border: '1px solid #d4e6f1', margin: '5px 0'},

  mainButton: {
    stretch: 'horizontal',
    fontWeight: 'bold',
    margin: '10px 0'
  },

  drawButton: {stretch: 'horizontal', color: '#2c3e50', backgroundColor: '#ecf0f1', border: '1px solid #bdc3c7', margin: '2px'},
  stopButton: {stretch: 'horizontal', color: '#2c3e50', backgroundColor: '#ffffff', border: '1px solid #bdc3c7', margin: '2px'},

  deleteButton: {
    stretch: 'horizontal',
    margin: '2px'
  },

  mapAnalisisBtn: {
    position: 'bottom-left',
    fontWeight: 'bold',
    color: '#e67e22'
  }
};

// --- 2. PERSIAPAN DATA ---
var jawaTimur = ee.FeatureCollection("FAO/GAUL/2015/level1").filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur'));
var kabKota = ee.FeatureCollection("FAO/GAUL/2015/level2").filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur')).sort('ADM2_NAME');

kabKota.aggregate_array('ADM2_NAME').evaluate(function(names) {
  if (names) {
    names.unshift('Seluruh Jawa Timur');
    mulaiAplikasi(names);
  }
});

// --- 3. MEMBANGUN ANTARMUKA (UI) ---
function mulaiAplikasi(daftarWilayah) {
  ui.root.clear();

  var panelSiswa = ui.Panel({
    style: {width: '360px', padding: '15px', border: '1px solid #bdc3c7', backgroundColor: '#ffffff'}
  });

  var peta = ui.Map();
  peta.setOptions('HYBRID');
  peta.centerObject(jawaTimur, 7.5);

  ui.root.add(ui.SplitPanel(panelSiswa, peta));

  // BAGIAN JUDUL
  panelSiswa.add(ui.Label('Dashboard Kondisi Kekeringan Jawa Timur', styles.title));
  panelSiswa.add(ui.Label('Mari memantau kesehatan air dan tanaman di Jawa Timur!', styles.subtitle));

  // --- LANGKAH 1 ---
  panelSiswa.add(ui.Label('Langkah 1: Pilih Periode 🗓️', styles.stepTitle));
  var pilihTahun = ui.Select({items: ['2020', '2021', '2022', '2023', '2024'], value: '2023', style: {stretch: 'horizontal'}});
  var daftarBulan = [
    {label: 'Mei (Awal Kemarau)', value: 5},
    {label: 'Agustus (Puncak Awal)', value: 8},
    {label: 'September (Paling Kering)', value: 9},
    {label: 'Oktober (Akhir Kemarau)', value: 10}
  ];
  var pilihBulan = ui.Select({
    items: daftarBulan.map(function(b){return b.label}),
    value: 'September (Paling Kering)',
    style: {stretch: 'horizontal'}
  });
  panelSiswa.add(ui.Panel([pilihTahun, pilihBulan], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Label('Keterangan: Gunakan untuk membandingkan kondisi vegetasi pada tahun yang berbeda.', styles.explanation));

  // --- LANGKAH 2 ---
  panelSiswa.add(ui.Label('Langkah 2: Pilih Lokasi 📍', styles.stepTitle));
  var pilihWilayah = ui.Select({items: daftarWilayah, value: 'Seluruh Jawa Timur', style: {stretch: 'horizontal'}});
  panelSiswa.add(pilihWilayah);
  panelSiswa.add(ui.Label('Keterangan: Pilih kabupaten tertentu untuk melihat analisis yang lebih spesifik.', styles.explanation));

  var tombolUpdate = ui.Button({
    label: '🚀 TAMPILKAN KONDISI WILAYAH',
    onClick: buatPetaNDDI,
    style: styles.mainButton
  });
  panelSiswa.add(tombolUpdate);
  panelSiswa.add(ui.Label('Keterangan: Tombol ini akan memproses data satelit dan memunculkan warna kekeringan di peta.', styles.explanation));
  panelSiswa.add(ui.Label('💡 Cara Baca: Warna MERAH = Sangat Kering. Warna HIJAU = Segar/Cukup Air.', styles.instructions));

  // --- LANGKAH 3 (Garis pemisah di atasnya telah dihapus agar naik ke atas) ---
  panelSiswa.add(ui.Label('Langkah 3: Ambil Sampel Area 📈', styles.stepTitle));

  var layerSampel = ui.Map.GeometryLayer({geometries: null, name: 'area_sampel', color: '#d35400'});
  var toolsGambar = peta.drawingTools();
  toolsGambar.setShown(false);
  while (toolsGambar.layers().length() > 0) { toolsGambar.layers().remove(toolsGambar.layers().get(0)); }
  toolsGambar.layers().add(layerSampel);

  function resetSemuaArea() {
    var geometries = layerSampel.geometries();
    while (geometries.length() > 0) { geometries.remove(geometries.get(0)); }
    panelGrafik.style().set('shown', false);
    toolsGambar.stop();
  }

  var btnKotak = ui.Button('⬛ Kotak', function(){ resetSemuaArea(); toolsGambar.setShape('rectangle'); toolsGambar.draw(); }, false, styles.drawButton);
  var btnPoligon = ui.Button('🔺 Polygon', function(){ resetSemuaArea(); toolsGambar.setShape('polygon'); toolsGambar.draw(); }, false, styles.drawButton);
  var btnGeser = ui.Button('✋ Geser Peta', function(){ toolsGambar.stop(); }, false, styles.stopButton);
  var btnHapus = ui.Button('🗑️ Hapus Kotak', resetSemuaArea, false, styles.deleteButton);

  panelSiswa.add(ui.Panel([btnKotak, btnPoligon], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Panel([btnGeser, btnHapus], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Label('Keterangan: Klik "Geser Peta" jika ingin menggeser layar tanpa menggambar.', styles.explanation));

  // --- LEGENDA ---
  var legenda = ui.Panel({style: {position: 'bottom-right', padding: '8px 15px', backgroundColor: 'white', border: '1px solid #999'}});
  legenda.add(ui.Label('Tingkat Kekeringan', {fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0'}));
  var buatBarisLegenda = function(warna, teks) {
    var kotak = ui.Label({style: {backgroundColor: warna, padding: '8px', border: '0.5px solid #555', margin: '0 5px 0 0'}});
    var label = ui.Label({value: teks, style: {margin: '0', fontSize: '11px'}});
    return ui.Panel({widgets: [kotak, label], layout: ui.Panel.Layout.Flow('horizontal')});
  };
  legenda.add(buatBarisLegenda('#FF0000', 'Sangat Kering (Bahaya)'));
  legenda.add(buatBarisLegenda('#FFA500', 'Kering'));
  legenda.add(buatBarisLegenda('#FFFF00', 'Agak Kering'));
  legenda.add(buatBarisLegenda('#00FF00', 'Normal (Basah)'));
  legenda.add(buatBarisLegenda('#006400', 'Sangat Basah/Hutan'));
  peta.add(legenda);

  var panelGrafik = ui.Panel({style: {position: 'bottom-right', width: '450px', shown: false, padding: '10px', border: '2px solid #e67e22', borderRadius: '10px'}});
  peta.add(panelGrafik);

  var tombolAnalisisTren = ui.Button({label: '📈 ANALISIS TREN AREA', onClick: buatGrafikTren, style: styles.mapAnalisisBtn});
  peta.add(tombolAnalisisTren);

  // --- 4. RUMUS NDDI ---
  function hitungNDDI(img) {
    var nir = img.select('sur_refl_b02').multiply(0.0001);
    var swir = img.select('sur_refl_b07').multiply(0.0001);
    var ndvi = img.select('NDVI').multiply(0.0001);
    var ndwi = nir.subtract(swir).divide(nir.add(swir));
    var nddi = ndvi.subtract(ndwi).divide(ndvi.add(ndwi)).rename('NDDI');
    return nddi.copyProperties(img, ['system:time_start']);
  }

  // --- 5. LOGIKA EKSEKUSI ---
  function buatPetaNDDI() {
    peta.layers().reset();
    var thn = parseInt(pilihTahun.getValue());
    var blnVal = daftarBulan.filter(function(b){return b.label === pilihBulan.getValue()})[0].value;
    var namaWil = pilihWilayah.getValue();
    var geoWil = (namaWil === 'Seluruh Jawa Timur') ? jawaTimur : kabKota.filter(ee.Filter.eq('ADM2_NAME', namaWil));

    var koleksi = ee.ImageCollection('MODIS/061/MOD13Q1')
      .filter(ee.Filter.calendarRange(thn, thn, 'year'))
      .filter(ee.Filter.calendarRange(blnVal, blnVal, 'month'));

    koleksi.size().evaluate(function(s){
      if(s === 0) { print('Data bulan tersebut belum tersedia.'); return; }
      var citraNDDI = koleksi.map(hitungNDDI).mean().clip(geoWil);
      peta.addLayer(citraNDDI, {min: 0.2, max: 0.8, palette: ['006400', '00FF00', 'FFFF00', 'FFA500', 'FF0000']}, 'Peta Kekeringan');
      peta.addLayer(ee.Image().byte().paint({featureCollection: geoWil, color: 1, width: 2}), {palette: ['#2c3e50']}, 'Batas Wilayah');
    });
    peta.centerObject(geoWil, (namaWil === 'Seluruh Jawa Timur') ? 7.5 : 10);
  }

  function buatGrafikTren() {
    var aoi = layerSampel.getEeObject();
    if (aoi.geometries().length() === 0) {
      alert('Silakan gambar area di peta terlebih dahulu!');
      return;
    }

    panelGrafik.style().set('shown', true);
    panelGrafik.clear();
    panelGrafik.add(ui.Label('⏳ Menghitung data...', {fontSize: '11px', color: 'gray'}));

    var thn = parseInt(pilihTahun.getValue());
    var koleksiGrafik = ee.ImageCollection('MODIS/061/MOD13Q1')
      .filter(ee.Filter.calendarRange(thn, thn, 'year'))
      .map(hitungNDDI);

    koleksiGrafik.size().evaluate(function(jumlah) {
      if (jumlah === 0) {
        panelGrafik.clear();
        panelGrafik.add(ui.Label('❌ Tidak ada data untuk tahun ' + thn, {color: 'red', fontWeight: 'bold'}));
        return;
      }

      var chart = ui.Chart.image.series({
        imageCollection: koleksiGrafik,
        region: aoi, reducer: ee.Reducer.mean(), scale: 5000, xProperty: 'system:time_start'
      }).setOptions({
        title: 'Tren Kekeringan Tahun ' + thn,
        vAxis: {title: 'Skor NDDI', viewWindow: {min: 0, max: 1}},
        hAxis: {format: 'MMM'}, colors: ['#e67e22'], lineWidth: 3, pointSize: 4, curveType: 'function'
      });

      panelGrafik.clear();
      panelGrafik.add(chart);
      panelGrafik.add(ui.Button('✖️ Tutup Grafik', function(){ panelGrafik.style().set('shown', false); }, false, {stretch: 'horizontal', color: '#e74c3c'}));
    });
  }

  buatPetaNDDI();
}
