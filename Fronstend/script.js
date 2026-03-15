/**
 * StockPro Dashboard Logic
 * Handles Inventory management, Alerts, and Daily Summaries.
 */

// 1. ข้อมูลสมมติ (เมื่อเขียน Backend ให้เปลี่ยนเป็นการดึงข้อมูลจาก Database ผ่าน fetch API)
let products = [
    { id: 1, name: "Arabica Coffee Beans", qty: 50, min: 20 },
    { id: 2, name: "Fresh Milk (1L)", qty: 8, min: 10 }
];

// เก็บประวัติการทำรายการ (สำหรับ Daily Summary)
let inventoryLogs = [];

/**
 * 2. Main Render Function
 * ทำหน้าที่วาดตารางและอัปเดตตัวเลขบน Dashboard ทั้งหมด
 */
function updateDashboard() {
    const tableBody = document.getElementById('product-table-body');
    const alertBanner = document.getElementById('low-stock-alert');
    const statTotal = document.getElementById('stat-total');
    const statLow = document.getElementById('stat-low');

    tableBody.innerHTML = ''; // ล้างข้อมูลเก่าก่อนวาดใหม่
    let lowStockCount = 0;

    products.forEach(item => {
        const isLow = item.qty <= item.min;
        if (isLow) lowStockCount++;

        // วาดแถวตาราง (Actions เรียงแถวเดียว: Input -> เขียว -> แดง)
        tableBody.innerHTML += `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td style="font-weight: bold; font-size: 1.1rem;">${item.qty}</td>
                <td style="color: #64748b;">${item.min}</td>
                <td>
                    <span style="color: ${isLow ? '#dc2626' : '#16a34a'}; font-weight: bold;">
                        ${isLow ? '⚠️ LOW STOCK' : '✅ STABLE'}
                    </span>
                </td>
                <td>
                    <div class="action-container">
                        <input type="number" id="input-${item.id}" class="input-qty" value="1" min="1">
                        <button class="btn-in" onclick="adjustStock(${item.id}, 'IN')">Stock In</button>
                        <button class="btn-out" onclick="adjustStock(${item.id}, 'OUT')">Stock Out</button>
                    </div>
                </td>
            </tr>
        `;
    });

    // อัปเดตตัวเลข Stats
    statTotal.innerText = products.length;
    statLow.innerText = lowStockCount;

    // การแจ้งเตือนแถบสีแดง (ถ้ามี Low Stock ให้โชว์)
    if (lowStockCount > 0) {
        alertBanner.style.display = 'flex';
    } else {
        alertBanner.style.display = 'none';
    }
}

/**
 * 3. Stock Adjustment Function (IN/OUT)
 */
function adjustStock(id, type) {
    const inputField = document.getElementById(`input-${id}`);
    const amount = parseInt(inputField.value);
    const product = products.find(p => p.id === id);

    if (!product || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    if (type === 'IN') {
        product.qty += amount;
        // บันทึกลง Log (เตรียมไว้ส่งไปตาราง Inventory_logs ใน PHP)
        inventoryLogs.push({
            type: 'STOCK IN',
            name: product.name,
            amount: amount,
            time: new Date().toLocaleTimeString()
        });
    } else if (type === 'OUT') {
        if (product.qty >= amount) {
            product.qty -= amount;
            inventoryLogs.push({
                type: 'STOCK OUT',
                name: product.name,
                amount: amount,
                time: new Date().toLocaleTimeString()
            });
        } else {
            alert("Error: Not enough stock available!");
            return;
        }
    }

    inputField.value = 1; // Reset input
    updateDashboard();    // รีเฟรชหน้าจอ
}

/**
 * 4. Add New Product Function
 */
function addItem() {
    const nameInput = document.getElementById('p-name');
    const qtyInput = document.getElementById('p-qty');
    const minInput = document.getElementById('p-min');

    const name = nameInput.value.trim();
    const qty = parseInt(qtyInput.value);
    const min = parseInt(minInput.value);

    if (name && !isNaN(qty)) {
        const newProduct = {
            id: Date.now(), // ใช้ timestamp เป็น ID ชั่วคราว
            name: name,
            qty: qty,
            min: min || 5
        };

        products.push(newProduct);
        updateDashboard();

        // ล้างค่าในฟอร์ม
        nameInput.value = '';
        qtyInput.value = '';
        minInput.value = '';
    } else {
        alert("Please fill in Product Name and Stock.");
    }
}

/**
 * 5. Daily Summary Function (ปุ่มสีน้ำเงินมุมซ้ายล่าง)
 */
function showDailySummary() {
    if (inventoryLogs.length === 0) {
        alert("No transactions recorded today.");
        return;
    }

    let summaryText = "📊 Daily Transaction Summary\n\n";
    let totalIn = 0;
    let totalOut = 0;

    inventoryLogs.forEach((log, index) => {
        summaryText += `${index + 1}. [${log.time}] ${log.type}: ${log.name} (${log.amount} units)\n`;
        if (log.type === 'STOCK IN') totalIn += log.amount;
        else totalOut += log.amount;
    });

    summaryText += `\n----------------------------\n`;
    summaryText += `Total Restocked: ${totalIn}\n`;
    summaryText += `Total Withdrawn: ${totalOut}`;

    alert(summaryText);
}

// เริ่มต้นโหลดหน้าเว็บครั้งแรก
window.onload = updateDashboard;