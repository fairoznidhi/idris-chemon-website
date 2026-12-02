/**
 * Idris Chemon website — contact form → Google Sheet
 * Paste this into Extensions → Apps Script of your Google Sheet, then Deploy as a Web app.
 */
const SHEET_NAME = 'Messages';
const HEADERS = ['Date & Time', 'Name', 'Mobile', 'Subject', 'Message', 'Language', 'Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#166534').setFontColor('#ffffff');
      sheet.setFrozenRows(1);
    }
    const p = e.parameter;
    // Honeypot: bots fill the hidden "website" field, humans don't
    if (p.website) return json({ ok: true });

    // Prefix with ' so Sheets keeps leading zeros and doesn't run formulas
    const clean = v => "'" + String(v || '').slice(0, 2000);
    sheet.appendRow([
      new Date(),
      clean(p.name),
      clean(p.phone),
      clean(p.subject),
      clean(p.message),
      clean(p.lang),
      'New',
    ]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
