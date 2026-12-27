/**
 * Kemanain - Google Sheets Cloud Sync Backend (Google Apps Script)
 * Cara pakai:
 * 1. Buka Google Sheets baru -> menu Ekstensi -> Apps Script.
 * 2. Hapus kode default, tempel seluruh kode ini, lalu klik Simpan.
 * 3. Klik Terapkan (Deploy) -> Deployment baru -> Jenis: Aplikasi web.
 *    - Jalankan sebagai: Saya (Me)
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 4. Salin URL Aplikasi web (berakhiran /exec) dan tempel ke menu Pengaturan di aplikasi Kemanain.
 */

const SHEETS_SCHEMA = {
  Transactions: ['id', 'date', 'time', 'type', 'description', 'amount', 'category', 'account', 'toAccount', 'note'],
  Accounts: ['id', 'name', 'type', 'initialBalance'],
  Budgets: ['category', 'limit'],
  Planned: ['id', 'title', 'amount', 'category', 'account', 'dueDay', 'paidMonths'],
  Savings: ['id', 'name', 'target', 'current', 'emoji'],
  Debts: ['id', 'person', 'kind', 'amount', 'note', 'settled', 'date'],
  Dictionary: ['keyword', 'category'],
  Meta: ['key', 'value']
};

function getOrCreateSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#e6f4f1');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function initAllSheets_(ss) {
  Object.keys(SHEETS_SCHEMA).forEach(function (name) {
    getOrCreateSheet_(ss, name, SHEETS_SCHEMA[name]);
  });
}

function readSheetObjects_(ss, name) {
  const sheet = getOrCreateSheet_(ss, name, SHEETS_SCHEMA[name]);
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const headers = values[0];
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row.every(function (cell) { return cell === '' || cell === null; })) continue;
    const obj = {};
    headers.forEach(function (h, idx) {
      obj[h] = row[idx];
    });
    rows.push(obj);
  }
  return rows;
}

function writeSheetObjects_(ss, name, items) {
  const headers = SHEETS_SCHEMA[name];
  const sheet = getOrCreateSheet_(ss, name, headers);
  sheet.clearContents();
  const matrix = [headers];
  (items || []).forEach(function (item) {
    matrix.push(headers.map(function (h) {
      const val = item[h];
      if (val === undefined || val === null) return '';
      if (typeof val === 'object') return JSON.stringify(val);
      return val;
    }));
  });
  const range = sheet.getRange(1, 1, matrix.length, headers.length);
  if (name === 'Transactions' || name === 'Debts') {
    const dateIdx = headers.indexOf('date') + 1;
    const timeIdx = headers.indexOf('time') + 1;
    if (dateIdx > 0) sheet.getRange(2, dateIdx, Math.max(1, matrix.length - 1), 1).setNumberFormat('@');
    if (timeIdx > 0) sheet.getRange(2, timeIdx, Math.max(1, matrix.length - 1), 1).setNumberFormat('@');
  }
  range.setValues(matrix);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#e6f4f1');
  sheet.setFrozenRows(1);
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    initAllSheets_(ss);

    const tz = ss.getSpreadsheetTimeZone() || 'Asia/Jakarta';
    function fmtDate_(v) {
      if (v instanceof Date) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
      return String(v || '');
    }
    function fmtTime_(v) {
      if (v instanceof Date) return Utilities.formatDate(v, tz, 'HH:mm');
      return String(v || '00:00');
    }

    const transactions = readSheetObjects_(ss, 'Transactions').map(function (t) {
      return {
        id: String(t.id),
        date: fmtDate_(t.date),
        time: fmtTime_(t.time),
        type: String(t.type || 'expense'),
        description: String(t.description || ''),
        amount: Number(t.amount || 0),
        category: String(t.category || 'Lainnya'),
        account: String(t.account || 'Tunai'),
        toAccount: String(t.toAccount || ''),
        note: String(t.note || '')
      };
    });

    const accounts = readSheetObjects_(ss, 'Accounts').map(function (a) {
      return {
        id: String(a.id),
        name: String(a.name),
        type: String(a.type || 'bank'),
        initialBalance: Number(a.initialBalance || 0)
      };
    });

    const budgetsArr = readSheetObjects_(ss, 'Budgets');
    const budgets = {};
    budgetsArr.forEach(function (b) {
      if (b.category) budgets[String(b.category)] = Number(b.limit || 0);
    });

    const planned = readSheetObjects_(ss, 'Planned').map(function (p) {
      let paidMonths = [];
      try {
        paidMonths = p.paidMonths ? JSON.parse(String(p.paidMonths)) : [];
      } catch (err) {
        paidMonths = [];
      }
      return {
        id: String(p.id),
        title: String(p.title),
        amount: Number(p.amount || 0),
        category: String(p.category || 'Tagihan'),
        account: String(p.account || 'BCA'),
        dueDay: Number(p.dueDay || 1),
        paidMonths: Array.isArray(paidMonths) ? paidMonths : []
      };
    });

    const savings = readSheetObjects_(ss, 'Savings').map(function (s) {
      return {
        id: String(s.id),
        name: String(s.name),
        target: Number(s.target || 0),
        current: Number(s.current || 0),
        emoji: String(s.emoji || '🎯')
      };
    });

    const debts = readSheetObjects_(ss, 'Debts').map(function (d) {
      return {
        id: String(d.id),
        person: String(d.person),
        kind: String(d.kind || 'owe'),
        amount: Number(d.amount || 0),
        note: String(d.note || ''),
        settled: d.settled === true || String(d.settled).toLowerCase() === 'true',
        date: String(d.date || '')
      };
    });

    const dictArr = readSheetObjects_(ss, 'Dictionary');
    const dictionary = {};
    dictArr.forEach(function (d) {
      if (d.keyword) dictionary[String(d.keyword).toLowerCase()] = String(d.category);
    });

    const metaArr = readSheetObjects_(ss, 'Meta');
    const meta = {};
    metaArr.forEach(function (m) {
      if (m.key) meta[String(m.key)] = m.value;
    });

    return jsonOut_({
      ok: true,
      updatedAt: meta.updatedAt || '',
      data: {
        transactions: transactions,
        accounts: accounts,
        monthlyBudget: Number(meta.monthlyBudget || 0),
        categoryBudgets: budgets,
        planned: planned,
        savings: savings,
        debts: debts,
        dictionary: dictionary
      }
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    initAllSheets_(ss);

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);
    const data = payload.data || {};

    writeSheetObjects_(ss, 'Transactions', data.transactions || []);
    writeSheetObjects_(ss, 'Accounts', data.accounts || []);

    const budgetRows = Object.keys(data.categoryBudgets || {}).map(function (cat) {
      return { category: cat, limit: Number(data.categoryBudgets[cat] || 0) };
    });
    writeSheetObjects_(ss, 'Budgets', budgetRows);

    writeSheetObjects_(ss, 'Planned', data.planned || []);
    writeSheetObjects_(ss, 'Savings', data.savings || []);
    writeSheetObjects_(ss, 'Debts', data.debts || []);

    const dictRows = Object.keys(data.dictionary || {}).map(function (kw) {
      return { keyword: kw, category: data.dictionary[kw] };
    });
    writeSheetObjects_(ss, 'Dictionary', dictRows);

    const nowIso = new Date().toISOString();
    writeSheetObjects_(ss, 'Meta', [
      { key: 'monthlyBudget', value: Number(data.monthlyBudget || 0) },
      { key: 'updatedAt', value: nowIso }
    ]);

    return jsonOut_({ ok: true, updatedAt: nowIso });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
