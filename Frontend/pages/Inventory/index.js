let products = []

window.onload = async () => {
    await loadInventory()
}

async function loadInventory() {
    try {
        const res = await api.Products.getAll()
        products = res.data
        renderTable(products)
        populateDropdown(products)
    } catch (err) {
        document.getElementById('inventory-table-body').innerHTML =
            '<tr><td colspan="5" style="text-align:center;color:red;">โหลดข้อมูลไม่สำเร็จ</td></tr>'
        console.error(err)
    }
}

function renderTable(data) {
    const tbody = document.getElementById('inventory-table-body')
    tbody.innerHTML = ''

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;">ไม่มีข้อมูลสินค้า</td></tr>'
        return
    }

    data.forEach(p => {
        const isLow = p.Quantity < p.Min_stock
        const status = isLow
            ? '<span style="color:red;font-weight:600;">⚠ Low</span>'
            : '<span style="color:green;font-weight:600;">✔ OK</span>'

        tbody.innerHTML += `
        <tr>
            <td>${p.Products_id}</td>
            <td>${p.Product_name}</td>
            <td>${p.Quantity}</td>
            <td>${p.Min_stock}</td>
            <td>${status}</td>
        </tr>`
    })
}

function populateDropdown(data) {
    const select = document.getElementById('adj-product')
    // Keep placeholder option
    select.innerHTML = '<option value="">-- Select Product --</option>'
    data.forEach(p => {
        select.innerHTML += `<option value="${p.Products_id}">${p.Product_name} (Stock: ${p.Quantity})</option>`
    })
}

async function adjustStock() {
    const productId = document.getElementById('adj-product').value
    const type = document.getElementById('adj-type').value
    const amount = Number(document.getElementById('adj-amount').value)

    if (!productId) { alert('Please select a product'); return }
    if (!amount || amount <= 0) { alert('Please enter a valid amount'); return }

    try {
        await api.Inventory.adjustStock({ productId: Number(productId), type, amount })
        document.getElementById('adj-product').value = ''
        document.getElementById('adj-amount').value = ''
        await loadInventory()
    } catch (err) {
        alert('ปรับ Stock ไม่สำเร็จ: ' + (err.response?.data?.message || err.message))
    }
}

function filterInventory() {
    const keyword = document.getElementById('search-input').value.toLowerCase()
    const filtered = products.filter(p =>
        p.Product_name.toLowerCase().includes(keyword)
    )
    renderTable(filtered)
}
