const firebaseConfig = { apiKey: "AIzaSyBw4o7VK9kyryadMI-e2VZzrZ5meHTtgVU", authDomain: "daurin-1.firebaseapp.com", databaseURL: "https://daurin-1-default-rtdb.asia-southeast1.firebasedatabase.app", projectId: "daurin-1", storageBucket: "daurin-1.firebasestorage.app", messagingSenderId: "543402968328", appId: "1:543402968328:web:698c73f7c5b8076cbfd8bd" };
 
firebase.initializeApp(firebaseConfig); const database = firebase.database();
 
function submitSetor() {
  console.log("SUMMIT DIPANGGIL");
  const nama = document.getElementById('nama').value; const barang = document.getElementById('barang').value; const berat = document.getElementById('berat').value; const hari = document.getElementById('hari').value; const jam = document.getElementById('jam').value;
 
if (!nama || !barang || !berat || !hari || !jam) { alert('Lengkapi semua data'); return; }
 
database.ref('setoran').push({ nama, barang, berat, hari, jam, waktu: Date.now() }).then(() => { alert("Data Masuk"); document.querySelector('form').reset(); }).catch(err => { alert("Error Firebase"); console.error(Err); }); }