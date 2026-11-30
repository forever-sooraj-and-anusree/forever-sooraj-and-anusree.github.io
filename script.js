(() => {
  'use strict';
  const c = window.WEDDING || {};
  const $ = s => document.querySelector(s);
  const all = (s, text) => document.querySelectorAll(s).forEach(el => { el.textContent = text; });
  const groom = c.groom || 'Sooraj K', bride = c.bride || 'Anusree Anil';
  all('[data-groom]', groom); all('[data-bride]', bride);
  all('[data-initials]', `${groom.charAt(0)} & ${bride.charAt(0)}`);
  all('[data-city]', c.city || 'Our wedding destination');
  all('[data-venue]', c.venue || 'Venue to be announced');
  document.title = `${groom} & ${bride} | Wedding invitation`;
  const date = c.date ? new Date(c.date) : null;
  const validDate = date && Number.isFinite(date.getTime());
  const endParsed = c.endDate ? new Date(c.endDate) : null;
  const endDate = endParsed && endParsed > date ? endParsed : (validDate ? new Date(date.getTime() + 7200000) : null);
  function formatDate(value) {
    const d = new Date(value);
    return Number.isFinite(d.getTime()) ? new Intl.DateTimeFormat('en-IN', {day:'numeric', month:'long', year:'numeric', timeZone:c.timeZone || 'Asia/Kolkata'}).format(d) : 'Date to be announced';
  }
  if (validDate) all('[data-date]', formatDate(c.date));
  $('#wedding-venue').textContent = [c.venue, c.address].filter(Boolean).join(', ') || 'Venue to be announced';
  $('#ceremony-time').textContent = c.ceremonyTime || 'Time to be announced';
  $('#wedding-venue-name').textContent = [c.venue, c.address].filter(Boolean).join(', ') || 'Venue to be announced';
  $('#groom-description').textContent = c.groomDescription || '';
  $('#bride-description').textContent = c.brideDescription || '';
  $('#dinner-date').textContent = c.dinner?.date ? formatDate(c.dinner.date) : 'Date to be announced';
  $('#dinner-time').textContent = c.dinner?.time || 'Time to be announced';
  $('#dinner-venue').textContent = c.dinner?.venue || 'Venue to be announced';
  function photo(id, src, alt) { if(src) { const img = $(id); img.src = src; img.alt = alt; } }
  photo('#hero-photo', c.heroPhoto, `${groom} and ${bride}`);
  // Portraits: show a real photo if one is configured, otherwise a gold initial under a jasmine garland.
  function portrait(who, name, src, fam) {
    $(`#${who}-initial`).textContent = name.charAt(0);
    $(`#${who}-parents`).textContent = fam?.parents || '';
    $(`#${who}-home`).textContent = fam?.home || '';
    if (!src && c.portraitStyle === 'figure') src = `assets/${who}-figure.svg`;
    if (src) { const img = $(`#${who}-photo`); img.src = src; img.alt = src.endsWith('-figure.svg') ? `Illustration of ${name} in traditional Kerala wedding attire` : name; $(`#${who}-portrait`).classList.add('has-photo'); }
  }
  portrait('groom', groom, c.groomPhoto, c.groomFamily);
  portrait('bride', bride, c.bridePhoto, c.brideFamily);
  if (c.portraitStyle === 'couple' && c.couplePhoto) {
    const img = $('#couple-img'); img.src = c.couplePhoto; img.alt = `${groom} and ${bride}`;
    $('#couple-photo').hidden = false; $('#couple').classList.add('with-couple-photo');
  }
  // Jasmine-and-marigold garland draped across the top of each arch.
  document.querySelectorAll('.mini-garland').forEach(svg => {
    let seed = 11, out = '';
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const x0 = 26, x1 = 244, top = 64, sag = 58, yAt = x => top + sag * (1 - ((x - 135) / 109) ** 2);
    out += `<path d="M${x0} ${top} Q135 ${top + sag * 2} ${x1} ${top}" fill="none" stroke="#7d8a5e" stroke-width="1.2"/>`;
    for (let i = 0; i <= 18; i++) {
      const x = x0 + i * (x1 - x0) / 18, y = yAt(x);
      if (i % 6 === 0) { out += `<circle cx="${x}" cy="${y}" r="7" fill="#e38b2c"/><circle cx="${x}" cy="${y}" r="4.2" fill="#f0a640"/>`; continue; }
      out += `<g transform="translate(${x} ${y}) rotate(${rnd() * 72})">`;
      for (let k = 0; k < 5; k++) out += `<ellipse cx="0" cy="-4" rx="2.4" ry="4.4" fill="#fffdf6" stroke="#d6d0bd" stroke-width=".5" transform="rotate(${k * 72})"/>`;
      out += `<circle r="1.5" fill="#e4c766"/></g>`;
      if (i % 2) out += `<ellipse cx="${x + 5}" cy="${y + 6}" rx="2" ry="5" fill="#7d8a5e" transform="rotate(30 ${x + 5} ${y + 6})"/>`;
    }
    [x0, x1].forEach(x => { for (let j = 1; j <= 4; j++) out += `<circle cx="${x}" cy="${top + j * 8}" r="2.8" fill="#fffdf6" stroke="#d6d0bd" stroke-width=".5"/>`; out += `<circle cx="${x}" cy="${top + 41}" r="5" fill="#e38b2c"/>`; });
    svg.innerHTML = out;
  });
  if (c.mapUrl && /^https?:\/\//i.test(c.mapUrl)) {
    $('#directions').href = c.mapUrl; $('#directions').hidden = false; $('#venue-note').hidden = true;
  }
  const shortDay = v => { const d = new Date(v); return Number.isFinite(d.getTime()) ? new Intl.DateTimeFormat('en-IN', {day:'numeric', month:'short', timeZone:c.timeZone || 'Asia/Kolkata'}).format(d).toUpperCase() : ''; };
  $('#dinner-venue-name').textContent = c.dinner?.venue || 'Venue to be announced';
  $('#dinner-when').textContent = [shortDay(c.dinner?.date), c.dinner?.time].filter(Boolean).join(', ') || 'THE EVE';
  $('#wedding-when').textContent = [shortDay(c.date), c.ceremonyTime].filter(Boolean).join(', ');
  if (c.dinner?.mapUrl && /^https?:\/\//i.test(c.dinner.mapUrl)) {
    $('#dinner-directions').href = c.dinner.mapUrl; $('#dinner-directions').hidden = false;
  }
  // ---- Celebration: confetti poppers + "The wedding has begun!" message ----
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti() {
    const canvas = $('#confetti'), ctx = canvas.getContext('2d');
    const colors = ['#626d50','#c9a45c','#e3b7a8','#a9b38f','#f3e3b5','#d98f7e','#ffffff'];
    let parts = [], w, h, dpr;
    const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; canvas.width = w*dpr; canvas.height = h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resize(); addEventListener('resize', resize);
    const rand = (a,b) => a + Math.random()*(b-a);
    // A popper fires a cone of paper from a point, aimed at an angle (radians).
    const pop = (x, y, angle, count, speed) => { for(let i=0;i<count;i++){ const a = angle + rand(-.45,.45), v = rand(speed*.5, speed);
      parts.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, s:rand(5,10), r:rand(0,6.28), vr:rand(-.25,.25), c:colors[i%colors.length], shape:Math.random()<.3?'circle':Math.random()<.5?'strip':'square', life:0, tilt:rand(0,6.28)}); } };
    const shower = count => { for(let i=0;i<count;i++) parts.push({x:rand(0,w), y:rand(-h*.6,-10), vx:rand(-1,1), vy:rand(1,3), s:rand(5,9), r:rand(0,6.28), vr:rand(-.2,.2), c:colors[i%colors.length], shape:Math.random()<.5?'strip':'square', life:0, tilt:rand(0,6.28)}); };
    const n = w < 600 ? .6 : 1;
    const volley = () => { const sp = Math.max(w,h)*.028; pop(0, h, -Math.PI/3, 130*n, sp); pop(w, h, -Math.PI*2/3, 130*n, sp); };
    volley(); setTimeout(volley, 900); setTimeout(() => shower(160*n), 400); setTimeout(() => { pop(w/2, h, -Math.PI/2, 120*n, Math.max(w,h)*.03); }, 1800);
    const start = performance.now();
    canvas.classList.add('on');
    (function frame(now){
      ctx.clearRect(0,0,w,h);
      parts = parts.filter(p => p.y < h + 40 && p.life < 600);
      for(const p of parts){
        p.life++; p.vy += .18; p.vx *= .985; p.vy *= .985; p.x += p.vx + Math.sin(p.tilt)*.6; p.y += p.vy; p.r += p.vr; p.tilt += .05;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.tilt)); ctx.fillStyle = p.c;
        if(p.shape==='circle'){ ctx.beginPath(); ctx.arc(0,0,p.s/2,0,6.28); ctx.fill(); }
        else if(p.shape==='strip') ctx.fillRect(-p.s/2,-p.s*.15,p.s*1.4,p.s*.35);
        else ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.7);
        ctx.restore();
      }
      if(parts.length || now - start < 2500) requestAnimationFrame(frame);
      else { canvas.classList.remove('on'); ctx.clearRect(0,0,w,h); removeEventListener('resize', resize); }
    })(start);
  }
  let celebrated = false;
  function celebrate() {
    if (celebrated) return; celebrated = true;
    const box = $('#celebrate'), close = $('#celebrate-close');
    box.hidden = false; document.body.classList.add('celebrating');
    requestAnimationFrame(() => box.classList.add('show'));
    close.focus({preventScroll:true});
    const dismiss = () => { box.classList.remove('show'); document.body.classList.remove('celebrating'); setTimeout(() => { box.hidden = true; }, reduceMotion ? 0 : 400); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if(e.key === 'Escape') dismiss(); };
    close.addEventListener('click', dismiss, {once:true});
    box.addEventListener('click', e => { if(e.target === box) dismiss(); });
    document.addEventListener('keydown', onKey);
    if (!reduceMotion) confetti();
  }

  let timer;
  function tick() {
    if (!validDate) return;
    const remaining = Math.max(0, date.getTime() - Date.now());
    const total = Math.floor(remaining / 1000);
    const values = [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60];
    ['days','hours','minutes','seconds'].forEach((id,i) => { $(`#${id}`).textContent = String(values[i]).padStart(2,'0'); });
    $('#countdown-note').textContent = remaining > 0 ? 'Until we say “I do”. We can’t wait to see you.' : 'The wedding has begun! Join the celebrations — blessings and joy to all.';
    if (!remaining) { $('#countdown-title').innerHTML = 'Forever <em>starts here.</em>'; clearInterval(timer); celebrate(); }
  }
  tick(); if(validDate && !celebrated) timer = setInterval(tick, 1000);
  // RFC 5545 escaping and line folding for a portable calendar download.
  const escapeICS = s => String(s || '').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
  const stamp = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z');
  const fold = line => { let out = '', size = 0; for(const char of line) { const bytes = new TextEncoder().encode(char).length; if(size + bytes > 73) { out += '\r\n '; size = 1; } out += char; size += bytes; } return out; };
  // Apple devices (iPhone, iPad, Mac) get a calendar file that opens in Apple Calendar.
  // Everyone else (Android, Windows, WhatsApp/Instagram in-app browsers) gets Google Calendar
  // with the event pre-filled — they just tap Save.
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMac = !isIOS && /Macintosh|Mac OS X/.test(ua);
  $('#calendar').addEventListener('click', () => {
    const note = $('#calendar-note');
    if(!validDate) { note.textContent = 'The calendar invitation will be ready once our wedding date is confirmed.'; return; }
    const title = `${groom} & ${bride} — Wedding`;
    const where = [c.venue, c.address].filter(Boolean).join(', ');
    const details = ['We would love to celebrate with you.', c.mapUrl ? `Directions: ${c.mapUrl}` : '', /^https?:/.test(location.protocol) ? `Invitation: ${location.href.split(/[?#]/)[0]}` : ''].filter(Boolean).join('\n');
    if (isIOS || isMac) {
      const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:wedding-${date.getTime()}@invitation.local`,`DTSTAMP:${stamp(new Date())}`,`DTSTART:${stamp(date)}`,`DTEND:${stamp(endDate)}`,`SUMMARY:${escapeICS(title)}`,`LOCATION:${escapeICS(where)}`,`DESCRIPTION:${escapeICS(details)}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${escapeICS(title)}`,'TRIGGER:-PT2H','END:VALARM','END:VEVENT','END:VCALENDAR'];
      const ics = lines.map(fold).join('\r\n') + '\r\n';
      if (isIOS) {
        // iOS shows its "Add to Calendar" sheet when opening a calendar data link directly.
        location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
        note.textContent = 'Tap “Add to Calendar” (or “Add All”) to save the wedding.';
      } else {
        const url = URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
        const a = document.createElement('a'); a.href = url; a.download = 'wedding-invitation.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
        note.textContent = 'Calendar file downloaded — open it to add the wedding to your calendar.';
      }
      return;
    }
    const gcal = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action:'TEMPLATE', text:title, dates:`${stamp(date)}/${stamp(endDate)}`, location:where, details, ctz:c.timeZone || 'Asia/Kolkata'}).toString();
    const win = window.open(gcal, '_blank');
    if (win) win.opener = null; else location.href = gcal;
    note.textContent = 'Opening Google Calendar — tap Save to add the wedding.';
  });
  $('#share').addEventListener('click', async () => {
    const note = $('#share-note');
    if(location.protocol === 'file:') { note.textContent = 'Publish the website first to share its web link with your guests.'; return; }
    try {
      const data = {title:document.title,text:`Join us to celebrate ${groom} & ${bride}!`,url:location.href};
      if(navigator.share) { await navigator.share(data); note.textContent = 'Thank you for sharing our day.'; }
      else if(navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(location.href); note.textContent = 'Invitation link copied.'; }
      else { note.textContent = `Copy this invitation link: ${location.href}`; }
    } catch(error) { if(error.name !== 'AbortError') note.textContent = 'Please copy the address from your browser to share the invitation.'; }
  });
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }),{threshold:0.1});
    document.querySelectorAll('.section-heading,.person,.event-card,.venue-copy,.quote blockquote').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  }
})();

