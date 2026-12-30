{
  const $ = id => document.getElementById(id);
  const pick = (list, not) => { const l = list.filter(x => x !== not); return l[Math.floor(Math.random() * l.length)]; };

  // Stars (same pattern every visit)
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  $('stars').innerHTML = Array.from({ length: 130 }, () => {
    const x = rnd() * 1600, y = rnd() * 760;
    return Math.hypot(x - 1140, y - 470) < 410 ? '' : `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="${(0.8 + rnd() * 2).toFixed(1)}"/>`;
  }).join('');

  // Tickets. Add your own seats and perks to these lists.
  const seats = ['Sofa, under the dog', 'Sofa, the crumb end', 'Floor, near a sock', 'Behind a tall panda', 'The stairs, facing away', 'Inside the toy box', 'Kitchen, listen through the wall', 'Beanbag you can never leave', 'Armchair (Grandad is in it)'];
  const perks = ['One (1) popcorn', 'Half a biscuit', 'A firm handshake', 'Somebody else’s drink', 'Bamboo, slightly chewed', 'Unlimited blinking', 'A wave from The Nose'];
  const showName = () => { $('nm').textContent = $('who').value.trim() || 'Very Important Panda'; };
  $('who').addEventListener('input', showName);
  $('tf').addEventListener('submit', e => {
    e.preventDefault();
    showName();
    $('seat').textContent = pick(seats, $('seat').textContent);
    $('perk').textContent = pick(perks, $('perk').textContent);
  });

  // The button
  const warnings = ['We said do not.', 'That was the ship’s toilet. It was full.', 'Mission control can smell it from here.', 'Please stop. The Nose is very sensitive.', 'You are now captain of the poo.', 'Nine. Of course you pressed it nine times.'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let presses = 0, audio;

  function parp() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    audio.resume();
    const t = audio.currentTime, len = 0.45 + Math.random() * 0.6;
    const osc = audio.createOscillator(), wob = audio.createOscillator(), depth = audio.createGain(), low = audio.createBiquadFilter(), vol = audio.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95 + Math.random() * 50, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + len);
    wob.type = 'square'; wob.frequency.value = 22 + Math.random() * 14; depth.gain.value = 26;
    low.type = 'lowpass'; low.frequency.value = 620;
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + len);
    wob.connect(depth).connect(osc.frequency);
    osc.connect(low).connect(vol).connect(audio.destination);
    osc.start(t); wob.start(t); osc.stop(t + len); wob.stop(t + len);
  }

  function rain() {
    if (calm.matches || document.querySelectorAll('.drop').length > 90) return;
    for (let i = 0; i < 26; i++) {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('class', 'drop');
      s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `width:${28 + Math.random() * 60}px;left:${Math.random() * 96}vw;animation-duration:${1.3 + Math.random() * 1.8}s;animation-delay:${Math.random() * 0.7}s;--r:${Math.random() * 720 - 360}deg`;
      s.innerHTML = '<use href="#poo"/>';
      s.addEventListener('animationend', () => s.remove());
      document.body.append(s);
    }
  }

  $('flush').addEventListener('click', () => {
    presses++;
    $('warn').textContent = presses === 9 ? warnings[5] : warnings[(presses - 1) % 5];
    parp();
    rain();
  });
}
