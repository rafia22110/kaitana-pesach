var SS_ID = '1BS7UaZVjkhhGIQLJx-khOX7csKcX3pWyvwH9aC__-lM';
var SH_STU  = '\u05d2\u05d9\u05dc\u05d9\u05d5\u05df\u0031'; // גיליון1
var SH_MIS  = '\u05de\u05e9\u05d9\u05de\u05d5\u05ea';       // משימות
var SH_ANN  = '\u05de\u05d5\u05d3\u05e2\u05d5\u05ea';       // מודעות
var T_PASS  = 'teacher2026';

function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  var a = p.action || '';
  var r;
  try {
    if      (a == 'getStudent')       { r = getStudent(p.code); }
    else if (a == 'getStudentByName') { r = getStudentByName(p.name, p.klass); }
    else if (a == 'registerStudent')  { r = registerStudent(p); }
    else if (a == 'addPoints')        { r = addPoints(p); }
    else if (a == 'submitMission')    { r = submitMission(p); }
    else if (a == 'getLeaderboard')   { r = getLeaderboard(); }
    else if (a == 'getAnnouncements') { r = getAnnouncements(); }
    else if (a == 'getMissions')      { r = getMissions(); }
    else if (a == 'postAnnouncement') { r = postAnnouncement(p); }
    else if (a == 'updateStudent')    { r = updateStudent(p); }
    else                              { r = { ok: true, v: '2.2' }; }
  } catch(err) { r = { error: err.toString() }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function getStudent(code) {
  if (!code) return { found: false };
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d  = sh.getDataRange().getValues();
  var c  = String(code).trim().toUpperCase();
  for (var i = 1; i < d.length; i++) {
    if (String(d[i][2]).trim().toUpperCase() == c) {
      return { found:true, name:d[i][1], code:d[i][2], klass:d[i][3],
               points:Number(d[i][4])||0, stage:Number(d[i][5])||1,
               missions:Number(d[i][6])||0, tribe:d[i][7]||'' };
    }
  }
  return { found: false };
}

function getStudentByName(name, klass) {
  if (!name) return { found: false };
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d  = sh.getDataRange().getValues();
  var n  = dec(String(name).trim()).toLowerCase();
  var k  = klass ? String(klass).trim() : '';
  for (var i = 1; i < d.length; i++) {
    var rowName  = String(d[i][1]||'').trim().toLowerCase();
    var rowKlass = String(d[i][3]||'').trim();
    if (rowName == n && (!k || rowKlass == k)) {
      return { found:true, name:d[i][1], code:d[i][2], klass:d[i][3],
               points:Number(d[i][4])||0, stage:Number(d[i][5])||1,
               tribe:d[i][7]||'' };
    }
  }
  return { found: false };
}

function registerStudent(p) {
  var sh    = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var code  = p.code  ? String(p.code).trim().toUpperCase() : generateCode();
  var name  = p.name  ? dec(p.name)  : 'student';
  var klass = p.klass ? dec(p.klass) : 'v1';
  var tribe = p.tribe ? dec(p.tribe) : assignTribe();
  var ex = getStudent(code);
  if (ex.found) return { success:true, code:code, tribe:ex.tribe, exists:true };
  var now = new Date().toLocaleString('he-IL');
  sh.appendRow([now, name, code, klass, 0, 1, 0, tribe, now]);
  return { success:true, code:code, tribe:tribe };
}

function addPoints(p) {
  var sh  = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d   = sh.getDataRange().getValues();
  var c   = String(p.code||'').trim().toUpperCase();
  var pts = Number(p.points)||0;
  for (var i = 1; i < d.length; i++) {
    if (String(d[i][2]).trim().toUpperCase() == c) {
      var np = (Number(d[i][4])||0) + pts;
      sh.getRange(i+1,5).setValue(np);
      var st = 1;
      if (np>=400) st=7; else if (np>=300) st=6; else if (np>=230) st=5;
      else if (np>=170) st=4; else if (np>=110) st=3; else if (np>=60) st=2;
      sh.getRange(i+1,6).setValue(st);
      return { success:true, newPoints:np, stage:st };
    }
  }
  return { error:'not found' };
}

function submitMission(p) {
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_MIS);
  var now = new Date().toLocaleString('he-IL');
  sh.appendRow([now, p.code, dec(p.name||''), p.missionId, dec(p.missionTitle||''),
                dec(p.answer||''), Number(p.points)||0, 'pending']);
  if (p.autoApprove == 'true') addPoints({code:p.code, points:p.points});
  var sh2 = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d2  = sh2.getDataRange().getValues();
  var c   = String(p.code||'').trim().toUpperCase();
  for (var i = 1; i < d2.length; i++) {
    if (String(d2[i][2]).trim().toUpperCase() == c) {
      sh2.getRange(i+1,7).setValue((Number(d2[i][6])||0)+1);
    }
  }
  return { success:true };
}

function getLeaderboard() {
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d  = sh.getDataRange().getValues();
  var rows = [];
  for (var i = 1; i < d.length; i++) {
    if (d[i][1]) rows.push({ name:d[i][1], code:d[i][2], klass:d[i][3],
      points:Number(d[i][4])||0, stage:Number(d[i][5])||1,
      missions:Number(d[i][6])||0, tribe:d[i][7]||'' });
  }
  rows.sort(function(a,b){ return b.points-a.points; });
  return rows.slice(0,20);
}

function getAnnouncements() {
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_ANN);
  var d  = sh.getDataRange().getValues();
  var rows = [];
  for (var i = 1; i < d.length; i++) {
    if (d[i][0] && String(d[i][5]) != 'FALSE') {
      rows.push({date:d[i][0],title:d[i][1],body:d[i][2],type:d[i][3],fileUrl:d[i][4]||''});
    }
  }
  return rows.reverse().slice(0,10);
}

function postAnnouncement(p) {
  if (p.teacherPassword != T_PASS) return { error:'wrong password' };
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_ANN);
  var now = new Date().toLocaleString('he-IL');
  sh.appendRow([now, dec(p.title||''), dec(p.body||''), dec(p.type||'notice'), p.fileUrl||'', 'TRUE']);
  return { success:true };
}

function updateStudent(p) {
  var sh = SpreadsheetApp.openById(SS_ID).getSheetByName(SH_STU);
  var d  = sh.getDataRange().getValues();
  var c  = String(p.code||'').trim().toUpperCase();
  for (var i = 1; i < d.length; i++) {
    if (String(d[i][2]).trim().toUpperCase() == c) {
      if (p.name)  sh.getRange(i+1,2).setValue(dec(p.name));
      if (p.klass) sh.getRange(i+1,4).setValue(dec(p.klass));
      sh.getRange(i+1,9).setValue(new Date().toLocaleString('he-IL'));
      return { success:true };
    }
  }
  return { error:'not found' };
}

function getMissions() {
  return [
    {id:'plague1',title:'Plagues Research',day:'Day 2',points:40,icon:'🐸'},
    {id:'cups',   title:'Four Cups',       day:'Day 3',points:50,icon:'🍷'},
    {id:'art1',   title:'Sea Splitting',   day:'Day 4',points:60,icon:'🎨'},
    {id:'quiz1',  title:'Holiday Mitzvot', day:'Day 5',points:70,icon:'🍫'}
  ];
}

function generateCode() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var code = '';
  for (var i = 0; i < 6; i++) code += chars[Math.floor(Math.random()*chars.length)];
  return code;
}

function assignTribe() {
  var t = ['Judah','Benjamin','Levi','Reuven'];
  return t[Math.floor(Math.random()*t.length)];
}

function dec(s) {
  try { return decodeURIComponent(s); } catch(e) { return s; }
}
