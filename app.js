document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // Live table search
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // Modal helpers
  window.openModal = (id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };
  window.closeModal = (id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  // Add Invoice Demo
  const invForm = document.getElementById('invoiceForm');
  if (invForm) {
    invForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const client = document.getElementById('invClient').value;
      const amount = Number(document.getElementById('invAmount').value).toLocaleString();
      const method = document.getElementById('invMethod').value;
      const tbody = document.getElementById('invoiceTableBody');
      const code = 'INV-' + Math.floor(1000 + Math.random() * 9000);
      const row = `<tr>
        <td><strong>${code}</strong></td>
        <td>${client}</td>
        <td>KES ${amount}</td>
        <td>${method}</td>
        <td><span class="badge badge-green">Paid & Reconciled</span></td>
        <td>Just now</td>
      </tr>`;
      tbody.insertAdjacentHTML('afterbegin', row);
      invForm.reset();
      closeModal('invoiceModal');
      alert('Invoice ' + code + ' generated and synced to General Ledger!');
    });
  }

  // Add Inventory Item Demo
  const stockForm = document.getElementById('stockForm');
  if (stockForm) {
    stockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sku = document.getElementById('stockSku').value;
      const name = document.getElementById('stockName').value;
      const cat = document.getElementById('stockCat').value;
      const qty = document.getElementById('stockQty').value;
      const price = Number(document.getElementById('stockPrice').value).toLocaleString();
      const tbody = document.getElementById('inventoryTableBody');
      const status = Number(qty) < 15 ? '<span class="badge badge-amber">Low Stock</span>' : '<span class="badge badge-green">In Stock</span>';
      const row = `<tr>
        <td><strong>${sku}</strong></td>
        <td>${name}</td>
        <td>${cat}</td>
        <td>${qty} units</td>
        <td>KES ${price}</td>
        <td>${status}</td>
      </tr>`;
      tbody.insertAdjacentHTML('afterbegin', row);
      stockForm.reset();
      closeModal('stockModal');
    });
  }
});
