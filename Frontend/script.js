let products = []

window.onload = async () => {
    await loadDashboard()
}

async function loadDashboard() {
    try {
        const res = await api.Products.getAll()
        products = res.data
        renderTable(products)
        updateStats()
        checkLowStock()
    } catch (err) {
        console.error('โหลดข้อมูลไม่สำเร็จ:', err)
    }
}

function renderTable(data) {
    const table = document.getElementById('product-table-body')
    table.innerHTML = ''
    if (data.length === 0) {
        table.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;">ไม่มีข้อมูลสินค้า</td></tr>'
        return
    }
    data.forEach(p => {
        const isLow = p.Quantity < p.Min_stock
        const status = isLow
            ? '<span style="color:red;font-weight:600;">⚠ Low</span>'
            : '<span style="color:green;font-weight:600;">✔ OK</span>'
        table.innerHTML += `
        <tr>
            <td>${p.Product_name}</td>
            <td>${p.Quantity}</td>
            <td>${p.Min_stock}</td>
            <td>${status}</td>
            <td><button class="btn-delete" onclick="deleteItem(${p.Products_id})">Delete</button></td>
        </tr>`
    })
}

async function addItem() {
    const name  = document.getElementById('p-name').value.trim()
    const stock = document.getElementById('p-qty').value
    const min   = document.getElementById('p-min').value
    if (!name || stock === '' || min === '') { alert('Please fill all fields'); return }
    try {
        await api.Products.create({ Product_name: name, Quantity: Number(stock), Min_stock: Number(min) })
        document.getElementById('p-name').value = ''
        document.getElementById('p-qty').value  = ''
        document.getElementById('p-min').value  = ''
        await loadDashboard()
    } catch (err) {
        alert('เพิ่มสินค้าไม่สำเร็จ: ' + (err.response?.data?.message || err.message))
    }
}

async function deleteItem(id) {
    if (!confirm('ยืนยันการลบสินค้านี้?')) return
    try {
        await api.Products.remove(id)
        await loadDashboard()
    } catch (err) {
        alert('ลบสินค้าไม่สำเร็จ: ' + (err.response?.data?.message || err.message))
    }
}

function updateStats() {
    document.getElementById('stat-total').innerText = products.length
    const low = products.filter(p => p.Quantity < p.Min_stock)
    document.getElementById('stat-low').innerText = low.length
}

function checkLowStock() {
    const low    = products.filter(p => p.Quantity < p.Min_stock)
    const banner = document.getElementById('low-stock-alert')
    if (low.length > 0) {
        banner.style.display = 'flex'
        banner.innerHTML = `<i class="fas fa-exclamation-circle"></i> Low Stock Warning! (${low.length} item${low.length > 1 ? 's' : ''})`
    } else {
        banner.style.display = 'none'
    }
}

function filterProducts() {
    const kw = document.getElementById('search-input').value.toLowerCase()
    renderTable(products.filter(p => p.Product_name.toLowerCase().includes(kw)))
}

// ─── กดปุ่ม Daily Summary ───────────────────────────────────
async function showDailySummary() {
    try {
        // บันทึก snapshot ก่อน แล้วค่อยเปิดหน้า PHP
        await api.Inventory.saveDailySummary()
        window.location.href = './pages/DailySummary/index.html'
    } catch (err) {
        // ถ้า server ไม่รองรับ save ก็ยังเปิดหน้าได้
        console.warn('Save snapshot failed (non-critical):', err.message)
        window.location.href = './pages/DailySummary/index.html'
    }
}
