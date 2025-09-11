
const userList = [
  { id: 1, name: "Ion Popescu", role: "user" },
  { id: 2, name: "Maria Ionescu", role: "admin" }
];

function getAll() {
  return userList;
}

function getById(id) {
  return userList.find(u => u.id === id);
}

module.exports = { getAll, getById };
