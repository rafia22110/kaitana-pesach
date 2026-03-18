// ============================================================
//  escape-rooms.js — 4 חֲדָרִים אֲמִיתִּיִּים + מֵצַב קְבוּצָתִי
//  חֲדַר בְּרִיחָה פֶּסַח תשפ\"ו
// ============================================================

// ============================================================
//  STATE מרכזי
// ============================================================
var ER = {
  currentRoom: 0,       // 1-4
  groupCode: '',         // קוד קבוצה
  groupName: '',
  startTime: 0,
  roomTimes: [],
  totalPoints: 0,
  hintsUsed: 0,

  // state לכל חדר
  room1: { solved: false, attempts: 0, currentPuzzleIndex: 0 },
  room2: { solved: false, found: { scarab: false, crook: false, flail: false }, clickCount: 0 },
  room3: { solved: false, currentPos: 0, path: [], wrongSteps: 0 },
  room4: { solved: false, rings: { outer: 0, middle: 45, inner: 180 } }
};

// ============================================================
//  פתיחת חדר הבריחה — entrance
// ============================================================
function openEscapeRooms() {
  var overlay = document.getElementById('escape-overlay');
  if (!overlay) {
    buildEscapeOverlay();
  }
  document.getElementById('escape-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  showEscapeIntro();
}

function closeEscapeRooms() {
  var overlay = document.getElementById('escape-overlay');
  if (overlay) overlay.style.display = 'none';
  document.body.style.overflow = '';
}

// ============================================================
//  בניית ה-overlay המרכזי
// ============================================================
function buildEscapeOverlay() {
  var div = document.createElement('div');
  div.id = 'escape-overlay';
  div.style.cssText = [
    'position:fixed','inset:0','z-index:9999',
    'display:none','align-items:center','justify-content:center',
    'background:rgba(0,0,0,0.97)','overflow-y:auto'
  ].join(';');
  div.innerHTML = '<div id="escape-inner" style="width:100%;max-width:480px;min-height:100vh;margin:0 auto;position:relative;"></div>';
  document.body.appendChild(div);
}

function setEscapeContent(html) {
  var inner = document.getElementById('escape-inner');
  if (inner) inner.innerHTML = html;
}

// ============================================================
//  מסך פתיחה + בחירת מצב
// ============================================================
function showEscapeIntro() {
  setEscapeContent([
    '<div style="min-height:100vh;background:linear-gradient(180deg,#0a0a14 0%,#1a0a00 100%);color:#fff;font-family:Heebo,sans-serif;padding:32px 20px;text-align:center;direction:rtl;">',

    // כפתור סגירה
    '<button onclick="closeEscapeRooms()" style="position:absolute;top:16px;left:16px;background:rgba(255,255,255,0.1);border:none;color:#fff;font-size:20px;width:36px;height:36px;border-radius:50%;cursor:pointer;">✕</button>',

    // לוגו
    '<div style="font-size:64px;margin-bottom:8px;">🏛️</div>',
    '<h1 style="font-size:28px;font-weight:900;color:#FFD700;margin:0 0 4px;text-shadow:0 0 20px rgba(255,215,0,0.5);">חֶדֶר הַבְּרִיחָה</h1>',
    '<p style="color:#13ecc8;font-size:14px;letter-spacing:3px;margin:0 0 32px;">פֶּסַח תשפ\"ו — 4 חֲדָרִים</p>',

    // תיאור החדרים
    '<div style="display:grid;gap:10px;margin-bottom:32px;">',
      roomPreviewCard(1,'🚪','כְּנִיסָה לַפִּירָמִידָה','חֵיד כְּתַב חַרְטּוּמִים'),
      roomPreviewCard(2,'💎','חֲדַר הָאוֹצָר','מְצָא אֶת הַמַּטְמוֹן'),
      roomPreviewCard(3,'⚡','הֵיכַל הַמַּלְכּוֹדוֹת','נַוֵּט בֵּין הָאֲרִיחִים'),
      roomPreviewCard(4,'☥','חֲדַר הַקְּבוּרָה','יַשֵּׁר אֶת טַבְּעוֹת הָאֵנֶרְגְּיָה'),
    '</div>',

    // מצב קבוצתי
    '<div style="background:rgba(19,236,200,0.08);border:1px solid rgba(19,236,200,0.3);border-radius:16px;padding:20px;margin-bottom:24px;">',
      '<div style="font-size:18px;font-weight:700;color:#13ecc8;margin-bottom:12px;">👥 מֵצַב קְבוּצָתִי</div>',
      '<p style="font-size:13px;color:rgba(255,255,255,0.7);margin:0 0 12px;line-height:1.6;">',
        'צַוֶּות אֶחָד מְנַהֵל — הַשְּׁאָרִים רוֹאִים בְּשִׁיתּוּף מָסָךְ בְּזוּם.',
        '<br>לְחַצּוּ "יְצֹר חֶדֶר" כְּדֵי לְקַבֵּל קוֹד לַחֲבֵרִים.',
      '</p>',
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">',
        '<button onclick="createGroupRoom()" style="background:linear-gradient(135deg,#13ecc8,#0077b6);color:#000;font-weight:800;font-size:15px;padding:12px 24px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">',
          '✨ יְצֹר חֶדֶר חָדָשׁ',
        '</button>',
        '<button onclick="showJoinRoom()" style="background:rgba(255,255,255,0.1);color:#fff;font-weight:700;font-size:15px;padding:12px 24px;border:1px solid rgba(255,255,255,0.3);border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">',
          '🔑 הִצְטָרֵף לְחֶדֶר',
        '</button>',
      '</div>',
    '</div>',

    // כפתור התחל לבד
    '<button onclick="startEscapeAlone()" style="width:100%;background:rgba(255,215,0,0.15);color:#FFD700;font-weight:700;font-size:16px;padding:16px;border:1px solid rgba(255,215,0,0.4);border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">',
      '🏃 שְׂחַק לְבַד',
    '</button>',

    '</div>'
  ].join(''));
}

function roomPreviewCard(num, icon, title, desc) {
  var colors = ['','#FFD700','#13ecc8','#ff6b6b','#c084fc'];
  return [
    '<div style="display:flex;align-items:center;gap:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:12px 16px;text-align:right;">',
      '<div style="font-size:28px;flex-shrink:0;">'+icon+'</div>',
      '<div style="flex:1;">',
        '<div style="font-weight:700;color:'+colors[num]+';font-size:15px;">חֶדֶר '+num+' — '+title+'</div>',
        '<div style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:2px;">'+desc+'</div>',
      '</div>',
      '<div style="font-size:11px;color:rgba(255,255,255,0.3);flex-shrink:0;">',
        ER['room'+num] && ER['room'+num].solved ? '✅' : '🔒',
      '</div>',
    '</div>'
  ].join('');
}

// ============================================================
//  מצב קבוצתי
// ============================================================
function createGroupRoom() {
  var code = generateRoomCode();
  ER.groupCode = code;
  ER.groupName = (currentUser && currentUser.name) ? currentUser.name : 'מנהל';
  setEscapeContent([
    '<div style="min-height:100vh;background:#0a0a14;color:#fff;font-family:Heebo,sans-serif;padding:32px 20px;text-align:center;direction:rtl;">',
    '<button onclick="showEscapeIntro()" style="position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.1);border:none;color:#fff;font-size:14px;padding:8px 16px;border-radius:100px;cursor:pointer;">← חָזוֹר</button>',
    '<div style="font-size:56px;margin:40px 0 16px;">👥</div>',
    '<h2 style="color:#13ecc8;font-size:22px;font-weight:900;margin:0 0 8px;">הַחֶדֶר נוֹצַר!</h2>',
    '<p style="color:rgba(255,255,255,0.6);margin:0 0 32px;font-size:14px;">שְׁתֹּף אֶת הַקּוֹד הַזֶּה עִם הַחֲבֵרִים בְּזוּם</p>',

    '<div style="background:linear-gradient(135deg,rgba(19,236,200,0.15),rgba(0,119,182,0.15));border:2px solid #13ecc8;border-radius:20px;padding:32px;margin-bottom:32px;">',
      '<div style="font-size:13px;color:#13ecc8;letter-spacing:3px;margin-bottom:8px;">קוֹד הַחֶדֶר</div>',
      '<div id="group-code-display" style="font-size:52px;font-weight:900;letter-spacing:12px;color:#FFD700;text-shadow:0 0 30px rgba(255,215,0,0.5);font-family:monospace;">'+code+'</div>',
      '<button onclick="copyRoomCode(\''+code+'\')" style="margin-top:16px;background:rgba(255,255,255,0.1);color:#fff;border:none;padding:8px 20px;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;font-size:13px;">📋 הַעְתֵּק קוֹד</button>',
    '</div>',

    '<div style="background:rgba(255,255,255,0.05);border-radius:16px;padding:20px;margin-bottom:28px;text-align:right;">',
      '<div style="font-weight:700;margin-bottom:12px;color:#FFD700;">📋 הוֹרָאוֹת לַקְּבוּצָה</div>',
      '<ol style="margin:0;padding-right:20px;color:rgba(255,255,255,0.7);font-size:14px;line-height:2;">',
        '<li>כָּל הַחֲבֵרִים נִכְנָסִים לָאֲתָר</li>',
        '<li>לוֹחֲצִים "הִצְטָרֵף לְחֶדֶר"</li>',
        '<li>מַכְנִיסִים קוֹד: <strong style="color:#FFD700">'+code+'</strong></li>',
        '<li>אַתָּה מְנַהֵל — הַשְּׁאָרִים רוֹאִים אֵצְלְךָ בְּשִׁיתּוּף מָסָךְ</li>',
      '</ol>',
    '</div>',

    '<button onclick="partyConnect(\''+code+'\', ER.groupName, true); startEscapeGame();" style="width:100%;background:linear-gradient(135deg,#FFD700,#ff8c00);color:#000;font-weight:900;font-size:18px;padding:18px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">',
      '🚀 הַתְחֵל אֶת הַמִּשְׂחָק!',
    '</button>',
    '</div>'
  ].join(''));
}

function showJoinRoom() {
  setEscapeContent([
    '<div style="min-height:100vh;background:#0a0a14;color:#fff;font-family:Heebo,sans-serif;padding:32px 20px;text-align:center;direction:rtl;">',
    '<button onclick="showEscapeIntro()" style="position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.1);border:none;color:#fff;font-size:14px;padding:8px 16px;border-radius:100px;cursor:pointer;">← חָזוֹר</button>',
    '<div style="font-size:56px;margin:60px 0 24px;">🔑</div>',
    '<h2 style="color:#13ecc8;margin:0 0 8px;">הִצְטָרֵף לְחֶדֶר</h2>',
    '<p style="color:rgba(255,255,255,0.6);margin:0 0 32px;">הַכְנֵס אֶת הַקּוֹד שֶׁקִּבַּלְתָּ מֵהַמְנַהֵל</p>',
    '<input id="join-code-input" type="text" maxlength="6" placeholder="קוֹד 6 תָּוִים" style="width:100%;background:rgba(255,255,255,0.1);border:2px solid rgba(19,236,200,0.4);border-radius:12px;padding:16px;color:#fff;font-size:24px;text-align:center;letter-spacing:8px;font-family:monospace;box-sizing:border-box;outline:none;margin-bottom:16px;">',
    '<button onclick="joinGroupRoom()" style="width:100%;background:linear-gradient(135deg,#13ecc8,#0077b6);color:#000;font-weight:900;font-size:16px;padding:16px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">',
      'הִצְטָרֵף →',
    '</button>',
    '<p style="margin-top:24px;font-size:13px;color:rgba(255,255,255,0.4);">אֵין לְךָ קוֹד? בַּקֵּשׁ מֵהַמְנַהֵל שֶׁל הַחֶדֶר</p>',
    '</div>'
  ].join(''));
}

function joinGroupRoom() {
  var code = (document.getElementById('join-code-input').value || '').trim().toUpperCase();
  if (code.length < 4) { alert('קוֹד לֹא תָּקִין'); return; }
  ER.groupCode = code;
  var playerName = (currentUser && currentUser.name) ? currentUser.name : 'שַׁחְקָן';
  partyConnect(code, playerName, false);
  showToast('✅ הִצְטָרַפְתָּ לְחֶדֶר ' + code + ' — מְסוּנְכְּרָן עִם הַמְנַהֵל!');
  // עכשיו חכה ל-sync מהשרת — הוא ישדר את ה-state וה-currentRoom
  // אם השרת לא זמין, השחקן יראה את מסך הפתיחה
  setTimeout(function() {
    if (ER.currentRoom > 0) {
      showRoom(ER.currentRoom);
    } else {
      startEscapeGame();
    }
  }, 2000);
}

function startEscapeAlone() {
  ER.groupCode = '';
  startEscapeGame();
}

function copyRoomCode(code) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).then(function() { showToast('✅ הַקּוֹד הוּעְתַּק!'); });
  } else {
    showToast('קוֹד: ' + code);
  }
}

function generateRoomCode() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var c = '';
  for (var i = 0; i < 6; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

// ============================================================
//  מנהל ניווט בין חדרים
// ============================================================
function startEscapeGame() {
  ER.startTime = Date.now();
  ER.currentRoom = 1;
  showRoom(1);
}

function showRoom(n) {
  ER.currentRoom = n;
  if      (n === 1) showRoom1();
  else if (n === 2) showRoom2();
  else if (n === 3) showRoom3();
  else if (n === 4) showRoom4();
  else              showEscapeVictory();
}

function roomHeader(num, title, icon, timerColor) {
  var elapsed = ER.startTime ? Math.floor((Date.now() - ER.startTime) / 1000) : 0;
  var m = Math.floor(elapsed / 60), s = elapsed % 60;
  var timeStr = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  var progress = ((num - 1) / 4 * 100) + '%';
  return [
    '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);">',
      '<button onclick="closeEscapeRooms()" style="background:rgba(255,255,255,0.1);border:none;color:#fff;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:16px;">✕</button>',
      '<div style="text-align:center;">',
        '<div style="font-size:11px;color:rgba(255,255,255,0.5);letter-spacing:2px;">חֶדֶר '+num+' מִתּוֹךְ 4</div>',
        '<div style="font-size:15px;font-weight:800;color:'+(timerColor||'#13ecc8')+';">'+icon+' '+title+'</div>',
      '</div>',
      '<div style="background:rgba(255,255,255,0.1);border-radius:100px;padding:4px 12px;font-size:13px;font-family:monospace;">⏱ '+timeStr+'</div>',
    '</div>',
    '<div style="height:4px;background:rgba(255,255,255,0.1);">',
      '<div style="height:100%;width:'+progress+';background:linear-gradient(90deg,#13ecc8,#FFD700);transition:width 0.5s;"></div>',
    '</div>'
  ].join('');
}

function hintButton(room) {
  return '<button onclick="showHint('+room+')" style="background:rgba(255,215,0,0.15);color:#FFD700;border:1px solid rgba(255,215,0,0.3);border-radius:100px;padding:8px 16px;font-size:13px;cursor:pointer;font-family:Heebo,sans-serif;">💡 רֶמֶז (-10 נק׳)</button>';
}

// ============================================================
//  חֶדֶר 1 — כְּנִיסָה לַפִּירָמִידָה: חֵיד כְּתַב חַרְטּוּמִים
// ============================================================
var HIEROGLYPH_PUZZLES = [
  {
    question: 'עַל כֹּתֶל הַפִּירָמִידָה כָּתוּב: \'הָאֵם הִסְתִּירָה אֶת הַיֶּלֶד שְׁלֹשָׁה חֳדָשִׁים.\' מִי הָאֵם הַזֹּאת?',
    symbols: ['𓋹','𓂀','𓃠','𓆣','𓇽','𓅓'],
    answer: '𓋹',
    hint: 'הַתּוֹרָה מְסַפֶּרֶת שֶׁהִיא הִצִּילָה אֶת בְּנָהּ מִגְּזֵרַת פַּרְעֹה.',
    fact: 'יוֹכֶבֶד הִיא אַחַת הַנָּשִׁים הָאַמִּיצוֹת בְּיוֹתֵר בַּתּוֹרָה! הִיא נֶגֶד פַּרְעֹה עַצְמוֹ כְּדֵי לְהַצִּיל אֶת בְּנָהּ.'
  },
  {
    question: 'עַל לוּחַ אַבָּנִים כָּתוּב סִמָּן שֶׁל צֶמַח יָרֹק לְיַד נָהָר. מָה הָיָה שֵׁם הַצֶּמַח שֶׁבּוֹ עָשְׂתָה אֵם מֹשֶׁה אֶת הַתֵּבָה?',
    symbols: ['𓈖','𓇌','𓊹','𓏦','𓁟','𓆑'],
    answer: '𓈖',
    hint: 'הַתּוֹרָה כּוֹתֶבֶת \'תֵּבַת גֹּמֶא\'. גֹּמֶא הוּא צֶמַח שֶׁגָּדֵל בְּנָהָר.',
    fact: 'גֹּמֶא הוּא הַפַּפִּירוּס הַמִּצְרִי — אוֹתוֹ צֶמַח שֶׁהַמִּצְרִים הִשְׁתַּמְּשׁוּ בּוֹ לַכְּתִיבָה!'
  },
  {
    question: 'הִיאֶרוֹגְלִיף אֶחָד מַרְאֶה שֵׁם. פַּתֵּחַ אֶת הַקּוֹד: אֵיזֶה שֵׁם בָּחֲרָה בַּת פַּרְעֹה לַתִּינוֹק, וְלָמָּה?',
    symbols: ['𓇳','𓃭','𓅱','𓎡','𓐍','𓇑'],
    answer: '𓇳',
    hint: 'הַתּוֹרָה אוֹמֶרֶת \'כִּי מִן הַמַּיִם מְשִׁיתִיהוּ\'. הַשֵּׁם בָּא מֵהַפַּעַל \'מָשָׁה\' — לְהוֹצִיא מִן הַמַּיִם.',
    fact: 'מְעַנְיֵן שֶׁהַשֵּׁם הַמִּצְרִי \'מֹסֶה\' (Mose) פֵּרוּשׁוֹ גַּם \'בֵּן\' — הַשֵּׁם מֹשֶׁה הוּא גַּם עִבְרִי וְגַם מִצְרִי!'
  }
];

function showRoom1() {
  var pz = HIEROGLYPH_PUZZLES[ER.room1.currentPuzzleIndex];
  var shuffled = shuffleArray(pz.symbols.slice());

  var symbolBtns = shuffled.map(function(sym) {
    return [
      '<button onclick="checkRoom1(\''+sym+'\')" style="',
        'background:rgba(255,255,255,0.05);',
        'border:2px solid rgba(255,215,0,0.3);',
        'border-radius:16px;padding:16px;cursor:pointer;',
        'font-size:40px;transition:all 0.2s;',
        'color:#FFD700;text-shadow:0 0 20px rgba(255,215,0,0.5);',
        '" onmouseover="this.style.background=\'rgba(255,215,0,0.15)\'" ',
        'onmouseout="this.style.background=\'rgba(255,255,255,0.05)\'"',
      '>'+sym+'</button>'
    ].join('');
  }).join('');

  setEscapeContent([
    '<div style="min-height:100vh;background:linear-gradient(180deg,#1a0d00 0%,#2d1a00 50%,#0a0500 100%);color:#fff;font-family:Heebo,sans-serif;direction:rtl;">',

    roomHeader(1,'כְּנִיסָה לַפִּירָמִידָה','🚪','#FFD700'),

    // רקע פירמידה
    '<div style="position:relative;background:url(\'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=480&q=80\') center/cover;padding:0;overflow:hidden;">',
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,13,0,0.85),rgba(26,13,0,0.95));"></div>',
      '<div style="position:relative;z-index:1;padding:24px 20px;">',

        // כותרת
        '<div style="text-align:center;margin-bottom:24px;">',
          '<div style="font-size:48px;margin-bottom:8px;">𓉐</div>',
          '<h2 style="font-size:20px;font-weight:900;color:#FFD700;margin:0 0 4px;">',
            'חִידָה '+(ER.room1.currentPuzzleIndex+1)+' מִתּוֹךְ '+HIEROGLYPH_PUZZLES.length,
          '</h2>',
          '<p style="color:rgba(255,255,255,0.5);font-size:12px;margin:0;">',
            'פְּתֹר כְּדֵי לִפְתֹּחַ אֶת הַדֶּלֶת',
          '</p>',
        '</div>',

        // שאלה
        '<div style="background:rgba(0,0,0,0.6);border:1px solid rgba(255,215,0,0.3);border-radius:16px;padding:20px;margin-bottom:20px;text-align:center;">',
          '<p style="font-size:17px;font-weight:700;color:#fff;margin:0;line-height:1.5;">'+pz.question+'</p>',
        '</div>',

        // סמלים
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;">',
          symbolBtns,
        '</div>',

        // כפתורי עזרה + הודעת תוצאה
        '<div id="room1-feedback" style="min-height:48px;text-align:center;margin-bottom:12px;"></div>',

        '<div style="display:flex;justify-content:center;">',
          hintButton(1),
        '</div>',

      '</div>',
    '</div>',

    '</div>'
  ].join(''));
}

function checkRoom1(sym) {
  var pz = HIEROGLYPH_PUZZLES[ER.room1.currentPuzzleIndex];
  var feedback = document.getElementById('room1-feedback');
  ER.room1.attempts++;

  if (sym === pz.answer) {
    if (feedback) feedback.innerHTML = '<div style="background:rgba(19,236,200,0.2);border-radius:12px;padding:12px;color:#13ecc8;font-weight:700;">✅ נָכוֹן! '+pz.fact+'</div>';
    setTimeout(function() {
      ER.room1.currentPuzzleIndex++;
      if (ER.room1.currentPuzzleIndex >= HIEROGLYPH_PUZZLES.length) {
        ER.room1.solved = true;
        partyAction('room1_puzzle', { index: ER.room1.currentPuzzleIndex, solved: true });
        roomComplete(1, 80);
      } else {
        partyAction('room1_puzzle', { index: ER.room1.currentPuzzleIndex, solved: false });
        showRoom1();
      }
    }, 1800);
  } else {
    if (feedback) feedback.innerHTML = '<div style="background:rgba(255,100,100,0.2);border-radius:12px;padding:12px;color:#ff6b6b;font-weight:700;">❌ לֹא נָכוֹן — נַסֵּה שׁוּב!</div>';
    // Flash wrong animation
    setTimeout(function() { if (feedback) feedback.innerHTML = ''; }, 1500);
  }
}

// ============================================================
//  חֶדֶר 2 — חֲדַר הָאוֹצָר: חֲפֵשׁ אֶת הַמַּטְמוֹן
// ============================================================
var ARTIFACTS = [
  { id:'scarab',  emoji:'🪲', name:'חִפּוּשִׁית הַמַּכּוֹת — דָּם בַּנִּיל',     hint:'הַמַּכָּה הָרִאשׁוֹנָה פָּגְעָה בַּנָּהָר הַקָּדוֹשׁ שֶׁל מִצְרַיִם', style:'top:38%;left:22%;' },
  { id:'ankh',    emoji:'☥',  name:'עַנְח הַגְּאֻלָּה — דָּם עַל הַמְּזוּזוֹת', hint:'ה\' צִוָּה לִמְרֹחַ דָּם שֶׂה עַל הַמְּזוּזוֹת לְסִימָן',             style:'top:28%;right:18%;' },
  { id:'eye',     emoji:'𓂀', name:'עֵין הוֹרוּס — מַכַּת חֹשֶׁךְ',            hint:'שְׁלֹשָׁה יָמִים שֶׁל חֹשֶׁךְ מֻחְלָט — אֲפִילוּ אֵל הַשֶּׁמֶשׁ רַע לֹא עָזָר', style:'top:55%;left:50%;transform:translateX(-50%);' },
  { id:'canopic', emoji:'⚱️', name:'כַּד מַכַּת בְּכוֹרוֹת',                    hint:'הַמַּכָּה הָאַחֲרוֹנָה שֶׁגָּרְמָה לְפַרְעֹה לְשַׁחְרֵר אֶת הָעָם',    style:'top:45%;right:12%;' },
];

function showRoom2() {
  var foundCount = Object.values(ER.room2.found).filter(Boolean).length;
  var total = ARTIFACTS.length;

  var artifactDivs = ARTIFACTS.map(function(a) {
    var found = ER.room2.found[a.id];
    return [
      '<div onclick="collectArtifact(\''+a.id+'\')" style="',
        'position:absolute;'+a.style,
        'font-size:36px;cursor:pointer;',
        'transition:all 0.3s;',
        found ? 'opacity:0.2;transform:scale(0.7);' : 'filter:drop-shadow(0 0 12px rgba(255,215,0,0.8));animation:float-artifact 3s ease-in-out infinite;',
        '" id="artifact-'+a.id+'"',
      '>'+a.emoji+'</div>'
    ].join('');
  }).join('');

  setEscapeContent([
    '<style>@keyframes float-artifact{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}</style>',
    '<div style="min-height:100vh;background:#1a0800;color:#fff;font-family:Heebo,sans-serif;direction:rtl;">',

    roomHeader(2,'חֲדַר הָאוֹצָר','💎','#FFD700'),

    // חדר האוצר
    '<div style="position:relative;height:420px;background:linear-gradient(180deg,#2d1500 0%,#1a0800 100%);overflow:hidden;border-bottom:2px solid rgba(255,215,0,0.2);">',
      // טקסטורת קיר
      '<div style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(255,215,0,0.03) 41px);"></div>',
      // זהב רצפה
      '<div style="position:absolute;bottom:0;left:0;right:0;height:80px;background:linear-gradient(180deg,transparent,rgba(255,170,0,0.1));"></div>',
      // חפצים
      artifactDivs,
      // רמז חיזוק
      '<div style="position:absolute;top:12px;right:12px;background:rgba(0,0,0,0.7);border-radius:100px;padding:6px 14px;font-size:13px;color:#FFD700;">',
        '💎 '+foundCount+'/'+total+' נִמְצְאוּ',
      '</div>',
    '</div>',

    // הודעה
    '<div style="padding:16px 20px;">',
      '<div id="room2-msg" style="background:rgba(255,215,0,0.1);border:1px solid rgba(255,215,0,0.3);border-radius:12px;padding:14px;text-align:center;margin-bottom:16px;">',
        '<p style="margin:0;font-size:14px;color:#FFD700;font-weight:600;">🔍 מְצָא אֶת כָּל '+total+' הַחֲפָצִים הַחֲבוּיִים!</p>',
        '<p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.5);">לְחַץ עַל כָּל חֵפֶץ מְנַצְנֵץ לַאֲסֹף אוֹתוֹ</p>',
      '</div>',

      // רשימת חפצים
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;">',
        ARTIFACTS.map(function(a) {
          var found = ER.room2.found[a.id];
          return '<div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.05);border-radius:10px;padding:10px;border:1px solid rgba(255,255,255,'+(found?'0.3':'0.08')+');">'
            +'<span style="font-size:20px;'+(found?'':'filter:grayscale(1) opacity(0.4)')+'">'+(found?a.emoji:'❓')+'</span>'
            +'<span style="font-size:12px;color:'+(found?'#FFD700':'rgba(255,255,255,0.3)')+';font-weight:'+(found?'700':'400')+';">'+(found?a.name:'חָבוּי...')+'</span>'
            +'</div>';
        }).join(''),
      '</div>',

      '<div style="display:flex;justify-content:center;">',
        hintButton(2),
      '</div>',
    '</div>',

    '</div>'
  ].join(''));
}

function collectArtifact(id) {
  if (ER.room2.found[id]) return;
  ER.room2.found[id] = true;
  ER.room2.clickCount++;
  partyAction('room2_collect', {artifactId: id});

  var art = ARTIFACTS.find(function(a) { return a.id === id; });
  if (art) showToast('✨ מָצָאתָ: ' + art.name + '!');

  partyAction('room2_collect', { artifactId: id });

  var foundCount = Object.values(ER.room2.found).filter(Boolean).length;
  var total = ARTIFACTS.length;

  if (foundCount >= total) {
    ER.room2.solved = true;
    setTimeout(function() { roomComplete(2, 70); }, 600);
  } else {
    showRoom2();
  }
}

// ============================================================
//  חֶדֶר 3 — הֵיכַל הַמַּלְכּוֹדוֹת: נַוֵּט בֵּין הָאֲרִיחִים
// ============================================================
// 4x4 grid — 0=trap, 1=safe, 2=horus(guide)
var TRAP_LEVELS = [
  // level 1 — easy
  {
    grid: [
      2,0,1,0,
      1,0,1,0,
      1,1,1,0,
      0,0,1,1
    ],
    start: 0, end: 15,
    hint: 'הֶחָכָם שׁוֹאֵל: מָה הָעֵדוֹת וְהַחֻקִּים? — עֲקֹב אַחֲרֵי עֵין הוֹרוּס'
  },
  // level 2 — harder
  {
    grid: [
      1,0,0,0,
      1,1,0,0,
      0,1,0,2,
      0,1,1,1
    ],
    start: 0, end: 15,
    hint: 'הָרָשָׁע מוֹצִיא עַצְמוֹ מֵהַכְּלָל — אַל תֵּלֵךְ בְּדַרְכּוֹ! צַד שְׂמֹאל עַד הָאֶמְצַע'
  }
];

function showRoom3() {
  var lvl = TRAP_LEVELS[0]; // can expand to multi-level
  if (!ER.room3.path.length) {
    ER.room3.currentPos = lvl.start;
    ER.room3.path = [lvl.start];
  }

  var cells = lvl.grid.map(function(type, idx) {
    var isCurrent = idx === ER.room3.currentPos;
    var isVisited = ER.room3.path.indexOf(idx) >= 0;
    var isHorus   = type === 2;
    var isTrap    = type === 0;
    var isSafe    = type === 1 || type === 2;

    var bg, content, border;
    if (isCurrent) {
      bg = 'linear-gradient(135deg,#13ecc8,#0077b6)';
      content = '🏃';
      border = '2px solid #13ecc8';
    } else if (isHorus && !isVisited) {
      bg = 'rgba(255,215,0,0.15)';
      content = '𓂀';
      border = '2px solid rgba(255,215,0,0.6)';
    } else if (isVisited && isSafe) {
      bg = 'rgba(19,236,200,0.1)';
      content = '✓';
      border = '1px solid rgba(19,236,200,0.4)';
    } else {
      bg = 'rgba(255,255,255,0.04)';
      content = '';
      border = '1px solid rgba(255,255,255,0.08)';
    }

    var canClick = isAdjacent(ER.room3.currentPos, idx, 4) && !isVisited && idx !== ER.room3.currentPos;

    return [
      '<button onclick="stepRoom3('+idx+')" ',
      'style="',
        'background:'+bg+';',
        'border:'+border+';',
        'border-radius:12px;',
        'height:72px;',
        'font-size:'+(isCurrent?'24':'22')+'px;',
        'cursor:'+(canClick?'pointer':'default')+';',
        'transition:all 0.2s;',
        'color:'+(isCurrent?'#fff':'rgba(255,215,0,0.8)')+';',
        canClick?'box-shadow:0 0 12px rgba(19,236,200,0.3);':'',
      '"',
      canClick?' onmouseover="this.style.transform=\'scale(1.05)\'" onmouseout="this.style.transform=\'scale(1)\'"':'',
      '>'+content+'</button>'
    ].join('');
  }).join('');

  setEscapeContent([
    '<div style="min-height:100vh;background:linear-gradient(180deg,#0a0a0c 0%,#151520 100%);color:#fff;font-family:Heebo,sans-serif;direction:rtl;">',

    roomHeader(3,'הֵיכַל הַמַּלְכּוֹדוֹת','⚡','#ff6b6b'),

    '<div style="padding:20px;">',

      // הסבר
      '<div style="background:rgba(255,107,107,0.1);border:1px solid rgba(255,107,107,0.3);border-radius:12px;padding:14px;margin-bottom:20px;text-align:center;">',
        '<p style="margin:0;font-size:14px;color:#ff9090;font-weight:600;">⚠️ הֵיכַל אַרְבָּעַת הַבָּנִים — נַוֵּט מִשְּׂמֹאל עֶלְיוֹן לְיָמִין תַּחְתּוֹן</p>',
        '<p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.5);">עֵין הוֹרוּס (𓂀) מְנַחָה — הֶחָכָם יוֹדֵעַ אֵיזוֹ דֶּרֶךְ לִבְחֹר</p>',
      '</div>',

      // legend
      '<div style="display:flex;gap:12px;margin-bottom:16px;font-size:12px;color:rgba(255,255,255,0.5);justify-content:center;">',
        '<span>🏃 = אַתָּה</span>',
        '<span style="color:rgba(255,215,0,0.7)">𓂀 = בָּטוּחַ</span>',
        '<span style="color:rgba(19,236,200,0.7)">✓ = עָבַרְתָּ</span>',
      '</div>',

      // גריד
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:20px;" id="trap-grid">',
        cells,
      '</div>',

      '<div id="room3-feedback" style="min-height:40px;text-align:center;margin-bottom:12px;"></div>',

      '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">',
        '<button onclick="resetRoom3()" style="background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.7);border:1px solid rgba(255,255,255,0.2);border-radius:100px;padding:8px 16px;font-size:13px;cursor:pointer;font-family:Heebo,sans-serif;">🔄 אִתְחוּל</button>',
        hintButton(3),
      '</div>',

    '</div>',
    '</div>'
  ].join(''));
}

function isAdjacent(pos, target, cols) {
  var pr = Math.floor(pos / cols), pc = pos % cols;
  var tr = Math.floor(target / cols), tc = target % cols;
  return (Math.abs(pr - tr) + Math.abs(pc - tc)) === 1;
}

function stepRoom3(idx) {
  var lvl = TRAP_LEVELS[0];
  if (!isAdjacent(ER.room3.currentPos, idx, 4)) return;
  if (ER.room3.path.indexOf(idx) >= 0) return;

  var cellType = lvl.grid[idx];
  var fb = document.getElementById('room3-feedback');

  if (cellType === 0) {
    // מלכודת!
    ER.room3.wrongSteps++;
    partyAction('room3_move', { pos: ER.room3.currentPos, wrongSteps: ER.room3.wrongSteps, solved: false });
    if (fb) fb.innerHTML = '<div style="color:#ff6b6b;font-weight:700;animation:shake 0.3s;">💥 מַלְכּוֹדֶת! נַסֵּה דֶּרֶךְ אַחֶרֶת</div>';
    // flash effect
    setTimeout(function() {
      if (fb) fb.innerHTML = '';
    }, 1500);
    return;
  }

  ER.room3.currentPos = idx;
  ER.room3.path.push(idx);

  if (idx === lvl.end) {
    ER.room3.solved = true;
    partyAction('room3_move', { pos: idx, wrongSteps: ER.room3.wrongSteps, solved: true });
    roomComplete(3, 90);
    return;
  }

  partyAction('room3_move', { pos: idx, wrongSteps: ER.room3.wrongSteps, solved: false });
  if (fb) fb.innerHTML = '<div style="color:#13ecc8;font-size:13px;">✓ צַעַד טוֹב!</div>';
  setTimeout(function() { showRoom3(); }, 200);
}

function resetRoom3() {
  ER.room3.currentPos = 0;
  ER.room3.path = [0];
  showRoom3();
}

// ============================================================
//  חֶדֶר 4 — חֲדַר הַקְּבוּרָה: יַשֵּׁר טַבְּעוֹת
// ============================================================
var RING_TARGETS = { outer: 0, middle: 0, inner: 0 };
var RING_STEP = 45;

function showRoom4() {
  var rings = ER.room4.rings;
  var allAligned = isRingsAligned();

  setEscapeContent([
    '<div style="min-height:100vh;background:radial-gradient(ellipse at 50% 30%,#1a0d2e 0%,#0a0514 60%,#000 100%);color:#fff;font-family:Heebo,sans-serif;direction:rtl;overflow:hidden;">',

    roomHeader(4,'חֲדַר הַקְּבוּרָה','☥','#c084fc'),

    '<div style="padding:24px 20px;text-align:center;">',

      '<div style="margin-bottom:16px;">',
        '<h3 style="font-size:18px;color:#c084fc;margin:0 0 4px;font-weight:800;">יַשֵּׁר אֶת טַבְּעוֹת הָאֵנֶרְגְּיָה — קְרִיעַת יַם סוּף</h3>',
        '<p style="font-size:13px;color:rgba(255,255,255,0.5);margin:0;">מֹשֶׁה הֵרִים אֶת מַטֵּהוּ — כַּוֵּן אֶת הַטַּבָּעוֹת לִפְתֹּחַ אֶת הַיָּם!</p>',
      '</div>',

      // טבעות
      '<div style="position:relative;width:280px;height:280px;margin:0 auto 24px;cursor:pointer;">',

        // חיצונית
        '<div onclick="rotateRing4(\'outer\')" id="ring-outer" style="',
          'position:absolute;inset:0;',
          'border:12px solid rgba(196,132,252,0.6);',
          'border-radius:50%;',
          'display:flex;align-items:center;justify-content:center;',
          'transform:rotate('+rings.outer+'deg);',
          'transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1);',
          'box-shadow:0 0 20px rgba(196,132,252,0.3);',
        '">',
          // סמן כיוון
          '<div style="position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:16px;color:#c084fc;">▲</div>',
          // סמל
          '<div style="position:absolute;top:16px;right:16px;font-size:20px;color:#c084fc;">☥</div>',
        '</div>',

        // אמצעית
        '<div onclick="rotateRing4(\'middle\')" id="ring-middle" style="',
          'position:absolute;inset:40px;',
          'border:10px solid rgba(19,236,200,0.6);',
          'border-radius:50%;',
          'display:flex;align-items:center;justify-content:center;',
          'transform:rotate('+rings.middle+'deg);',
          'transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1);',
          'box-shadow:0 0 15px rgba(19,236,200,0.3);',
        '">',
          '<div style="position:absolute;top:6px;left:50%;transform:translateX(-50%);font-size:14px;color:#13ecc8;">▲</div>',
          '<div style="position:absolute;top:10px;right:10px;font-size:16px;color:#13ecc8;">𓇳</div>',
        '</div>',

        // פנימית
        '<div onclick="rotateRing4(\'inner\')" id="ring-inner" style="',
          'position:absolute;inset:80px;',
          'border:8px solid rgba(255,215,0,0.8);',
          'border-radius:50%;',
          'display:flex;align-items:center;justify-content:center;',
          'transform:rotate('+rings.inner+'deg);',
          'transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1);',
          'box-shadow:0 0 25px rgba(255,215,0,0.5);',
        '">',
          '<div style="position:absolute;top:4px;left:50%;transform:translateX(-50%);font-size:12px;color:#FFD700;">▲</div>',
        '</div>',

        // מרכז
        '<div style="',
          'position:absolute;inset:120px;',
          'background:radial-gradient(circle,rgba(255,215,0,0.3),transparent);',
          'border-radius:50%;',
          'display:flex;align-items:center;justify-content:center;',
          'font-size:28px;',
          allAligned ? 'animation:spin-center 2s linear infinite;' : '',
        '">',
          allAligned ? '✨' : '𓁟',
        '</div>',
      '</div>',

      // מד יישור
      '<div style="background:rgba(255,255,255,0.05);border-radius:16px;padding:16px;margin-bottom:20px;">',
        '<div style="font-size:13px;color:rgba(255,255,255,0.5);margin-bottom:10px;">מַצָּב הַטַּבָּעוֹת</div>',
        '<div style="display:flex;gap:12px;justify-content:center;">',
          ringStatus('חִיצוֹנִית','c084fc',rings.outer),
          ringStatus('אֶמְצָעִית','13ecc8',rings.middle),
          ringStatus('פְּנִימִית','FFD700',rings.inner),
        '</div>',
      '</div>',

      '<div id="room4-feedback" style="min-height:40px;margin-bottom:12px;"></div>',

      '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">',
        '<button onclick="resetRoom4()" style="background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.7);border:1px solid rgba(255,255,255,0.2);border-radius:100px;padding:8px 16px;font-size:13px;cursor:pointer;font-family:Heebo,sans-serif;">🔄 אִתְחוּל</button>',
        hintButton(4),
      '</div>',

    '</div>',
    '<style>@keyframes spin-center{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}</style>',
    '</div>'
  ].join(''));
}

function ringStatus(label, color, angle) {
  var normalized = ((angle % 360) + 360) % 360;
  var aligned = normalized === 0;
  return [
    '<div style="text-align:center;">',
      '<div style="font-size:11px;color:rgba(255,255,255,0.4);margin-bottom:4px;">'+label+'</div>',
      '<div style="font-size:20px;font-weight:700;color:#'+color+';font-family:monospace;">'+normalized+'°</div>',
      '<div style="font-size:16px;">'+( aligned?'✅':'⭕')+'</div>',
    '</div>'
  ].join('');
}

function rotateRing4(ringId) {
  ER.room4.rings[ringId] = (ER.room4.rings[ringId] + RING_STEP) % 360;

  // Update DOM without full re-render
  var el = document.getElementById('ring-' + ringId);
  if (el) el.style.transform = 'rotate(' + ER.room4.rings[ringId] + 'deg)';

  // Update status display
  setTimeout(function() {
    if (isRingsAligned()) {
      ER.room4.solved = true;
      partyAction('room4_rotate', { rings: ER.room4.rings, solved: true });
      var fb = document.getElementById('room4-feedback');
      if (fb) fb.innerHTML = '<div style="color:#FFD700;font-weight:700;font-size:16px;animation:pulse-txt 1s ease infinite;">✨ הַיָּם נִקְרַע! \'אָשִׁירָה לַה\' כִּי גָאֹה גָּאָה\' — יְצָאתֶם לְחֵרוּת!</div>';
      setTimeout(function() { roomComplete(4, 100); }, 2000);
    } else {
      partyAction('room4_rotate', { rings: ER.room4.rings, solved: false });
      showRoom4();
    }
  }, 200);
}

function isRingsAligned() {
  var r = ER.room4.rings;
  var n = function(v) { return ((v % 360) + 360) % 360; };
  return n(r.outer) === 0 && n(r.middle) === 0 && n(r.inner) === 0;
}

function resetRoom4() {
  ER.room4.rings = { outer: 135, middle: 90, inner: 225 };
  showRoom4();
}

// ============================================================
//  סיום חדר
// ============================================================
function roomComplete(roomNum, points) {
  ER.totalPoints += points;
  if (currentUser) {
    currentUser.points = (currentUser.points || 0) + points;
    saveUser(currentUser);
    updateUserUI();
    gasGet({ action: 'addPoints', code: currentUser.code, points: points });
  }

  var titles = ['','כְּנִיסָה לַפִּירָמִידָה','חֲדַר הָאוֹצָר','הֵיכַל הַמַּלְכּוֹדוֹת','חֲדַר הַקְּבוּרָה'];

  setEscapeContent([
    '<div style="min-height:100vh;background:radial-gradient(ellipse at 50% 0%,rgba(255,215,0,0.2),transparent 60%),#0a0a0a;color:#fff;font-family:Heebo,sans-serif;direction:rtl;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 20px;text-align:center;">',

    '<div style="font-size:80px;margin-bottom:16px;animation:bounce-in 0.5s ease;">🎉</div>',
    '<div style="font-size:48px;color:#FFD700;font-weight:900;margin-bottom:8px;">+'+points+'</div>',
    '<div style="font-size:13px;color:rgba(255,255,255,0.5);letter-spacing:2px;margin-bottom:24px;">נְקֻדּוֹת</div>',

    '<h2 style="font-size:22px;color:#13ecc8;margin:0 0 8px;">חֶדֶר '+roomNum+' — הַשְׁלַמְתָּ!</h2>',
    '<p style="color:rgba(255,255,255,0.6);margin:0 0 32px;">'+titles[roomNum]+' נִפְתַּח!</p>',

    // progress dots
    '<div style="display:flex;gap:12px;justify-content:center;margin-bottom:40px;">',
      [1,2,3,4].map(function(n) {
        var done = n <= roomNum;
        return '<div style="width:14px;height:14px;border-radius:50%;background:'+(done?'#13ecc8':'rgba(255,255,255,0.2)')+';">'+'</div>';
      }).join(''),
    '</div>',

    roomNum < 4
      ? '<button onclick="partyAction(\'next_room\',{room:'+(roomNum+1)+'}); showRoom('+(roomNum+1)+')" style="background:linear-gradient(135deg,#FFD700,#ff8c00);color:#000;font-weight:900;font-size:18px;padding:18px 48px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;box-shadow:0 8px 32px rgba(255,215,0,0.4);">הַבָּא — חֶדֶר '+(roomNum+1)+' →</button>'
      : '<button onclick="showEscapeVictory()" style="background:linear-gradient(135deg,#FFD700,#ff8c00);color:#000;font-weight:900;font-size:18px;padding:18px 48px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;box-shadow:0 8px 32px rgba(255,215,0,0.4);">🏆 לוּחַ הֶעָלָאָה!</button>',

    '<style>@keyframes bounce-in{0%{transform:scale(0)}60%{transform:scale(1.3)}100%{transform:scale(1)}}</style>',
    '</div>'
  ].join(''));
}

// ============================================================
//  מסך ניצחון סופי
// ============================================================
function showEscapeVictory() {
  var elapsed = Math.floor((Date.now() - ER.startTime) / 1000);
  var m = Math.floor(elapsed / 60), s = elapsed % 60;
  var timeStr = m + ':' + (s < 10 ? '0' : '') + s;

  setEscapeContent([
    '<div style="min-height:100vh;background:radial-gradient(ellipse at 50% 0%,rgba(255,215,0,0.3),rgba(19,236,200,0.1) 50%,#050510 100%);color:#fff;font-family:Heebo,sans-serif;direction:rtl;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 20px;text-align:center;">',

    '<div style="font-size:80px;margin-bottom:8px;">🏆</div>',
    '<h1 style="font-size:32px;color:#FFD700;font-weight:900;margin:0 0 8px;text-shadow:0 0 30px rgba(255,215,0,0.6);">חֵרוּת!</h1>',
    '<p style="font-size:16px;color:#13ecc8;margin:0 0 32px;">פָּרַצְתָּ אֶת כָּל 4 חַדְרֵי פַּרְעֹה!</p>',

    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%;max-width:320px;margin-bottom:32px;">',
      statBox('⏱','זְמַן',timeStr),
      statBox('⭐','נְקֻדּוֹת',ER.totalPoints+''),
      statBox('💡','רְמָזִים',ER.hintsUsed+''),
      statBox('❌','טָעֻיּוֹת',ER.room3.wrongSteps+''),
    '</div>',

    '<div style="background:rgba(255,255,255,0.05);border-radius:16px;padding:20px;margin-bottom:28px;max-width:320px;width:100%;">',
      '<p style="color:#FFD700;font-size:14px;margin:0 0 8px;font-weight:700;">🎓 מָה לָמַדְנוּ?</p>',
      '<p style="color:rgba(255,255,255,0.7);font-size:13px;line-height:1.7;margin:0;">',
        'לֵידַת מֹשֶׁה וְיוֹכֶבֶד • עֶשֶׂר הַמַּכּוֹת • אַרְבָּעַת הַבָּנִים • קְרִיעַת יַם סוּף וְשִׁירַת הַיָּם',
      '</p>',
    '</div>',

    '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">',
      '<button onclick="startEscapeGame()" style="background:linear-gradient(135deg,#13ecc8,#0077b6);color:#000;font-weight:800;font-size:15px;padding:14px 28px;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">🔄 שְׂחַק שׁוּב</button>',
      '<button onclick="closeEscapeRooms()" style="background:rgba(255,255,255,0.1);color:#fff;font-weight:600;font-size:15px;padding:14px 28px;border:1px solid rgba(255,255,255,0.3);border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;">🏠 חֲזֹר לְמָסָע</button>',
    '</div>',

    '</div>'
  ].join(''));
}

function statBox(icon, label, val) {
  return [
    '<div style="background:rgba(255,255,255,0.06);border-radius:12px;padding:16px;text-align:center;">',
      '<div style="font-size:24px;margin-bottom:4px;">'+icon+'</div>',
      '<div style="font-size:22px;font-weight:800;color:#FFD700;">'+val+'</div>',
      '<div style="font-size:11px;color:rgba(255,255,255,0.4);">'+label+'</div>',
    '</div>'
  ].join('');
}

// ============================================================
//  רמזים
// ============================================================
var HINTS = {
  1: ['יוֹכֶבֶד הִסְתִּירָה אֶת מֹשֶׁה — חֲפֹשׂ אֶת הַסֵּמֶל הַקָּשׁוּר לַסִּפּוּר','הַתּוֹרָה כּוֹתֶבֶת \'תֵּבַת גֹּמֶא\' — חֲפֹשׂ אֶת הַסֵּמֶל הַנָּכוֹן'],
  2: ['כָּל חֵפֶץ קָשׁוּר לְאַחַת מֵעֶשֶׂר הַמַּכּוֹת — חֲפֹשׂ בְּפִינּוֹת הַחֶדֶר','אֶחָד מֵהַחֲפָצִים בְּאֶמְצַע — מַכַּת חֹשֶׁךְ הִסְתִּירָה אוֹתוֹ'],
  3: ['הֶחָכָם יוֹדֵעַ אֵיזוֹ דֶּרֶךְ לִבְחֹר — עֵין הוֹרוּס (𓂀) מְנַחָה','לֵךְ שְׂמֹאלָה — כְּלַפֵּי מַטָּה — יְמִינָה, כְּמוֹ בְּנֵי יִשְׂרָאֵל בַּמִּדְבָּר'],
  4: ['מֹשֶׁה הֵרִים אֶת מַטֵּהוּ — כַּוֵּן כָּל טַבַּעַת לְ-0° לִקְרֹעַ אֶת הַיָּם','כָּל לְחִיצָה מְסוֹבֶבֶת 45° — צָרִיךְ 8 לְחִיצוֹת לְהַחֲזִיר טַבַּעַת']
};

function showHint(room) {
  ER.hintsUsed++;
  partyAction('hint', { room: room });
  if (currentUser) {
    currentUser.points = Math.max(0, (currentUser.points || 0) - 10);
    saveUser(currentUser);
    updateUserUI();
  }
  var hints = HINTS[room] || ['אֵין רֶמֶז זָמִין'];
  var hint = hints[Math.floor(Math.random() * hints.length)];
  showToast('💡 רֶמֶז: ' + hint + ' (-10 נק׳)');
}

// ============================================================
//  עזרים
// ============================================================
function shuffleArray(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

// ============================================================
//  PartyKit — סִינְכְּרוֹן קְבוּצָתִי בִּזְמַן אֱמֶת
// ============================================================
var PARTY_HOST = 'kaitana-escape.rafia22110.partykit.dev';
var _partySocket = null;
var _isGroupLeader = false;

function partyConnect(roomCode, playerName, isLeader) {
  _isGroupLeader = isLeader;
  try {
    var wsUrl = 'wss://' + PARTY_HOST + '/parties/main/' + roomCode.toLowerCase();
    _partySocket = new WebSocket(wsUrl);
  } catch (e) {
    console.warn('PartyKit: לֹא נִיתַּן לִיצֹר חִיבּוּר', e);
    return;
  }

  _partySocket.onopen = function() {
    partySend({ type: 'join', playerName: playerName || 'שַׁחְקָן' });
    if (isLeader) showToast('🟢 חֶדֶר קְבוּצָתִי פָּעִיל — מְחוּבָּר!');
    else showToast('🟢 הִצְטָרַפְתָּ לְחֶדֶר — מְסוּנְכְּרָן!');
  };

  _partySocket.onmessage = function(evt) {
    try {
      var msg = JSON.parse(evt.data);
      if (msg.type === 'sync') {
        // שחקנים שאינם מנהלים — עדכון state מהשרת
        if (!_isGroupLeader) {
          partyApplyRemoteState(msg.state, msg.lastAction);
        }
        // עדכן רשימת שחקנים לכולם
        if (msg.state && msg.state.players) {
          updatePlayersList(msg.state.players);
        }
      }
    } catch(e) {}
  };

  _partySocket.onerror = function() {
    showToast('⚠️ חִיבּוּר מְקוּוָן לֹא זָמִין — מַצָּב רָגִיל');
  };

  _partySocket.onclose = function() {
    _partySocket = null;
  };
}

function partySend(msg) {
  if (_partySocket && _partySocket.readyState === 1) {
    _partySocket.send(JSON.stringify(msg));
  }
}

function partyAction(actionType, data) {
  if (_isGroupLeader) {
    partySend({ type: 'action', action: actionType, data: data || {} });
  }
}

function partyApplyRemoteState(state, lastAction) {
  if (!state) return;

  // עדכן חדר נוכחי אם השתנה
  if (state.currentRoom && state.currentRoom !== ER.currentRoom) {
    ER.currentRoom = state.currentRoom;
    if (state.startTime && !ER.startTime) {
      ER.startTime = state.startTime;
    }
    showRoom(state.currentRoom);
    return;
  }

  // עדכן state לפי הפעולה האחרונה
  if (lastAction) {
    applyRemoteAction(lastAction.action, lastAction.data);
  }
}

function applyRemoteAction(action, data) {
  if (!action) return;

  if (action === 'start') {
    ER.startTime = data.startTime || Date.now();
    ER.currentRoom = 1;
    showRoom(1);
    return;
  }

  if (action === 'room1_puzzle' && ER.currentRoom === 1) {
    ER.room1.currentPuzzleIndex = data.index || 0;
    if (data.solved) {
      ER.room1.solved = true;
      roomComplete(1, 80);
    } else {
      showRoom1();
    }
    return;
  }

  if (action === 'room2_collect' && ER.currentRoom === 2) {
    if (data.artifactId) {
      ER.room2.found[data.artifactId] = true;
    }
    var foundCount = Object.values(ER.room2.found).filter(Boolean).length;
    if (foundCount >= ARTIFACTS.length) {
      ER.room2.solved = true;
      roomComplete(2, 70);
    } else {
      showRoom2();
    }
    return;
  }

  if (action === 'room3_move' && ER.currentRoom === 3) {
    ER.room3.currentPos = data.pos || 0;
    ER.room3.wrongSteps = data.wrongSteps || 0;
    if (data.pos !== undefined && ER.room3.path.indexOf(data.pos) < 0) {
      ER.room3.path.push(data.pos);
    }
    if (data.solved) {
      ER.room3.solved = true;
      roomComplete(3, 90);
    } else {
      showRoom3();
    }
    return;
  }

  if (action === 'room4_rotate' && ER.currentRoom === 4) {
    if (data.rings) ER.room4.rings = data.rings;
    if (data.solved) {
      ER.room4.solved = true;
      roomComplete(4, 100);
    } else {
      showRoom4();
    }
    return;
  }

  if (action === 'next_room') {
    ER.currentRoom = data.room;
    showRoom(data.room);
    return;
  }

  if (action === 'hint') {
    ER.hintsUsed++;
  }
}

function updatePlayersList(players) {
  var el = document.getElementById('party-players');
  if (!el) {
    // צור אלמנט צף לרשימת שחקנים
    el = document.createElement('div');
    el.id = 'party-players';
    el.style.cssText = 'position:fixed;bottom:12px;left:12px;background:rgba(0,0,0,0.7);color:#13ecc8;font-size:12px;padding:6px 14px;border-radius:100px;z-index:10001;font-family:Heebo,sans-serif;direction:rtl;backdrop-filter:blur(6px);border:1px solid rgba(19,236,200,0.3);';
    document.body.appendChild(el);
  }
  if (players && players.length > 0) {
    el.textContent = '👥 ' + players.join(' · ');
    el.style.display = '';
  } else {
    el.style.display = 'none';
  }
}

function partyDisconnect() {
  if (_partySocket) {
    _partySocket.close();
    _partySocket = null;
  }
  _isGroupLeader = false;
  var el = document.getElementById('party-players');
  if (el) el.style.display = 'none';
}

// ============================================================
//  PartyKit — סִינְכְּרוּן קְבוּצָתִי בִּזְמַן אֲמִיתִּי
//  HOST יוגדר אחרי: npx partykit deploy
// ============================================================
var PARTY_HOST = 'kaitana-escape.rafia22110.partykit.dev';
var _partySocket = null;
var _isGroupLeader = false;

function partyConnect(roomCode, playerName, isLeader) {
  _isGroupLeader = isLeader;
  var wsUrl = 'wss://' + PARTY_HOST + '/parties/main/' + roomCode.toLowerCase();
  try {
    _partySocket = new WebSocket(wsUrl);
    _partySocket.onopen = function() {
      partySend({ type: 'join', playerName: playerName || 'שחקן' });
      if (isLeader) showToast('🟢 חֶדֶר קְבוּצָתִי פָּעִיל!');
      else showToast('🟢 הִצְטָרַפְתָּ לְחֶדֶר בְּהַצְלָחָה!');
    };
    _partySocket.onmessage = function(evt) {
      try {
        var msg = JSON.parse(evt.data);
        if (msg.type === 'sync' && !_isGroupLeader) {
          partyApplyRemoteState(msg.state, msg.lastAction);
        }
        if (msg.state && msg.state.players) updatePlayersList(msg.state.players);
      } catch(e) {}
    };
    _partySocket.onerror = function() {
      showToast('⚠️ מֵצַב מְחֻבָּר לֹא זָמִין — מְשַׂחֵק בְּמֵצַב רָגִיל');
    };
  } catch(e) {
    console.warn('PartyKit not available:', e);
  }
}

function partySend(msg) {
  if (_partySocket && _partySocket.readyState === 1) {
    try { _partySocket.send(JSON.stringify(msg)); } catch(e) {}
  }
}

function partyAction(actionType, data) {
  if (_isGroupLeader) partySend({ type: 'action', action: actionType, data: data || {} });
}

function partyApplyRemoteState(state, lastAction) {
  if (!state) return;
  if (state.currentRoom && state.currentRoom !== ER.currentRoom) {
    ER.currentRoom = state.currentRoom;
    showRoom(state.currentRoom);
    return;
  }
  if (lastAction) applyRemoteAction(lastAction.action, lastAction.data);
}

function applyRemoteAction(action, data) {
  if (!action || !data) return;
  if (action === 'room1_puzzle' && ER.currentRoom === 1) {
    ER.room1.currentPuzzleIndex = data.index || 0;
    if (data.solved) { ER.room1.solved = true; roomComplete(1, 80); } else showRoom1();
  }
  if (action === 'room2_collect' && ER.currentRoom === 2) {
    if (data.artifactId) { ER.room2.found[data.artifactId] = true; showRoom2(); }
  }
  if (action === 'room3_move' && ER.currentRoom === 3) {
    ER.room3.currentPos = data.pos || 0;
    ER.room3.wrongSteps = data.wrongSteps || 0;
    if (data.solved) { ER.room3.solved = true; roomComplete(3, 90); } else showRoom3();
  }
  if (action === 'room4_rotate' && ER.currentRoom === 4) {
    if (data.rings) ER.room4.rings = data.rings;
    if (data.solved) { ER.room4.solved = true; roomComplete(4, 100); } else showRoom4();
  }
  if (action === 'hint') ER.hintsUsed++;
}

function updatePlayersList(players) {
  var el = document.getElementById('party-players');
  if (el && players && players.length > 0) el.textContent = '👥 ' + players.join(' · ');
}

function partyDisconnect() {
  if (_partySocket) { try { _partySocket.close(); } catch(e) {} }
  _partySocket = null; _isGroupLeader = false;
}
