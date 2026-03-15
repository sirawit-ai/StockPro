const {getConnection} = require('../config/db')

const findAll  = async () => {
    const conn =  await getConnection()
    const [rows] = await conn.query('SELECT * FROM Products')
    return rows
}

const findByID =  async (product_id) => {
    const conn =  await getConnection ()
    const [rows] = await conn.query('SELECT * FROM Products WHERE Products_id = ?',[product_id])
    return rows[0]
}

const create = async (data) => {
  const conn = await getConnection()
  const { Products_id, Product_name,Quantity,Min_stock} = data
  const [result] = await conn.query(
    'INSERT INTO Products (Products_id, Product_name, Quantity, Min_stock) VALUES (?, ?, ?, ?)',
    [Products_id,Product_name,Quantity,Min_stock]
  )
  return result
}



const remove = async (product_id) => {
  const conn = await getConnection()
  const [result] = await conn.query('DELETE FROM Products WHERE Products_id = ?', [parseInt(product_id)])
  return result
}

module.exports =  { findAll,findByID,create,remove }
