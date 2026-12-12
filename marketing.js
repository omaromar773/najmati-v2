/* ====== marketing.js | وحدة التسويق والعمولات لمنصة نجمتي ====== */
(function () {
  if (window.__njMarketingLoaded) return;
  window.__njMarketingLoaded = true;

  const PASS = 'omar1989';
  const STORAGE_KEY = 'nj_marketing_affiliates_v1';

  const style = document.createElement('style');
  style.textContent = `
    #njMktTrigger {
      position: fixed;
      bottom: 86px;
      right: 14px;
      z-index: 9991;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      color: #fff;
      border: none;
      border-radius: 50px;
      padding: 9px 14px;
      font-family: 'Cairo', 'Tajawal', sans-serif;
      font-size: 12px;
      font-weight: 800;
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.35);
      cursor: pointer;
    }
    #njMktModal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9995;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      overflow-y: auto;
      padding: 16px;
      font-family: 'Cairo', 'Tajawal', sans-serif;
      direction: rtl;
    }
    .nj-mkt-box {
      max-width: 540px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 18px;
      padding: 18px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.22);
      color: #1e293b;
    }
    .nj-mkt-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 10px;
      margin-bottom: 14px;
    }
    .nj-mkt-head h3 { margin: 0; font-size: 16px; color: #4f46e5; }
    .nj-mkt-close {
      background: #f1f5f9; border: none; border-radius: 50%;
      width: 32px; height: 32px; font-size: 16px; cursor: pointer;
    }
    .nj-mkt-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }
    .nj-mkt-field label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 4px; color: #475569; }
    .nj-mkt-field input {
      width: 100%; box-sizing: border-box; padding: 8px 10px;
      border: 1.5px solid #cbd5e1; border-radius: 10px;
      font-family: inherit; font-size: 13px;
    }
    .nj-mkt-summary {
      background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;
      padding: 12px; margin-bottom: 14px; font-size: 13px; line-height: 1.8;
    }
    .nj-mkt-btn {
      width: 100%; background: #4f46e5; color: #fff; border: none;
      border-radius: 10px; padding: 10px; font-family: inherit;
      font-size: 13px; font-weight: 800; cursor: pointer; margin-bottom: 14px;
    }
    .nj-mkt-table-wrap { overflow-x: auto; }
    .nj-mkt-table {
      width: 100%; border-collapse: collapse; font-size: 12px; text-align: right;
    }
    .nj-mkt-table th, .nj-mkt-table td {
      padding: 8px 6px; border-bottom: 1px solid #e2e8f0;
    }
    .nj-mkt-table th { background: #f1f5f9; color: #334155; }
    .nj-mkt-del {
      background: #fee2e2; color: #dc2626; border: none;
      border-radius: 6px; padding: 3px 7px; font-size: 11px; cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const trigger = document.createElement('button');
  trigger.id = 'njMktTrigger';
  trigger.type = 'button';
  trigger.textContent = '💼 التسويق والعمولات';
  document.body.appendChild(trigger);

  const modal = document.createElement('div');
  modal.id = 'njMktModal';
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="nj-mkt-box">
      <div class="nj-mkt-head">
        <h3>💼 لوحة التسويق والعمولات — نجمتي</h3>
        <button type="button" class="nj-mkt-close" data-close="true">✕</button>
      </div>

      <div class="nj-mkt-grid">
        <div class="nj-mkt-field">
          <label>سعر الاشتراك ($)</label>
          <input id="njPrice" type="number" value="10" min="0" step="0.5">
        </div>
        <div class="nj-mkt-field">
          <label>نسبة العمولة (%)</label>
          <input id="njRate" type="number" value="20" min="0" max="100">
        </div>
        <div class="nj-mkt-field">
          <label>اسم المسوّق / المدرسة</label>
          <input id="njName" type="text" placeholder="مثال: أ. سامر">
        </div>
        <div class="nj-mkt-field">
          <label>عدد المشتركين</label>
          <input id="njCount" type="number" value="1" min="1">
        </div>
      </div>

      <div class="nj-mkt-summary" id="njCalcSummary"></div>
      <button type="button" class="nj-mkt-btn" id="njAddRowBtn">➕ إضافة إلى جدول التسويق</button>

      <div class="nj-mkt-table-wrap">
        <table class="nj-mkt-table">
          <thead>
            <tr>
              <th>المسوّق</th>
              <th>الطلاب</th>
              <th>العمولة</th>
              <th>الصافي</th>
              <th>حذف</th>
            </tr>
          </thead>
          <tbody id="njMktTbody"></tbody>
        </table>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  function loadRows() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  }
  function saveRows(rows) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }

  function updatePreview() {
    const price = parseFloat(document.getElementById('njPrice').value) || 0;
    const rate = parseFloat(document.getElementById('njRate').value) || 0;
    const count = parseInt(document.getElementById('njCount').value) || 0;
    const gross = price * count;
    const comm = (gross * rate) / 100;
    const net = gross - comm;
    document.getElementById('njCalcSummary').innerHTML =
      `إجمالي المبيعات: <b>$${gross.toFixed(2)}</b> | عمولة المسوّق: <b style="color:#d97706">$${comm.toFixed(2)}</b> | صافي المنصة: <b style="color:#16a34a">$${net.toFixed(2)}</b>`;
  }

  function renderTable() {
    const rows = loadRows();
    const tbody = document.getElementById('njMktTbody');
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#94a3b8;">لا يوجد مسوّقون مسجلون بعد</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map((r, i) => `
      <tr>
        <td><b>${r.name}</b></td>
        <td>${r.count}</td>
        <td style="color:#d97706;font-weight:700;">$${r.comm.toFixed(2)}</td>
        <td style="color:#16a34a;font-weight:700;">$${r.net.toFixed(2)}</td>
        <td><button type="button" class="nj-mkt-del" data-idx="${i}">حذف</button></td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.nj-mkt-del').forEach(btn => {
      btn.onclick = () => {
        const list = loadRows();
        list.splice(parseInt(btn.dataset.idx), 1);
        saveRows(list);
        renderTable();
      };
    });
  }

  ['njPrice', 'njRate', 'njCount'].forEach(id => {
    document.getElementById(id).addEventListener('input', updatePreview);
  });

  document.getElementById('njAddRowBtn').onclick = () => {
    const name = document.getElementById('njName').value.trim();
    if (!name) return alert('يرجى كتابة اسم المسوّق أو المدرسة');
    const price = parseFloat(document.getElementById('njPrice').value) || 0;
    const rate = parseFloat(document.getElementById('njRate').value) || 0;
    const count = parseInt(document.getElementById('njCount').value) || 1;
    const gross = price * count;
    const comm = (gross * rate) / 100;
    const net = gross - comm;
    const rows = loadRows();
    rows.unshift({ name, count, comm, net });
    saveRows(rows);
    document.getElementById('njName').value = '';
    renderTable();
  };

  trigger.onclick = () => {
    const entered = prompt('أدخل كلمة مرور لوحة التسويق:');
    if (entered === PASS) {
      updatePreview();
      renderTable();
      modal.style.display = 'block';
    } else if (entered !== null) {
      alert('كلمة المرور غير صحيحة');
    }
  };

  modal.querySelector('.nj-mkt-close').onclick = () => {
    modal.style.display = 'none';
  };
})();
