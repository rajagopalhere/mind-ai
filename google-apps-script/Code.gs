/**
 * MIND-AI (undergraduate edition) — Google Sheet receiver
 *
 * Paste this whole file into Extensions → Apps Script of a new Google Sheet,
 * then Deploy → New deployment → Web app (Execute as: Me; Who has access: Anyone).
 * Copy the web app URL (it ends in /exec) into the app's Researcher dashboard → Settings.
 *
 * Each finished session creates or updates:
 *   Summary  – one row per session (scores, path, challenge scores, totals)
 *   Lessons  – one row per lesson per session
 *   Events   – one row per logged event (clicks, screen views, answers) for interaction-pattern analysis
 *   Test     – rows from the dashboard's "Send a test row" button
 * Sending the same session again replaces its earlier rows, so there are no duplicates.
 */

// Set to true to also save each full session as a .json file in a Drive folder.
var SAVE_JSON_FILES = false;
var JSON_FOLDER_NAME = 'MIND-AI UG sessions (JSON)';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (data.kind === 'test') {
      appendRows_(ss, 'Test', [{ received_at: new Date().toISOString(), sent_at: data.time || '' }]);
      return out_('ok');
    }
    if (data.kind !== 'mind-ai-ug-session') return out_('ignored');
    var id = data.summary.session_id;
    var summary = data.summary;
    summary.received_at = new Date().toISOString();
    upsertRow_(ss, 'Summary', summary, id);
    replaceRows_(ss, 'Lessons', data.lessons || [], id);
    replaceRows_(ss, 'Events', data.events || [], id);
    if (SAVE_JSON_FILES && data.session) saveJson_(data.session);
    return out_('ok');
  } catch (err) {
    return out_('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out_('MIND-AI receiver is running. The app sends data with POST.');
}

function out_(msg) {
  return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT);
}

function sheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

// Makes sure the header row has every key in rows; returns the header list.
function headers_(sh, rows) {
  var lastCol = sh.getLastColumn();
  var head = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].filter(String) : [];
  var added = false;
  rows.forEach(function (r) {
    Object.keys(r).forEach(function (k) {
      if (head.indexOf(k) < 0) { head.push(k); added = true; }
    });
  });
  if (added || !lastCol) {
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return head;
}

function toRow_(head, r) {
  return head.map(function (k) { var v = r[k]; return v === undefined || v === null ? '' : v; });
}

function appendRows_(ss, name, rows) {
  if (!rows.length) return;
  var sh = sheet_(ss, name);
  var head = headers_(sh, rows);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, head.length)
    .setValues(rows.map(function (r) { return toRow_(head, r); }));
}

// Row numbers (1-based) whose first column equals id.
function rowsFor_(sh, id) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return [];
  var col = sh.getRange(2, 1, n, 1).getValues();
  var out = [];
  for (var i = 0; i < col.length; i++) if (String(col[i][0]) === String(id)) out.push(i + 2);
  return out;
}

function upsertRow_(ss, name, row, id) {
  var sh = sheet_(ss, name);
  var head = headers_(sh, [row]);
  var hit = rowsFor_(sh, id);
  var values = [toRow_(head, row)];
  if (hit.length) sh.getRange(hit[0], 1, 1, head.length).setValues(values);
  else sh.getRange(sh.getLastRow() + 1, 1, 1, head.length).setValues(values);
}

function replaceRows_(ss, name, rows, id) {
  var sh = sheet_(ss, name);
  var hit = rowsFor_(sh, id);
  // Rows for one session are written together, so delete them from the bottom up in blocks.
  for (var i = hit.length - 1; i >= 0;) {
    var end = hit[i], start = end;
    while (i > 0 && hit[i - 1] === start - 1) { i--; start--; }
    sh.deleteRows(start, end - start + 1);
    i--;
  }
  appendRows_(ss, name, rows);
}

function saveJson_(session) {
  var it = DriveApp.getFoldersByName(JSON_FOLDER_NAME);
  var folder = it.hasNext() ? it.next() : DriveApp.createFolder(JSON_FOLDER_NAME);
  var name = ('mind-ai-ug_' + session.participant_code + '_' + session.session_id + '.json').replace(/[^A-Za-z0-9_.-]/g, '_');
  var old = folder.getFilesByName(name);
  while (old.hasNext()) old.next().setTrashed(true);
  folder.createFile(name, JSON.stringify(session, null, 2), 'application/json');
}
