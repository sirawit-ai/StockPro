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



// see exports at bottom of file
// ดึงรายละเอียดสินค้า IN/OUT วันนี้
const getDailySummaryDetail = async () => {
    const conn = await getConnection();
    const [rows] = await conn.query(`
        SELECT 
            p.Products_id,
            p.Product_name,
            p.Quantity        AS Current_Stock,
            p.Min_stock,
            COALESCE(SUM(CASE WHEN l.Action_type='IN'  THEN l.Amount ELSE 0 END),0) AS Total_IN,
            COALESCE(SUM(CASE WHEN l.Action_type='OUT' THEN l.Amount ELSE 0 END),0) AS Total_OUT
        FROM Products p
        LEFT JOIN Inventory_logs l
            ON p.Products_id = l.Product_id
            AND DATE(l.Created_at) = CURDATE()
        GROUP BY p.Products_id, p.Product_name, p.Quantity, p.Min_stock
        ORDER BY p.Product_name
    `);
    return rows;
};

// บันทึก snapshot ตอนกดปุ่ม
const saveSummary = async (summaryData) => {
    const conn = await getConnection();
    const { summary_date, total_in, total_out, net_change, detail_json, low_count } = summaryData;
    const [result] = await conn.query(
        `INSERT INTO Daily_summaries 
         (summary_date, total_in, total_out, net_change, detail_json, low_count)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [summary_date, total_in, total_out, net_change, JSON.stringify(detail_json), low_count]
    );
    return result;
};

// ดึงประวัติทั้งหมด (เรียงใหม่สุดก่อน)
const getSummaryHistory = async () => {
    const conn = await getConnection();
    const [rows] = await conn.query(
        `SELECT * FROM Daily_summaries ORDER BY snapshot_at DESC`
    );
    return rows;
};

module.exports = { findAll, getDailySummary, getDailySummaryDetail, saveSummary, getSummaryHistory, adjustStock };
