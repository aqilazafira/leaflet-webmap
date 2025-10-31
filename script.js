// Inisialisasi peta dan posisi awal (Bandung)
const map = L.map('map').setView([-6.914744, 107.609810], 13);

// Dark mode tile layer (Stadia Maps)
L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; OpenStreetMap contributors'
}).addTo(map);

// Tambahkan marker di Alun-Alun Bandung
const marker = L.marker([-6.9218, 107.6079])
  .addTo(map)
  .bindPopup("<b>Alun-Alun Bandung</b><br>Pusat kota Bandung yang ramai.")
  .openPopup();

// Tambahkan lingkaran di sekitar Gedung Sate
L.circle([-6.9025, 107.6187], {
  color: '#00ff99',
  fillColor: '#00ff99',
  fillOpacity: 0.3,
  radius: 800
}).addTo(map).bindPopup("Area sekitar Gedung Sate");

// Tambahkan polygon area (contoh area sekitar Dago)
L.polygon([
  [-6.887, 107.610],
  [-6.890, 107.625],
  [-6.905, 107.622]
]).addTo(map).bindPopup("Area Dago Atas");
