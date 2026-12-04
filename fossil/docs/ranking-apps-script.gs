// 化石発掘隊 ランキング（Google スプレッドシート + Apps Script）
// スプレッドシートの「拡張機能 → Apps Script」に、これをまるごと貼る。
// デプロイ → 新しいデプロイ → 種類「ウェブアプリ」、実行ユーザー「自分」、アクセス「全員」
// 出てきた URL（https://script.google.com/macros/s/…/exec）を js/config.js の RANKING_URL に入れる。

var SHEET = 'ranking';
var HEAD = ['playerId', 'name', 'title', 'avatar', 'cardBg', 'frame', 'partner', 'revived', 'great', 'wins', 'titles', 'best', 'digs', 'tower', 'shiny', 'partnerShiny', 'team', 'version', 'updated'];
var NUM = { revived: 1, great: 1, wins: 1, titles: 1, best: 1, digs: 1, tower: 1, shiny: 1 };

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  else sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(k, v) {
  if (NUM[k]) { var n = Number(v); return isFinite(n) ? Math.max(0, Math.min(999999, Math.floor(n))) : 0; }
  return String(v == null ? '' : v).slice(0, k === 'name' ? 8 : k === 'team' ? 300 : 40);
}

// 記録を送る（1人1行。同じ playerId なら上書き）
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.playerId || !/^[A-Za-z0-9_-]{6,20}$/.test(d.playerId)) return json_({ ok: false });
    var sh = sheet_();
    var row = HEAD.map(function (k) { return k === 'updated' ? new Date() : clean_(k, d[k]); });
    var ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();
    for (var i = 1; i < ids.length; i++) if (ids[i][0] === d.playerId) { sh.getRange(i + 1, 1, 1, HEAD.length).setValues([row]); return json_({ ok: true }); }
    sh.appendRow(row);
    return json_({ ok: true });
  } finally { lock.releaseLock(); }
}

// みんなの記録を返す
function doGet() {
  var sh = sheet_();
  var v = sh.getDataRange().getValues();
  var rows = [];
  for (var i = 1; i < v.length; i++) { var o = {}; for (var j = 0; j < HEAD.length; j++) o[HEAD[j]] = v[i][j]; if (o.playerId) rows.push(o); }
  return json_({ rows: rows });
}
