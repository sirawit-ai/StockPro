let allLogs = []

window.onload = async () => {
    await loadHistory()
}

async function loadHistory() {
    const tbody = document.getElementById('history-table-body')
    try {
        const res = await api.Inventory.getAllLogs()
        allLogs = res.data
        renderTable(allLogs)
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:red;">โหลดข้อมูลไม่สำเร็จ</td></tr>'
        console.error(err)
    }
}

function renderTable(data) {
    const tbody = document.getElementById('history-table-body')
    tbody.innerHTML = ''

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:#888;">ไม่มีประวัติการทำรายการ</td></tr>'
        return
    }

    data.forEach(log => {
        const isIn = log.Action_type === 'IN'
        const typeHtml = isIn
            ? '<span style="color:green;font-weight:600;">📥 IN</span>'
            : '<span style="color:red;font-weight:600;">📤 OUT</span>'

        const date = new Date(log.Created_at).toLocaleString('th-TH')

        tbody.innerHTML += `
        <tr>
            <td>${date}</td>
            <td>${log.Product_name}</td>
            <td>${typeHtml}</td>
            <td>${log.Amount}</td>
        </tr>`
    })
}

function filterLogs() {
    const keyword = document.getElementById('search-input').value.toLowerCase()
    const filtered = allLogs.filter(log =>
        log.Product_name.toLowerCase().includes(keyword)
    )
    renderTable(filtered)
}
