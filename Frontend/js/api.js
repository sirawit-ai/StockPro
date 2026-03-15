const { getAllLogs } = require("../../server/src/controllers/Inventory")
const { getDailySummary, adjustStock } = require("../../server/src/models/Inventory")

const BASE_URL = 'http://localhost:8500'

const api = {
  Products: {
    getAll: () => axios.get(`${BASE_URL}/products`),
    getById: (id) => axios.get(`${BASE_URL}/products/${id}`),
    create: (data) => axios.post(`${BASE_URL}/products`,data),
    remove: (id) => axios.delete(`${BASE_URL}/products/${id}`)
  },
  
  Inventory: {
    getAllLogs: () => axios.get(`${BASE_URL}/logs`),
    getDailySummary: () => axios.get(`${BASE_URL}/summary`),
    adjustStock: () => axios.post(`${BASE_URL}/adjust`)
  }

}