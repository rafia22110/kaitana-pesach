// ============================================================
//  renderDailyMissions — 5 כרטיסיות נפרדות, ברורות, עיצוב חזק
// ============================================================

function renderDailyMissions() {
  var grid = document.getElementById('daily-grid');
  if (!grid) return;
  var activeDay = loadActiveDay();

  grid.innerHTML = DAILY_MISSIONS.map(function(m, i) {
    var dayNum = i + 1;
    var isToday = dayNum === activeDay;
    var isLocked = dayNum > activeDay;
    var isDone   = dayNum < activeDay;

    var statusLabel = isDone   ? '✅ הֻשְׁלַם'
                    : isToday  ? '📌 הַיּוֹם'
                    : isLocked ? '🔒 נָעוּל' : '';

    var statusColor = isDone   ? '#13ecc8'
                    : isToday  ? '#c48c1a'
                    : '#888';

    var cardBorder  = isToday  ? '2px solid #c48c1a' : '1.5px solid rgba(255,255,255,0.08)';
    var cardBg      = isToday  ? 'linear-gradient(135deg,#1e1400,#2a1a00)'
                    : isDone   ? 'linear-gradient(135deg,#0a1a14,#0d2018)'
                    : 'linear-gradient(135deg,#111,#181818)';

    var btnStyle = isToday
      ? 'background:linear-gradient(135deg,#c48c1a,#f0c040);color:#1a1a2e;font-weight:800;border:none;'
      : isDone
      ? 'background:rgba(19,236,200,0.12);color:#13ecc8;border:1px solid #13ecc8;font-weight:600;'
      : 'background:rgba(255,255,255,0.06);color:rgba(255,255,255,0.35);border:1px solid rgba(255,255,255,0.1);cursor:not-allowed;';

    var mJson = JSON.stringify(m).replace(/'/g, '&#39;');

    return '<div style="background:'+cardBg+';border:'+cardBorder+';border-radius:20px;padding:24px 20px;direction:rtl;position:relative;transition:transform .2s;overflow:hidden;"'
      + (isToday ? ' onmouseover="this.style.transform=\'scale(1.02)\'" onmouseout="this.style.transform=\'scale(1)\'"' : '') + '>'

      // גלואו עבור היום הנוכחי
      + (isToday ? '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at top right,rgba(196,140,26,0.12),transparent 60%);pointer-events:none;"></div>' : '')

      // תווית סטטוס
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">'
        + '<span style="font-size:11px;font-weight:700;color:'+statusColor+';letter-spacing:1px;text-transform:uppercase;">'+statusLabel+'</span>'
        + '<span style="font-size:11px;color:rgba(255,255,255,0.3);">'+m.day+'</span>'
      + '</div>'

      // אייקון + כותרת
      + '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">'
        + '<div style="font-size:2.2rem;min-width:44px;text-align:center;">'+m.icon+'</div>'
        + '<div>'
          + '<h3 style="margin:0 0 2px;font-size:16px;font-weight:800;color:#fff;line-height:1.3;">'+m.title+'</h3>'
          + '<div style="font-size:12px;color:rgba(255,255,255,0.45);">'+m.tasks.length+' שְׁאֵלוֹת · +'+m.points+' נְקֻדּוֹת</div>'
        + '</div>'
      + '</div>'

      // תיאור קצר
      + '<p style="font-size:13px;color:rgba(255,255,255,0.6);line-height:1.65;margin:0 0 16px;direction:rtl;">'+m.desc.substring(0,120)+'...</p>'

      // שורת תחתית
      + '<button onclick=\'openMission('+mJson+')\' '
        + (isLocked || !currentUser ? 'disabled ' : '')
        + 'style="width:100%;padding:11px;border-radius:100px;font-size:14px;cursor:'+(isLocked?'not-allowed':'pointer')+';font-family:Heebo,sans-serif;transition:all .2s;'+btnStyle+'">'
        + (isToday ? '▶ פְּתַח וְשַׂחֵק' : isDone ? 'צְפֵה שׁוּב' : 'יוֹם '+dayNum+' — נָעוּל')
      + '</button>'
    + '</div>';
  }).join('');
}

// ============================================================
//  openMission — מודל מלא: טקסט מקור + שאלות interactive
//  משתמש ב-overlay משל עצמו (לא modal-box הישן)
// ============================================================

function openMission(missionData) {
  currentMissionData = missionData;

  // בנה overlay מלא
  var existing = document.getElementById('mission-overlay');
  if (existing) existing.remove();

  var completedTasks = {};

  var overlay = document.createElement('div');
  overlay.id = 'mission-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,0.92);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;direction:rtl;';

  // --- HTML המודל ---
  var tasksHtml = '';
  if (missionData.tasks) {
    missionData.tasks.forEach(function(task, i) {
      var optionsHtml = '';
      if (task.type === 'multiple_choice') {
        task.options.forEach(function(opt) {
          var safeCorrect = (task.correct || '').replace(/\\/g,'\\\\').replace(/'/g,"\\'");
          optionsHtml += '<button class="mq-opt" onclick="missionAnswerClick(this,\''+safeCorrect+'\','+i+')" '
            + 'style="display:block;width:100%;text-align:right;background:rgba(255,255,255,0.05);border:1.5px solid rgba(255,255,255,0.12);border-radius:12px;padding:12px 16px;color:#fff;font-size:14px;font-family:Heebo,sans-serif;cursor:pointer;margin-bottom:8px;transition:all .2s;direction:rtl;"'
            + ' onmouseover="if(!this.dataset.answered){this.style.background=\'rgba(196,140,26,0.18)\';this.style.borderColor=\'#c48c1a\';}"'
            + ' onmouseout="if(!this.dataset.answered){this.style.background=\'rgba(255,255,255,0.05)\';this.style.borderColor=\'rgba(255,255,255,0.12)\';}">'+opt+'</button>';
        });
      } else {
        optionsHtml = '<textarea id="open-ans-'+i+'" placeholder="כְּתֹב אֶת תְּשׁוּבָתְךָ כָּאן..." '
          + 'style="width:100%;min-height:90px;background:rgba(255,255,255,0.06);border:1.5px solid rgba(255,255,255,0.15);border-radius:12px;padding:12px 14px;color:#fff;font-size:14px;font-family:Heebo,sans-serif;resize:vertical;direction:rtl;box-sizing:border-box;outline:none;"></textarea>'
          + '<button onclick="submitOpenAnswer('+i+')" style="margin-top:8px;background:rgba(196,140,26,0.2);color:#f0c040;border:1px solid #c48c1a;border-radius:100px;padding:8px 20px;font-size:13px;cursor:pointer;font-family:Heebo,sans-serif;">שְׁלַח תְּשׁוּבָה ←</button>';
      }

      tasksHtml += '<div id="task-block-'+i+'" style="margin-bottom:20px;">'
        + '<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;">'
          + '<div style="background:rgba(196,140,26,0.25);color:#f0c040;border-radius:50%;min-width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;">'+(i+1)+'</div>'
          + '<p style="margin:0;font-size:15px;font-weight:700;color:#fff;line-height:1.6;flex:1;">'+task.question+'</p>'
        + '</div>'
        + '<div class="mq-opts">'+optionsHtml+'</div>'
        + '<div id="mq-fb-'+i+'" style="min-height:0;overflow:hidden;transition:all .3s;"></div>'
      + '</div>';
    });
  }

  overlay.innerHTML = '<div style="width:100%;max-width:560px;min-height:100vh;padding:24px 16px 48px;box-sizing:border-box;">'

    // כותרת + סגירה
    + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">'
      + '<button onclick="closeMissionOverlay()" style="background:rgba(255,255,255,0.1);border:none;color:#fff;width:38px;height:38px;border-radius:50%;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>'
      + '<div style="text-align:center;flex:1;">'
        + '<div style="font-size:2rem;margin-bottom:4px;">'+missionData.icon+'</div>'
        + '<h2 style="margin:0;font-size:20px;font-weight:900;color:#f0c040;">'+missionData.title+'</h2>'
        + '<div style="font-size:12px;color:rgba(255,255,255,0.45);margin-top:2px;">'+missionData.day+' · +'+missionData.points+' נְקֻדּוֹת</div>'
      + '</div>'
      + '<div style="width:38px;"></div>'
    + '</div>'

    // טקסט מקור
    + (missionData.sourceText ? (
        '<div style="background:linear-gradient(135deg,rgba(196,140,26,0.15),rgba(196,140,26,0.06));border:1px solid rgba(196,140,26,0.35);border-radius:16px;padding:18px 20px;margin-bottom:16px;direction:rtl;">'
          + '<div style="font-size:10px;color:#c48c1a;letter-spacing:2px;margin-bottom:8px;font-weight:700;">📜 טֶקְסְט מָקוֹר</div>'
          + '<div style="font-size:17px;font-weight:700;line-height:2;color:#f0c040;font-family:\'Frank Ruhl Libre\',serif;">'+missionData.sourceText.hebrew+'</div>'
          + '<div style="font-size:11px;color:rgba(196,140,26,0.6);margin-top:8px;">'+missionData.sourceText.source+'</div>'
        + '</div>'
        + '<div style="background:rgba(255,255,255,0.04);border-radius:14px;padding:14px 16px;margin-bottom:24px;font-size:13px;color:rgba(255,255,255,0.7);line-height:1.75;">'+missionData.sourceText.explanation+'</div>'
      ) : '')

    // שאלות
    + '<div style="margin-bottom:28px;">'
      + '<h3 style="font-size:14px;color:rgba(255,255,255,0.5);letter-spacing:1.5px;margin:0 0 16px;font-weight:600;">שְׁאֵלוֹת</h3>'
      + tasksHtml
    + '</div>'

    // כפתור שלח
    + '<button id="mission-submit-btn" onclick="submitMissionOverlay()" style="width:100%;padding:16px;background:linear-gradient(135deg,#c48c1a,#f0c040);color:#1a1a2e;font-size:16px;font-weight:900;border:none;border-radius:100px;cursor:pointer;font-family:Heebo,sans-serif;box-shadow:0 0 24px rgba(196,140,26,0.4);">שְׁלַח אֶת הַמִּשִּׂימָה ✓</button>'

  + '</div>';

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  // סגירה בלחיצה על רקע
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeMissionOverlay();
  });
}

function missionAnswerClick(btn, correct, idx) {
  var opts = btn.closest('.mq-opts').querySelectorAll('.mq-opt');
  var fb   = document.getElementById('mq-fb-'+idx);
  var isOk = btn.textContent.trim() === correct;

  opts.forEach(function(b) {
    b.dataset.answered = '1';
    b.style.cursor = 'default';
    b.onmouseover = null; b.onmouseout = null;
  });

  if (isOk) {
    btn.style.background = 'rgba(19,236,200,0.18)';
    btn.style.borderColor = '#13ecc8';
    btn.style.color = '#13ecc8';
    if (fb) {
      var exp = (currentMissionData && currentMissionData.tasks[idx]) ? (currentMissionData.tasks[idx].explanation||'') : '';
      fb.innerHTML = '<div style="margin-top:8px;background:rgba(19,236,200,0.1);border-radius:10px;padding:10px 14px;">'
        + '<span style="color:#13ecc8;font-weight:700;">✅ נָכוֹן!</span>'
        + (exp ? '<div style="color:rgba(255,255,255,0.65);font-size:13px;margin-top:4px;line-height:1.6;">'+exp+'</div>' : '')
        + '</div>';
    }
  } else {
    btn.style.background = 'rgba(255,80,80,0.12)';
    btn.style.borderColor = '#ff6b6b';
    opts.forEach(function(b) {
      if (b.textContent.trim() === correct) {
        b.style.background = 'rgba(19,236,200,0.15)';
        b.style.borderColor = '#13ecc8';
      }
    });
    if (fb) {
      var exp = (currentMissionData && currentMissionData.tasks[idx]) ? (currentMissionData.tasks[idx].explanation||'') : '';
      fb.innerHTML = '<div style="margin-top:8px;background:rgba(255,80,80,0.1);border-radius:10px;padding:10px 14px;">'
        + '<span style="color:#ff6b6b;font-weight:700;">❌ לֹא נָכוֹן</span>'
        + (exp ? '<div style="color:rgba(255,255,255,0.65);font-size:13px;margin-top:4px;line-height:1.6;">'+exp+'</div>' : '')
        + '</div>';
    }
  }
}

function submitOpenAnswer(idx) {
  var ta = document.getElementById('open-ans-'+idx);
  if (!ta || !ta.value.trim()) { showToast('⚠️ כְּתֹב תְּשׁוּבָה'); return; }
  var fb = document.getElementById('mq-fb-'+idx);
  if (fb) {
    var exp = (currentMissionData && currentMissionData.tasks[idx]) ? (currentMissionData.tasks[idx].explanation||'') : '';
    fb.innerHTML = '<div style="margin-top:8px;background:rgba(19,236,200,0.1);border-radius:10px;padding:10px 14px;">'
      + '<span style="color:#13ecc8;font-weight:700;">✅ תְּשׁוּבָתְךָ נִשְׁמְרָה!</span>'
      + (exp ? '<div style="color:rgba(255,255,255,0.65);font-size:13px;margin-top:4px;line-height:1.6;">'+exp+'</div>' : '')
      + '</div>';
    ta.style.borderColor = '#13ecc8';
    ta.disabled = true;
  }
}

function closeMissionOverlay() {
  var ov = document.getElementById('mission-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}

function submitMissionOverlay() {
  if (!currentUser) { showToast('⚠️ נָא לְהִתְחַבֵּר תְּחִלָּה'); return; }
  var m = currentMissionData;
  if (!m) return;

  // אסוף תשובות open_text
  var openAnswers = [];
  if (m.tasks) {
    m.tasks.forEach(function(task, i) {
      if (task.type === 'open_text') {
        var ta = document.getElementById('open-ans-'+i);
        if (ta && ta.value.trim()) openAnswers.push(ta.value.trim());
      }
    });
  }

  var btn = document.getElementById('mission-submit-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'שׁוֹלֵחַ...'; }

  gasPost({
    action: 'submitMission',
    code:  currentUser.code,
    name:  currentUser.name,
    missionId: m.id,
    missionTitle: m.title,
    answer: openAnswers.join(' | ') || '(שְׁאֵלוֹת רִבּוּי בְּחִירָה)',
    points: m.points,
    autoApprove: true,
  }).then(function() {
    currentUser.points = (currentUser.points || 0) + (m.points || 0);
    saveUser(currentUser);
    updateUserUI();
    showToast('🏆 מִשִּׂימָה הוּשְׁלְמָה! +'+m.points+' נְקֻדּוֹת');
    closeMissionOverlay();
    currentMissionData = null;
  }).catch(function() {
    currentUser.points = (currentUser.points || 0) + (m.points || 0);
    saveUser(currentUser);
    updateUserUI();
    showToast('🏆 +'+m.points+' נְקֻדּוֹת');
    closeMissionOverlay();
  });
}
