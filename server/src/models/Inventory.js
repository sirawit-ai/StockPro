const { getConnection } = require('../config/db');

const findAll = async () => {
    const conn = await getConnection();
    // JOIN กับตาราง Products เพื่อเอาชื่อสินค้ามาแสดงด้วย
    const [rows] = await conn.query(`
        SELECT l.*, p.Product_name 
        FROM Inventory_logs l 
        JOIN Products p ON l.Product_id = p.Products_id 
        ORDER BY l.Created_at DESC
    `)
    return rows;
}

// เพิ่มฟังก์ชันนี้ต่อจาก findAll ใน src/models/Inventory.js
const getDailySummary = async () => {
    const conn = await getConnection();
    const [rows] = await conn.query(`
        SELECT 
            Action_type, 
            SUM(Amount) as Total_Amount,
            COUNT(*) as Transaction_Count
        FROM Inventory_logs 
        WHERE DATE(Created_at) = CURDATE() 
        GROUP BY Action_type
    `)
    return rows;
}

const adjustStock = async (productId, type, amount) => {
    const conn = await getConnection();
    try {
        // เริ่ม Transaction (ถ้าบรรทัดไหนพัง มันจะยกเลิกทั้งหมด)
        await conn.beginTransaction();

        // 1. คำนวณค่าที่จะไปบวกหรือลบ (ถ้า OUT ให้ค่าเป็นลบ)
        const qtyChange = (type === 'IN') ? amount : -amount;

        // 2. อัปเดตยอดในตาราง Products (ใช้ Products_id ตาม DB ของคุณ)
        await conn.query(
            'UPDATE Products SET Quantity = Quantity + ? WHERE Products_id = ?',
            [qtyChange, productId]
        );

        // 3. บันทึกประวัติในตาราง Inventory_logs
        await conn.query(
            'INSERT INTO Inventory_logs (Product_id, Action_type, Amount) VALUES (?, ?, ?)',
            [productId, type, amount]
        );

        // ยืนยันการบันทึก
        await conn.commit();
        return true;
    } catch (error) {
        // ถ้าพัง ให้คืนค่าเดิมทั้งหมด
        await conn.rollback();
        throw error;
    }
};



module.exports = { findAll, getDailySummary , adjustStock };