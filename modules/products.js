// Lista de produse
const productList = [
  { id: 1, name: "Laptop Lenovo", price: 450 },
  { id: 2, name: "Telefon Samsung", price: 250 },
  { id: 3, name: "Casti Bluetooth", price: 50 },
  { id: 4, name: "Mouse Wireless", price: 20 },
  { id: 5, name: "Tastatura Mecanică", price: 70 },
  { id: 6, name: "Monitor 24 inch", price: 150 },
  { id: 7, name: "Rucsac Laptop", price: 30 },
  { id: 8, name: "Router WiFi", price: 60 },
  { id: 9, name: "SSD 500GB", price: 80 },
  { id: 10, name: "HDD 1TB", price: 50 }
];

// Returnează toate produsele
function getAll() {
  return productList;
}

// Returnează produs după id
function getById(id) {
  return productList.find(p => p.id === id);
}

module.exports = { getAll, getById };
