// src/db.js
const STORAGE_KEY = "guias_entrega_localdb_v1";

/* --- Funciones auxiliares --- */
function getData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* --- CRUD --- */
async function addGuide({ order_number, customer_name, address, status, file_name, file_data }) {
  const data = getData();
  const id = Date.now();
  const created_at = new Date().toISOString();
  data.push({ id, order_number, customer_name, address, status, created_at, file_name, file_data });
  saveData(data);
}

async function updateGuide(id, updatedFields) {
  const data = getData();
  const index = data.findIndex(g => g.id === id);
  if (index !== -1) {
    data[index] = { ...data[index], ...updatedFields };
    saveData(data);
  }
}

async function deleteGuide(id) {
  let data = getData();
  data = data.filter(g => g.id !== id);
  saveData(data);
}

async function getAllGuides() {
  return getData().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

async function getGuideById(id) {
  const data = getData();
  return data.find(g => g.id === id);
}

/* --- Export --- */
const dbApi = {
  addGuide,
  updateGuide,
  deleteGuide,
  getAllGuides,
  getGuideById
};

export default dbApi;
