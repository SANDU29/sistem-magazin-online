const productList = [
  { id: 1, name: "Laptop Lenovo", price: 450 },
  { id: 2, name: "Telefon Samsung", price: 250 },
  { id: 3, name: "Casti Bluetooth", price: 50 },
  { id: 4, name: "Mouse Wireless", price: 20 },
  { id: 5, name: "Tastatura Mecanic��", price: 70 },
  { id: 6, name: "Monitor 24 inch", price: 150 },
  { id: 7, name: "Rucsac Laptop", price: 30 },
  { id: 8, name: "Router WiFi", price: 60 },
  { id: 9, name: "SSD 500GB", price: 80 },
  { id: 10, name: "HDD 1TB", price: 50 }
];

function getAll() {
  return productList;
}

function getById(id) {
  return productList.find(p => p.id === id);
}

// Cautare produse dupa nume (case-insensitive)
function searchByName(name) {
  if (!name) return [];
  const needle = String(name).toLowerCase();
  return productList.filter(p => p.name.toLowerCase().includes(needle));
}

// "Pipe" pentru a transforma numele in majuscule
function uppercaseNamePipe(input) {
  if (Array.isArray(input)) {
    return input.map(uppercaseNamePipe);
  }
  if (input && typeof input === "object" && Object.prototype.hasOwnProperty.call(input, "name")) {
    return { ...input, name: String(input.name).toUpperCase() };
  }
  return input;
}

module.exports = { getAll, getById, searchByName, uppercaseNamePipe };

