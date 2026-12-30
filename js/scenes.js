(function () {
  'use strict';

  const SCENE_META = [
    {
      id: 'mine',
      key: '1',
      name: 'Miniera del Piccone',
      emoji: '⛏️',
      accent: '#f59e0b',
      short: 'Un minatore scava cristalli nella roccia',
      failHint: 'Se esci: si spezza il piccone',
      brokenEmoji: '⛏️💥',
      brokenTitle: 'Il piccone si è spezzato!',
      brokenDesc: 'Hai lasciato la pagina e il colpo è andato storto. Ripara il piccone per continuare a scavare!',
      victoryEmoji: '💎',
      victoryTitle: 'Vena di diamante trovata!',
      victoryDesc: 'Il masso si è aperto rivelando il tesoro. Ottima concentrazione!',
      narrations: {
        idle: 'Il minatore aspetta il primo colpo di piccone.',
        paused: 'Pausa meritata: il minatore si asciuga la fronte.',
        broken: 'Crack! Il manico di legno ha ceduto.',
        victory: 'Tesoro estratto! Il carrello brilla di cristalli.',
        running: [
          'Scavo iniziale: ogni colpo apre la roccia.',
          'Compaiono le prime venature dorate!',
          'Il masso è pieno di crepe: si intravede l’ametista!',
          'Ultimo sforzo: il nucleo di diamante sta cedendo!'
        ]
      }
    },
    {
      id: 'lighthouse',
      key: '2',
      name: 'Faro nella Tempesta',
      emoji: '🗼',
      accent: '#38bdf8',
      short: 'Il fascio di luce guida la barca al porto',
      failHint: 'Se esci: si frantuma la lente',
      brokenEmoji: '🗼⚡',
      brokenTitle: 'La lente del faro è andata in frantumi!',
      brokenDesc: 'Un’ondata ha colpito il faro mentre eri distratto. Ripara il vetro per guidare la barca!',
      victoryEmoji: '🌅',
      victoryTitle: 'Alba sul porto sicuro!',
      victoryDesc: 'La tempesta è passata e la barca è arrivata in salvo.',
      narrations: {
        idle: 'Il faro attende di illuminare la notte.',
        paused: 'Il fascio resta fisso sulla baia calma.',
        broken: 'Lampi e vetri ovunque: il mare è in tempesta!',
        victory: 'Il sole sorge sul mare calmo.',
        running: [
          'La luce taglia le prime onde scure.',
          'La barca segue con sicurezza il fascio luminoso.',
          'Le nuvole iniziano a diradarsi all’orizzonte.',
          'L’alba dorata è vicinissima!'
        ]
      }
    },
    {
      id: 'garden',
      key: '3',
      name: 'Giardino Zen',
      emoji: '🌸',
      accent: '#f472b6',
      short: 'Annaffia il germoglio fino alla fioritura',
      failHint: 'Se esci: si rovescia l’innaffiatoio',
      brokenEmoji: '🥀💧',
      brokenTitle: 'L’innaffiatoio si è rovesciato!',
      brokenDesc: 'La pianta ha perso i petali e è arrivata una nuvola grigia. Rimetti in sesto il giardino!',
      victoryEmoji: '🌸',
      victoryTitle: 'Fioritura completa!',
      victoryDesc: 'Il tuo bonsai di ciliegio splende in tutta la sua bellezza.',
      narrations: {
        idle: 'Un piccolo germoglio riposa nella terra calda.',
        paused: 'Il giardiniere ascolta il vento tra le foglie.',
        broken: 'Oh no! Terra bagnata e petali caduti.',
        victory: 'Tripudio di fiori rosa sotto i raggi del sole!',
        running: [
          'Le prime gocce nutrono il piccolo stelo.',
          'I rami crescono forti e compaiono le foglie.',
          'I boccioli si aprono lentamente al sole.',
          'Ultima spinta verso la fioritura completa!'
        ]
      }
    },
    {
      id: 'forge',
      key: '4',
      name: 'Fucina del Fabbro',
      emoji: '🔥',
      accent: '#fb923c',
      short: 'Forgia una spada leggendaria tra le scintille',
      failHint: 'Se esci: la lama si incrina',
      brokenEmoji: '🗡️💔',
      brokenTitle: 'La lama si è spezzata sull’incudine!',
      brokenDesc: 'Il metallo si è raffreddato troppo in fretta mentre eri via. Riaccendi la fucina!',
      victoryEmoji: '⚔️',
      victoryTitle: 'Capolavoro forgiato!',
      victoryDesc: 'Una spada runica perfetta, temprata dalla tua costanza.',
      narrations: {
        idle: 'Il lingotto aspetta il calore della fucina.',
        paused: 'La brace riposa piano accanto al martello.',
        broken: 'Il ferro freddo si è spaccato in due.',
        victory: 'Lama lucente e rune attive: opera d’arte!',
        running: [
          'Il metallo si arroventa tra le braci.',
          'Colpo dopo colpo la lama prende forma.',
          'L’acciaio scintilla di energia incandescente.',
          'Ultime martellate prima della tempra finale!'
        ]
      }
    },
    {
      id: 'rocket',
      key: '5',
      name: 'Razzo Orbitale',
      emoji: '🚀',
      accent: '#818cf8',
      short: 'Decolla dalla rampa fino alle stelle',
      failHint: 'Se esci: guasto allo scudo termico',
      brokenEmoji: '🚀🛑',
      brokenTitle: 'Anomalia in volo: paracadute aperto!',
      brokenDesc: 'Hai perso il contatto con la torre di controllo. Ripristina i motori per il rilancio!',
      victoryEmoji: '🛰️',
      victoryTitle: 'Orbita raggiunta!',
      victoryDesc: 'Hai attraversato l’atmosfera e brillato tra le stelle.',
      narrations: {
        idle: 'Sistemi pronti sulla rampa di lancio.',
        paused: 'Assetto stabile in attesa di nuova spinta.',
        broken: 'Allarme rosso! Pannelli termici sganciati.',
        victory: 'Inserimento orbitale riuscito con successo!',
        running: [
          'Accensione motori e distacco dalla rampa!',
          'Attraversiamo le nuvole ad alta velocità.',
          'Stratosfera superata: il cielo si tinge di stelle!',
          'Orizzonte terrestre in vista: quasi in orbita!'
        ]
      }
    },
    {
      id: 'alchemy',
      key: '6',
      name: 'Pozione Alchemica',
      emoji: '🧪',
      accent: '#a78bfa',
      short: 'Distilla un elisir dorato nel laboratorio',
      failHint: 'Se esci: la fiala trabocca e scoppia',
      brokenEmoji: '🧪💨',
      brokenTitle: 'Boom! La pozione è esplosa!',
      brokenDesc: 'Senza controllo l’alambicco ha fatto una nuvola viola. Pulisci il tavolo e riprova!',
      victoryEmoji: '✨',
      victoryTitle: 'Elisir d’oro purissimo!',
      victoryDesc: 'La formula è riuscita alla perfezione senza una sola goccia persa.',
      narrations: {
        idle: 'Candela accesa e fiala pronta alla distillazione.',
        paused: 'La fiamma sobbolle piano sotto il vetro.',
        broken: 'Schiuma viola ovunque e un po’ di fuliggine!',
        victory: 'La pozione brilla come polvere di stelle!',
        running: [
          'Le prime erbe luminose colorano l’infuso.',
          'La reazione accelera verso il verde smeraldo.',
          'Turbinii zaffiro illuminano il laboratorio.',
          'Sta diventando oro liquido purissimo!'
        ]
      }
    }
  ];

  const META_BY_ID = Object.fromEntries(SCENE_META.map(m => [m.id, m]));

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpColor(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    const rr = Math.round(lerp(ar, br, t));
    const rg = Math.round(lerp(ag, bg, t));
    const rb = Math.round(lerp(ab, bb, t));
    return `rgb(${rr},${rg},${rb})`;
  }
  function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  class SceneRenderer {
    constructor(canvas, onActionSound) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onActionSound = onActionSound || (() => {});
      this.sceneId = 'mine';
      this.status = 'idle'; // idle | running | paused | broken | victory
      this.progress = 0; // 0..1
      this.elapsedSec = 0;
      this.width = 800;
      this.height = 450;
      this.time = 0;
      this.animPhase = 0;
      this.lastSwingIdx = -1;
      this.breakTime = 0;
      this.repairTime = 0;
      this.victoryTime = 0;
      this.shake = 0;
      this.flash = 0;
      this.particles = [];
      this.ambient = [];
      this.stars = [];
      this.seedAmbient();
      this.resize();
    }

    seedAmbient() {
      this.ambient = [];
      for (let i = 0; i < 42; i++) {
        this.ambient.push({
          x: Math.random(),
          y: Math.random(),
          s: 0.6 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.04,
          vy: (Math.random() - 0.5) * 0.04,
          p: Math.random() * Math.PI * 2,
          c: Math.random()
        });
      }
      this.stars = [];
      for (let i = 0; i < 90; i++) {
        this.stars.push({
          x: Math.random(),
          y: Math.random(),
          r: 0.5 + Math.random() * 1.8,
          tw: Math.random() * Math.PI * 2
        });
      }
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = Math.round(rect.width * dpr);
      this.canvas.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setScene(id) {
      if (!META_BY_ID[id]) return;
      this.sceneId = id;
      this.particles = [];
      this.shake = 0;
      this.flash = 0;
      this.lastSwingIdx = -1;
      if (this.status === 'broken') this.breakTime = 0.01;
    }

    setState(status, progress, elapsedSec) {
      const prev = this.status;
      this.status = status;
      this.progress = clamp(progress, 0, 1);
      this.elapsedSec = elapsedSec || 0;
      if (status === 'broken' && prev !== 'broken') {
        this.triggerBreak();
      }
      if (status === 'victory' && prev !== 'victory') {
        this.triggerVictory();
      }
    }

    spawnParticle(p) {
      if (this.particles.length > 260) this.particles.shift();
      this.particles.push(Object.assign({
        x: this.width * 0.5,
        y: this.height * 0.5,
        vx: 0, vy: 0,
        g: 220,
        size: 4,
        life: 0.8,
        maxLife: 0.8,
        color: '#fff',
        shape: 'circle',
        rot: 0,
        vrot: 0
      }, p));
    }

    triggerBurst(x, y, count, colors, speed = 170, shape = 'circle', g = 240, sizeRange = [2.5, 5.5]) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = speed * (0.35 + Math.random() * 0.85);
        this.spawnParticle({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - speed * 0.25,
          g,
          size: lerp(sizeRange[0], sizeRange[1], Math.random()),
          life: 0.45 + Math.random() * 0.65,
          maxLife: 1.1,
          color: colors[i % colors.length],
          shape,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10
        });
      }
    }

    triggerClick(normX, normY) {
      const x = normX * this.width;
      const y = normY * this.height;
      const palette = {
        mine: ['#fde047', '#f59e0b', '#a78bfa', '#67e8f9'],
        lighthouse: ['#e0f2fe', '#38bdf8', '#fde68a', '#ffffff'],
        garden: ['#f9a8d4', '#f472b6', '#86efac', '#fef08a'],
        forge: ['#fef08a', '#fb923c', '#ef4444', '#ffffff'],
        rocket: ['#c7d2fe', '#22d3ee', '#fde047', '#f472b6'],
        alchemy: ['#d8b4fe', '#34d399', '#67e8f9', '#fde047']
      }[this.sceneId];
      this.triggerBurst(x, y, 16, palette, 150, this.sceneId === 'garden' ? 'petal' : 'spark', 120, [3, 6]);
      this.shake = Math.max(this.shake, 3);
      if (this.status !== 'broken') this.onActionSound(this.sceneId);
    }

    triggerBreak() {
      this.breakTime = 0.001;
      this.shake = 16;
      this.flash = 0.85;
      const cx = this.width * 0.5;
      const cy = this.height * 0.52;
      if (this.sceneId === 'mine') {
        this.triggerBurst(cx + 18, cy + 12, 34, ['#b45309', '#94a3b8', '#fde047', '#64748b', '#78350f'], 240, 'rect', 340, [3, 8]);
      } else if (this.sceneId === 'lighthouse') {
        this.triggerBurst(cx, this.height * 0.28, 38, ['#e0f2fe', '#bae6fd', '#38bdf8', '#fde68a'], 270, 'shard', 360, [4, 9]);
      } else if (this.sceneId === 'garden') {
        this.triggerBurst(cx, this.height * 0.45, 34, ['#a16207', '#78350f', '#9ca3af', '#be185d', '#60a5fa'], 175, 'petal', 180, [4, 8]);
      } else if (this.sceneId === 'forge') {
        this.triggerBurst(cx, this.height * 0.62, 40, ['#94a3b8', '#64748b', '#fb923c', '#ef4444', '#475569'], 260, 'shard', 380, [3, 8]);
      } else if (this.sceneId === 'rocket') {
        this.triggerBurst(cx, this.height * 0.48, 44, ['#ef4444', '#f97316', '#334155', '#e2e8f0', '#facc15'], 260, 'rect', 220, [4, 9]);
      } else {
        this.triggerBurst(cx, this.height * 0.54, 42, ['#c084fc', '#a855f7', '#581c87', '#e9d5ff', '#f472b6'], 230, 'circle', 210, [5, 11]);
      }
    }

    triggerRepair() {
      this.repairTime = 0.7;
      this.flash = 0.45;
      this.shake = 4;
      this.triggerBurst(this.width * 0.5, this.height * 0.52, 34, ['#fde047', '#ffffff', '#34d399', '#38bdf8'], 200, 'spark', 60, [3, 6.5]);
    }

    triggerVictory() {
      this.victoryTime = 0.001;
      this.flash = 0.65;
      this.shake = 6;
      const colors = ['#fde047', '#f472b6', '#38bdf8', '#34d399', '#c084fc', '#fb923c'];
      this.triggerBurst(this.width * 0.5, this.height * 0.46, 70, colors, 280, 'rect', 190, [4, 8]);
      this.triggerBurst(this.width * 0.28, this.height * 0.42, 30, colors, 210, 'spark', 140, [3, 6]);
      this.triggerBurst(this.width * 0.72, this.height * 0.42, 30, colors, 210, 'spark', 140, [3, 6]);
    }

    step(dt) {
      const clampedDt = Math.min(dt, 0.05);
      this.time += clampedDt;
      if (this.status === 'running') {
        this.animPhase += clampedDt;
      } else if (this.status === 'victory') {
        this.animPhase += clampedDt * 0.55;
        this.victoryTime += clampedDt;
        if (Math.random() < clampedDt * 3.5) {
          const colors = ['#fde047', '#f472b6', '#38bdf8', '#34d399', '#ffffff'];
          this.spawnParticle({
            x: this.width * (0.15 + Math.random() * 0.7),
            y: -10,
            vx: (Math.random() - 0.5) * 45,
            vy: 60 + Math.random() * 60,
            g: 30,
            size: 4 + Math.random() * 4,
            life: 2.2,
            maxLife: 2.2,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: 'rect',
            rot: Math.random() * 6,
            vrot: (Math.random() - 0.5) * 6
          });
        }
      } else if (this.status === 'broken') {
        this.breakTime += clampedDt;
      }
      if (this.repairTime > 0) this.repairTime = Math.max(0, this.repairTime - clampedDt);
      if (this.shake > 0) this.shake = Math.max(0, this.shake - clampedDt * 32);
      if (this.flash > 0) this.flash = Math.max(0, this.flash - clampedDt * 2.2);

      // Update particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= clampedDt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.g * clampedDt;
        p.x += p.vx * clampedDt;
        p.y += p.vy * clampedDt;
        p.rot += p.vrot * clampedDt;
      }

      this.render();
    }

    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      if (w < 20 || h < 20) return;

      ctx.save();
      if (this.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
      }

      switch (this.sceneId) {
        case 'mine': this.drawMine(ctx, w, h); break;
        case 'lighthouse': this.drawLighthouse(ctx, w, h); break;
        case 'garden': this.drawGarden(ctx, w, h); break;
        case 'forge': this.drawForge(ctx, w, h); break;
        case 'rocket': this.drawRocket(ctx, w, h); break;
        case 'alchemy': this.drawAlchemy(ctx, w, h); break;
      }

      this.drawParticles(ctx);

      if (this.repairTime > 0) {
        ctx.fillStyle = `rgba(255, 250, 210, ${this.repairTime * 0.4})`;
        ctx.fillRect(0, 0, w, h);
      }
      if (this.flash > 0.01) {
        ctx.fillStyle = this.status === 'broken'
          ? `rgba(255, 80, 95, ${this.flash * 0.28})`
          : `rgba(255, 255, 235, ${this.flash * 0.3})`;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
    }

    drawParticles(ctx) {
      for (const p of this.particles) {
        const a = clamp(p.life / Math.min(0.45, p.maxLife), 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else if (p.shape === 'shard') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.7, p.size * 0.6);
          ctx.lineTo(-p.size * 0.55, p.size * 0.4);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'spark') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.32, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.32, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // ---------------------------------------------------------
    // 1. MINIERA DEL PICCONE
    // ---------------------------------------------------------
    drawMine(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = this.progress;
      const groundY = h * 0.77;

      // Cavern background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      if (broken) {
        bg.addColorStop(0, '#0f121e');
        bg.addColorStop(1, '#1a1420');
      } else {
        bg.addColorStop(0, '#14111b');
        bg.addColorStop(0.55, '#221a21');
        bg.addColorStop(1, '#181316');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Far cave silhouette arches
      ctx.fillStyle = '#0f0c14';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.2);
      ctx.quadraticCurveTo(w * 0.25, h * 0.02, w * 0.52, h * 0.14);
      ctx.quadraticCurveTo(w * 0.8, h * 0.01, w, h * 0.25);
      ctx.lineTo(w, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();

      // Stalactites
      ctx.fillStyle = '#1b141c';
      const stal = [0.08, 0.18, 0.34, 0.46, 0.62, 0.77, 0.9];
      stal.forEach((sx, i) => {
        const sh = h * (0.09 + (i % 3) * 0.045);
        ctx.beginPath();
        ctx.moveTo(w * sx - 18, 0);
        ctx.lineTo(w * sx + 18, 0);
        ctx.lineTo(w * sx, sh);
        ctx.closePath();
        ctx.fill();
      });

      // Wooden support beams
      ctx.fillStyle = '#3f2818';
      ctx.fillRect(w * 0.1, 0, 14, groundY);
      ctx.fillRect(w * 0.88, 0, 14, groundY);
      ctx.fillStyle = '#4f321e';
      ctx.fillRect(w * 0.07, h * 0.16, w * 0.86, 13);

      // Lantern warm glow
      const lanX = w * 0.24;
      const lanY = h * 0.24 + Math.sin(this.time * (running ? 2.4 : 1.1)) * 2;
      const flicker = broken ? 0.28 : 0.92 + Math.sin(this.time * 9) * 0.06;
      const glow = ctx.createRadialGradient(lanX, lanY, 4, lanX, lanY, w * 0.38);
      if (broken) {
        glow.addColorStop(0, 'rgba(248, 113, 113, 0.32)');
        glow.addColorStop(1, 'rgba(248, 113, 113, 0)');
      } else {
        glow.addColorStop(0, `rgba(251, 191, 36, ${0.42 * flicker})`);
        glow.addColorStop(0.45, `rgba(245, 158, 11, ${0.14 * flicker})`);
        glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Hanging lantern
      ctx.strokeStyle = '#6b5344';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lanX, h * 0.16 + 13);
      ctx.lineTo(lanX, lanY - 9);
      ctx.stroke();
      ctx.fillStyle = broken ? '#523438' : '#7c4a1d';
      roundRect(ctx, lanX - 8, lanY - 8, 16, 18, 4);
      ctx.fill();
      ctx.fillStyle = broken ? '#fca5a5' : '#fef08a';
      ctx.beginPath();
      ctx.arc(lanX, lanY + 1, 5, 0, Math.PI * 2);
      ctx.fill();

      // Rails & ground
      ctx.fillStyle = '#2b201f';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#3c2e2b';
      ctx.fillRect(0, groundY, w, 6);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, groundY + 10, w, 4);
      for (let x = 18; x < w; x += 36) {
        ctx.fillStyle = '#4a3121';
        ctx.fillRect(x, groundY + 13, 12, 5);
      }

      // Ore cart on the left filling with gems
      const cartX = w * 0.14;
      const cartY = groundY - 30;
      const gemsInCart = Math.floor(p * 7) + (victory ? 3 : 0);
      for (let i = 0; i < gemsInCart; i++) {
        const gx = cartX + 12 + (i * 9) % 44;
        const gy = cartY + 2 - Math.floor(i / 4) * 7;
        ctx.fillStyle = i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#fde047' : '#c084fc';
        ctx.beginPath();
        ctx.moveTo(gx, gy - 8);
        ctx.lineTo(gx + 7, gy);
        ctx.lineTo(gx - 6, gy + 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(cartX, cartY);
      ctx.lineTo(cartX + 68, cartY);
      ctx.lineTo(cartX + 60, cartY + 26);
      ctx.lineTo(cartX + 8, cartY + 26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.fillRect(cartX - 2, cartY - 2, 72, 5);
      [cartX + 16, cartX + 52].forEach(wx => {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(wx, groundY + 8, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(wx, groundY + 8, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Crystal Boulder on the right
      const rockX = w * 0.63;
      const rockY = groundY;
      const rockScale = victory ? 0.55 : lerp(1, 0.72, p * 0.85);
      // Ambient crystal glow behind boulder
      const cGlow = ctx.createRadialGradient(rockX + 8, rockY - 68, 10, rockX + 8, rockY - 68, 130 + p * 70);
      cGlow.addColorStop(0, victory ? 'rgba(56,189,248,0.55)' : `rgba(167,139,250,${0.12 + p * 0.35})`);
      cGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cGlow;
      ctx.fillRect(rockX - 180, rockY - 240, 360, 260);

      // Swing timing & impact hitstop
      const swingSpeed = 2.05; // hits per 1s cycle
      const cyc = (this.animPhase * swingSpeed) % 1;
      const swingIdx = Math.floor(this.animPhase * swingSpeed);
      let impactOffset = 0;
      if (running && swingIdx !== this.lastSwingIdx && cyc > 0.56) {
        this.lastSwingIdx = swingIdx;
        this.shake = Math.max(this.shake, 4.5);
        this.triggerBurst(rockX - 42 * rockScale, rockY - 62 * rockScale, 10, ['#fde047', '#f59e0b', '#cbd5e1', '#a78bfa'], 165, 'shard', 340, [2.5, 5.5]);
        this.onActionSound('mine');
      }
      if (running && cyc > 0.56 && cyc < 0.72) {
        impactOffset = Math.sin((cyc - 0.56) / 0.16 * Math.PI) * 5;
      }

      ctx.save();
      ctx.translate(rockX + impactOffset, rockY);
      ctx.scale(rockScale, rockScale);

      // Boulder shape
      if (!victory) {
        ctx.fillStyle = '#474353';
        ctx.beginPath();
        ctx.moveTo(-88, 0);
        ctx.lineTo(-96, -54);
        ctx.lineTo(-68, -124);
        ctx.lineTo(-10, -148);
        ctx.lineTo(58, -128);
        ctx.lineTo(96, -68);
        ctx.lineTo(88, 0);
        ctx.closePath();
        ctx.fill();

        // Facets
        ctx.fillStyle = '#5a5469';
        ctx.beginPath();
        ctx.moveTo(-68, -124);
        ctx.lineTo(-10, -148);
        ctx.lineTo(14, -92);
        ctx.lineTo(-42, -72);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#332f3d';
        ctx.beginPath();
        ctx.moveTo(14, -92);
        ctx.lineTo(58, -128);
        ctx.lineTo(96, -68);
        ctx.lineTo(88, 0);
        ctx.lineTo(18, 0);
        ctx.closePath();
        ctx.fill();

        // Glowing ore veins based on progress
        const veins = [
          { x: -34, y: -88, c: '#fbbf24', t: 0.08 },
          { x: 22, y: -74, c: '#c084fc', t: 0.25 },
          { x: -12, y: -42, c: '#38bdf8', t: 0.45 },
          { x: 34, y: -102, c: '#fde047', t: 0.62 },
          { x: -50, y: -48, c: '#67e8f9', t: 0.78 }
        ];
        veins.forEach(v => {
          if (p >= v.t) {
            ctx.fillStyle = v.c;
            ctx.beginPath();
            ctx.moveTo(v.x, v.y - 16);
            ctx.lineTo(v.x + 12, v.y - 2);
            ctx.lineTo(v.x + 2, v.y + 14);
            ctx.lineTo(v.x - 10, v.y + 2);
            ctx.closePath();
            ctx.fill();
          }
        });

        // Progressive cracks
        const crackCount = Math.min(5, Math.floor(p * 6) + (broken ? 1 : 0));
        ctx.strokeStyle = p > 0.6 ? '#bae6fd' : '#1b1721';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        if (crackCount >= 1) {
          ctx.beginPath(); ctx.moveTo(-64, -76); ctx.lineTo(-32, -68); ctx.lineTo(-14, -84); ctx.stroke();
        }
        if (crackCount >= 2) {
          ctx.beginPath(); ctx.moveTo(-32, -68); ctx.lineTo(-22, -40); ctx.lineTo(-42, -20); ctx.stroke();
        }
        if (crackCount >= 3) {
          ctx.beginPath(); ctx.moveTo(-14, -84); ctx.lineTo(14, -108); ctx.lineTo(28, -82); ctx.stroke();
        }
        if (crackCount >= 4) {
          ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(18, -32); ctx.lineTo(44, -52); ctx.stroke();
        }
        if (crackCount >= 5) {
          ctx.beginPath(); ctx.moveTo(-10, -148); ctx.lineTo(-4, -110); ctx.lineTo(-14, -84); ctx.stroke();
        }
      } else {
        // Shattered open crystal treasure core!
        ctx.fillStyle = '#3f3a4a';
        ctx.beginPath();
        ctx.moveTo(-98, 0); ctx.lineTo(-82, -44); ctx.lineTo(-48, -28); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(32, 0); ctx.lineTo(50, -34); ctx.lineTo(88, -48); ctx.lineTo(100, 0); ctx.closePath(); ctx.fill();

        const pulse = 1 + Math.sin(this.time * 4) * 0.08;
        ctx.save();
        ctx.scale(pulse, pulse);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(0, -126); ctx.lineTo(42, -66); ctx.lineTo(0, -10); ctx.lineTo(-42, -66); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.moveTo(0, -126); ctx.lineTo(14, -66); ctx.lineTo(-22, -66); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Miner character
      const minerX = w * 0.43;
      const bounce = victory ? Math.abs(Math.sin(this.time * 6)) * -18 : (running ? Math.sin(cyc * Math.PI * 2) * 2.5 : Math.sin(this.time * 2) * 1.2);
      const minerY = groundY + bounce;

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(minerX, groundY + 2, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(minerX, minerY);

      // Boots & Legs
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-13, -24, 10, 24);
      ctx.fillRect(3, -24, 10, 24);
      ctx.fillStyle = '#3b2416';
      roundRect(ctx, -15, -7, 15, 8, 3); ctx.fill();
      roundRect(ctx, 2, -7, 15, 8, 3); ctx.fill();

      // Body / Overalls
      ctx.fillStyle = '#2563eb';
      roundRect(ctx, -18, -58, 36, 38, 10); ctx.fill();
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(-15, -56, 30, 14);
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(-9, -42, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9, -42, 2.6, 0, Math.PI * 2); ctx.fill();

      // Head
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath(); ctx.arc(0, -76, 17, 0, Math.PI * 2); ctx.fill();
      // Rosy cheeks
      ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
      ctx.beginPath(); ctx.arc(9, -72, 4, 0, Math.PI * 2); ctx.fill();
      // Eyes & mouth
      ctx.strokeStyle = '#1e1b18';
      ctx.lineWidth = 2;
      if (broken) {
        // X eyes / shocked
        [-4, 8].forEach(ex => {
          ctx.beginPath(); ctx.moveTo(ex - 2.5, -80); ctx.lineTo(ex + 2.5, -75); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(ex + 2.5, -80); ctx.lineTo(ex - 2.5, -75); ctx.stroke();
        });
        ctx.beginPath(); ctx.arc(3, -66, 4.5, 0, Math.PI * 2); ctx.stroke();
        // Dizzy stars orbiting head
        for (let i = 0; i < 3; i++) {
          const ang = this.time * 4 + i * (Math.PI * 2 / 3);
          const sx = Math.cos(ang) * 24;
          const sy = -104 + Math.sin(ang) * 7;
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        ctx.fillStyle = '#1e1b18';
        ctx.beginPath(); ctx.arc(6, -77, 2.5, 0, Math.PI * 2); ctx.fill();
        if (victory) {
          ctx.beginPath(); ctx.arc(5, -71, 6, 0, Math.PI); ctx.stroke();
        } else if (this.status === 'paused') {
          ctx.beginPath(); ctx.moveTo(1, -69); ctx.lineTo(10, -69); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(5, -71, 4, 0.1, Math.PI - 0.1); ctx.stroke();
        }
      }

      // Hard hat
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -81, 18, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      roundRect(ctx, -21, -83, 42, 6, 3); ctx.fill();
      // Headlamp
      ctx.fillStyle = broken ? '#64748b' : '#e0f2fe';
      roundRect(ctx, 11, -93, 9, 8, 2); ctx.fill();
      if (!broken) {
        const beam = ctx.createLinearGradient(20, -89, 130, -56);
        beam.addColorStop(0, 'rgba(254, 249, 195, 0.28)');
        beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(20, -91);
        ctx.lineTo(155, -125);
        ctx.lineTo(155, -35);
        ctx.lineTo(20, -86);
        ctx.closePath();
        ctx.fill();
      }

      // Pickaxe arm animation
      let armAngle = -0.35;
      if (running) {
        if (cyc < 0.42) {
          armAngle = lerp(0.15, -1.65, cyc / 0.42); // Wind-up
        } else if (cyc < 0.58) {
          armAngle = lerp(-1.65, 0.72, (cyc - 0.42) / 0.16); // Strike!
        } else {
          armAngle = lerp(0.72, 0.15, (cyc - 0.58) / 0.42); // Recover
        }
      } else if (this.status === 'paused') {
        armAngle = 0.55;
      } else if (victory) {
        armAngle = -1.35 + Math.sin(this.time * 8) * 0.2;
      } else if (broken) {
        armAngle = 0.25;
      }

      ctx.save();
      ctx.translate(8, -50);
      ctx.rotate(armAngle);
      // Sleeve
      ctx.fillStyle = '#e11d48';
      roundRect(ctx, -4, -6, 28, 12, 6); ctx.fill();
      // Hand
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath(); ctx.arc(24, 0, 6, 0, Math.PI * 2); ctx.fill();

      if (!broken) {
        // Intact Pickaxe
        ctx.fillStyle = '#92400e';
        ctx.fillRect(20, -36, 7, 54);
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(23, -40);
        ctx.quadraticCurveTo(48, -36, 56, -18);
        ctx.quadraticCurveTo(38, -26, 23, -29);
        ctx.quadraticCurveTo(8, -26, -6, -18);
        ctx.quadraticCurveTo(2, -36, 23, -40);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(19, -37, 9, 10);
      } else {
        // Snapped short wooden stub!
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.moveTo(20, 14); ctx.lineTo(27, 14); ctx.lineTo(27, -14); ctx.lineTo(24, -10); ctx.lineTo(21, -15); ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.restore(); // end miner

      // Broken pickaxe head & upper handle flying / resting on ground!
      if (broken) {
        const t = clamp(this.breakTime, 0, 1);
        const flyX = lerp(minerX + 35, rockX - 36, Math.min(1, t * 2.2));
        const flyY = lerp(groundY - 90, groundY - 4, Math.min(1, t * 2.2)) - Math.sin(Math.min(1, t * 2.2) * Math.PI) * 58;
        const rot = lerp(0.2, 2.35, Math.min(1, t * 2.2));
        ctx.save();
        ctx.translate(flyX, flyY);
        ctx.rotate(rot);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-3, -6, 6, 26);
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.quadraticCurveTo(24, -6, 30, 10);
        ctx.quadraticCurveTo(14, 2, 0, -1);
        ctx.quadraticCurveTo(-14, 2, -26, 10);
        ctx.quadraticCurveTo(-20, -6, 0, -10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Floating dust motes
      this.ambient.slice(0, 18).forEach(m => {
        const mx = ((m.x + this.time * 0.008 * (m.c + 0.3)) % 1) * w;
        const my = ((m.y + Math.sin(this.time + m.p) * 0.02 + 1) % 1) * groundY;
        ctx.fillStyle = broken ? 'rgba(148,163,184,0.22)' : 'rgba(253,224,71,0.25)';
        ctx.beginPath();
        ctx.arc(mx, my, m.s, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // ---------------------------------------------------------
    // 2. FARO NELLA TEMPESTA
    // ---------------------------------------------------------
    drawLighthouse(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = this.progress;
      const horizonY = h * 0.68;

      // Sky evolves from stormy dusk to golden dawn
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      if (broken) {
        sky.addColorStop(0, '#070a14');
        sky.addColorStop(1, '#1e2235');
      } else {
        sky.addColorStop(0, lerpColor('#0b1630', '#38bdf8', victory ? 0.9 : p * 0.65));
        sky.addColorStop(1, lerpColor('#1d3557', '#fde68a', victory ? 1 : p * 0.72));
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizonY + 8);

      // Rising sun at higher progress
      if (!broken && (p > 0.25 || victory)) {
        const sp = victory ? 1 : clamp((p - 0.25) / 0.75, 0, 1);
        const sunY = lerp(horizonY + 34, h * 0.34, sp);
        const sg = ctx.createRadialGradient(w * 0.76, sunY, 12, w * 0.76, sunY, 140);
        sg.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
        sg.addColorStop(0.35, 'rgba(251, 191, 36, 0.4)');
        sg.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(w * 0.5, 0, w * 0.5, horizonY);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(w * 0.76, sunY, 30, 0, Math.PI * 2); ctx.fill();
      }

      // Clouds
      ctx.fillStyle = broken ? 'rgba(30, 36, 52, 0.85)' : `rgba(226, 232, 240, ${0.14 + p * 0.25})`;
      for (let i = 0; i < 4; i++) {
        const cx = ((w * (0.18 + i * 0.27) + this.time * (broken ? 26 : 9)) % (w + 180)) - 90;
        const cy = h * (0.16 + (i % 2) * 0.11);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 70, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx - 32, cy + 8, 42, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 34, cy + 8, 46, 17, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Lightning flicker when broken
      if (broken && Math.sin(this.time * 13) > 0.94) {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.62, 0);
        ctx.lineTo(w * 0.58, h * 0.22);
        ctx.lineTo(w * 0.64, h * 0.34);
        ctx.lineTo(w * 0.59, horizonY);
        ctx.stroke();
      }

      // Rotating lighthouse beam
      const lx = w * 0.32;
      const ly = h * 0.28;
      if (!broken) {
        const sweep = running ? Math.sin(this.animPhase * 1.45) : (victory ? 0.25 : 0);
        const beamLen = w * 0.88;
        const beamGrad = ctx.createLinearGradient(lx, ly, lx + Math.cos(sweep * 0.35) * beamLen, ly + Math.sin(sweep * 0.35) * 140);
        beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.62)');
        beamGrad.addColorStop(0.65, 'rgba(254, 249, 195, 0.18)');
        beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
        ctx.fillStyle = beamGrad;
        const angle = sweep * 0.32;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(beamLen, -85);
        ctx.lineTo(beamLen, 85);
        ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(-beamLen * 0.55, -60);
        ctx.lineTo(-beamLen * 0.55, 60);
        ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Far waves
      const waveAmp = broken ? 14 : lerp(9, 4, p);
      const drawWave = (yBase, color, spd, amp, freq) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 14) {
          const y = yBase + Math.sin(x * freq + this.time * spd) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      };
      drawWave(horizonY, broken ? '#0f172a' : '#0e4166', running ? 2.1 : 1.1, waveAmp * 0.7, 0.014);

      // Rocky island
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.moveTo(w * 0.14, horizonY + 54);
      ctx.quadraticCurveTo(w * 0.25, horizonY - 28, w * 0.36, horizonY - 26);
      ctx.quadraticCurveTo(w * 0.45, horizonY - 10, w * 0.49, horizonY + 54);
      ctx.closePath();
      ctx.fill();

      // Lighthouse Tower
      const baseW = 68, topW = 40;
      const topY = ly + 18;
      const botY = horizonY - 16;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(lx - baseW / 2, botY);
      ctx.lineTo(lx - topW / 2, topY);
      ctx.lineTo(lx + topW / 2, topY);
      ctx.lineTo(lx + baseW / 2, botY);
      ctx.closePath();
      ctx.fill();
      // Red stripes
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lx - baseW / 2, botY);
      ctx.lineTo(lx - topW / 2, topY);
      ctx.lineTo(lx + topW / 2, topY);
      ctx.lineTo(lx + baseW / 2, botY);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(lx - 45, topY + (botY - topY) * 0.22, 90, 26);
      ctx.fillRect(lx - 45, topY + (botY - topY) * 0.62, 90, 28);
      ctx.restore();
      // Balcony
      ctx.fillStyle = '#1e293b';
      roundRect(ctx, lx - 27, topY - 4, 54, 8, 3); ctx.fill();
      // Lantern room
      ctx.fillStyle = broken ? '#1e293b' : '#fef08a';
      ctx.fillRect(lx - 17, ly - 12, 34, 30);
      if (broken) {
        // Broken glass jagged lines
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(lx - 16, ly - 10); ctx.lineTo(lx - 2, ly + 8); ctx.lineTo(lx + 15, ly - 6);
        ctx.stroke();
      }
      // Roof dome
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.arc(lx, ly - 12, 20, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(lx, ly - 34, 4, 0, Math.PI * 2); ctx.fill();

      // Sailboat guided along the ocean
      const boatX = broken ? w * 0.78 : lerp(w * 0.86, w * 0.54, victory ? 1 : p);
      const boatY = horizonY + 12 + Math.sin(this.time * (broken ? 4 : 2.1)) * (waveAmp * 0.55);
      const boatTilt = broken ? -0.35 + Math.sin(this.time * 5) * 0.12 : Math.sin(this.time * 2) * 0.06;
      ctx.save();
      ctx.translate(boatX, boatY);
      ctx.rotate(boatTilt);
      ctx.fillStyle = '#7c2d12';
      ctx.beginPath();
      ctx.moveTo(-26, 0); ctx.lineTo(28, 0); ctx.lineTo(18, 12); ctx.lineTo(-18, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(0, -34); ctx.lineTo(20, -3); ctx.lineTo(0, -3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.moveTo(-2, -26); ctx.lineTo(-16, -4); ctx.lineTo(-2, -4); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Distress flare when broken
      if (broken) {
        ctx.fillStyle = '#ff4d6d';
        const fx = boatX - 10;
        const fy = boatY - 62 - (this.breakTime % 1.2) * 28;
        ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.fill();
        const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 26);
        fg.addColorStop(0, 'rgba(255, 77, 109, 0.7)');
        fg.addColorStop(1, 'rgba(255, 77, 109, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(fx, fy, 26, 0, Math.PI * 2); ctx.fill();
      }

      // Foreground waves
      drawWave(horizonY + 26, broken ? '#082032' : '#0369a1', running ? -2.6 : -1.4, waveAmp, 0.018);
      drawWave(horizonY + 52, broken ? '#061321' : '#075985', running ? 3.2 : 1.7, waveAmp * 1.05, 0.021);

      // Rain when broken or early storm
      if (broken || p < 0.35) {
        const rainAlpha = broken ? 0.55 : (0.35 - p) * 0.9;
        ctx.strokeStyle = `rgba(186, 230, 253, ${rainAlpha})`;
        ctx.lineWidth = 1.3;
        for (let i = 0; i < (broken ? 40 : 18); i++) {
          const rx = ((i * 57 + this.time * 220) % (w + 60)) - 30;
          const ry = ((i * 93 + this.time * 520) % h);
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 20); ctx.stroke();
        }
      }
    }

    // ---------------------------------------------------------
    // 3. GIARDINO ZEN (BONSAI)
    // ---------------------------------------------------------
    drawGarden(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = this.progress;
      const growth = victory ? 1 : (broken ? Math.max(0.2, p) : Math.max(0.12, p));
      const groundY = h * 0.77;

      // Sky
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      if (broken) {
        sky.addColorStop(0, '#1e2430');
        sky.addColorStop(1, '#3b4252');
      } else {
        sky.addColorStop(0, lerpColor('#1f2937', '#60a5fa', victory ? 0.95 : 0.4 + p * 0.5));
        sky.addColorStop(1, lerpColor('#4c1d3d', '#fde68a', victory ? 0.95 : 0.4 + p * 0.55));
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sun / sunbeams
      if (!broken) {
        const sunX = w * 0.78, sunY = h * 0.22;
        const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 160);
        sg.addColorStop(0, 'rgba(254, 249, 195, 0.9)');
        sg.addColorStop(0.4, 'rgba(253, 224, 71, 0.22)');
        sg.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
      } else {
        // Gloomy raincloud
        ctx.fillStyle = '#475569';
        const cx = w * 0.52, cy = h * 0.2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 78, 28, 0, 0, Math.PI * 2);
        ctx.ellipse(cx - 42, cy + 8, 46, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 42, cy + 8, 48, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(148,163,184,0.45)';
        for (let i = 0; i < 14; i++) {
          const rx = cx - 64 + i * 10;
          const ry = cy + 28 + ((this.time * 240 + i * 33) % (groundY - cy - 40));
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 14); ctx.stroke();
        }
      }

      // Rolling hills
      ctx.fillStyle = broken ? '#2f3d33' : '#166534';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.25, groundY - 48, w * 0.58, groundY - 8);
      ctx.quadraticCurveTo(w * 0.85, groundY - 44, w, groundY - 6);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = broken ? '#3b4036' : '#15803d';
      ctx.fillRect(0, groundY, w, h - groundY);

      // Ceramic Pot
      const potX = w * 0.53;
      const potY = groundY;
      // Spilled water puddle when broken
      if (broken) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.beginPath();
        ctx.ellipse(potX - 96, groundY + 16, 68, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.moveTo(potX - 58, potY - 26);
      ctx.lineTo(potX + 58, potY - 26);
      ctx.lineTo(potX + 46, potY + 14);
      ctx.lineTo(potX - 46, potY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c2410c';
      roundRect(ctx, potX - 64, potY - 34, 128, 11, 5); ctx.fill();
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.ellipse(potX, potY - 29, 52, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Recursive growing Sakura Bonsai Tree
      const sway = Math.sin(this.time * (running ? 2.1 : 1.1)) * (broken ? 0.02 : 0.055);
      const drawBranch = (x, y, len, angle, depth, thick) => {
        if (depth <= 0 || len < 6) return;
        const droop = broken ? 0.25 : 0;
        const ex = x + Math.sin(angle + sway + droop) * len;
        const ey = y - Math.cos(angle + sway + droop) * len;
        ctx.strokeStyle = broken ? '#57534e' : '#5c3a21';
        ctx.lineWidth = thick;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        if (depth <= 2) {
          // Foliage / blossoms
          const bloomSize = lerp(5, 19, growth);
          const color = broken ? '#78716c' : (growth > 0.45 ? (depth === 1 ? '#f9a8d4' : '#f472b6') : '#4ade80');
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(ex, ey, bloomSize, 0, Math.PI * 2);
          ctx.fill();
          if (!broken && growth > 0.65) {
            ctx.fillStyle = '#fce7f3';
            ctx.beginPath();
            ctx.arc(ex + 5, ey - 4, bloomSize * 0.48, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        const subLen = len * 0.72;
        drawBranch(ex, ey, subLen, angle - 0.52, depth - 1, thick * 0.7);
        drawBranch(ex, ey, subLen, angle + 0.48, depth - 1, thick * 0.7);
      };

      const maxDepth = growth < 0.28 ? 2 : (growth < 0.58 ? 3 : 4);
      const trunkLen = lerp(38, 92, growth);
      drawBranch(potX, potY - 29, trunkLen, 0.04, maxDepth, lerp(6, 15, growth));

      // Little gardener / watering can on the left
      const canX = w * 0.34;
      const canY = broken ? groundY + 4 : groundY - 68 + Math.sin(this.time * 2.5) * (running ? 4 : 1);
      ctx.save();
      ctx.translate(canX, canY);
      ctx.rotate(broken ? -1.45 : (running ? 0.55 + Math.sin(this.animPhase * 3) * 0.1 : -0.1));
      ctx.fillStyle = '#0ea5e9';
      roundRect(ctx, -18, -12, 34, 24, 6); ctx.fill();
      // Handle
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-18, 0, 10, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      // Spout
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(14, -4); ctx.lineTo(34, -18); ctx.lineTo(37, -12); ctx.lineTo(14, 5); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Water stream when running
      if (running) {
        ctx.fillStyle = 'rgba(125, 211, 252, 0.85)';
        for (let i = 0; i < 6; i++) {
          const t = ((this.time * 2.8 + i * 0.18) % 1);
          const wx = lerp(canX + 34, potX - 18, t);
          const wy = lerp(canY - 2, potY - 30, t * t);
          ctx.beginPath(); ctx.arc(wx, wy, 3.2 * (1 - t * 0.3), 0, Math.PI * 2); ctx.fill();
        }
      }

      // Drifting sakura petals
      if (!broken) {
        this.ambient.slice(0, victory ? 28 : 14).forEach(m => {
          const px = ((m.x + this.time * 0.04) % 1) * w;
          const py = ((m.y + this.time * 0.05) % 1) * groundY;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(this.time * 2 + m.p);
          ctx.fillStyle = growth > 0.45 ? 'rgba(249, 168, 212, 0.78)' : 'rgba(134, 239, 172, 0.65)';
          ctx.beginPath();
          ctx.ellipse(0, 0, 4.5, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
    }

    // ---------------------------------------------------------
    // 4. FUCINA DEL FABBRO
    // ---------------------------------------------------------
    drawForge(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = this.progress;
      const groundY = h * 0.79;

      // Stone workshop bg
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, broken ? '#111218' : '#1b110d');
      bg.addColorStop(1, broken ? '#1b1b22' : '#2a1610');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle brick pattern
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 9; r++) {
        const y = r * 42;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        const off = (r % 2) * 32;
        for (let c = 0; c < 18; c++) {
          ctx.beginPath(); ctx.moveTo(c * 64 + off, y); ctx.lineTo(c * 64 + off, y + 42); ctx.stroke();
        }
      }

      // Hearth on the left
      const hx = w * 0.22;
      const hy = groundY - 62;
      // Fire light wash
      if (!broken) {
        const glowR = 210 + Math.sin(this.time * 9) * 18;
        const fg = ctx.createRadialGradient(hx, hy, 12, hx, hy, glowR);
        fg.addColorStop(0, 'rgba(251, 146, 60, 0.55)');
        fg.addColorStop(0.5, 'rgba(234, 88, 12, 0.16)');
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.fillStyle = '#3f3f46';
      roundRect(ctx, hx - 58, hy - 34, 116, 98, 14); ctx.fill();
      ctx.fillStyle = '#18181b';
      roundRect(ctx, hx - 38, hy - 10, 76, 54, 10); ctx.fill();

      // Animated Flames or grey smoke
      if (!broken) {
        for (let i = 0; i < 5; i++) {
          const fx = hx - 22 + i * 11;
          const fh = (running ? 36 : 24) + Math.sin(this.time * 12 + i * 1.3) * 10;
          ctx.fillStyle = i % 2 === 0 ? '#fb923c' : '#fde047';
          ctx.beginPath();
          ctx.moveTo(fx - 9, hy + 42);
          ctx.quadraticCurveTo(fx, hy + 42 - fh, fx + 9, hy + 42);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        for (let i = 0; i < 4; i++) {
          const sy = hy + 18 - ((this.time * 24 + i * 22) % 90);
          ctx.fillStyle = 'rgba(100,116,139,0.28)';
          ctx.beginPath(); ctx.arc(hx + Math.sin(this.time + i) * 12, sy, 16 + i * 3, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Floor
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(0, groundY, w, h - groundY);

      // Anvil in center
      const ax = w * 0.56;
      const ay = groundY - 58;
      ctx.fillStyle = '#57534e';
      roundRect(ctx, ax - 36, ay + 24, 72, 34, 6); ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(ax - 76, ay);
      ctx.lineTo(ax + 66, ay);
      ctx.lineTo(ax + 54, ay + 24);
      ctx.lineTo(ax - 44, ay + 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(ax - 52, ay, 108, 6);

      // Hammer strike timing
      const swingSpeed = 1.9;
      const cyc = (this.animPhase * swingSpeed) % 1;
      const swingIdx = Math.floor(this.animPhase * swingSpeed);
      if (running && swingIdx !== this.lastSwingIdx && cyc > 0.58) {
        this.lastSwingIdx = swingIdx;
        this.shake = Math.max(this.shake, 5);
        this.triggerBurst(ax, ay - 6, 16, ['#fef08a', '#fb923c', '#ffffff', '#f97316'], 210, 'spark', 320, [2.5, 5.5]);
        this.onActionSound('forge');
      }

      // Blade / Ingot on anvil evolving with progress
      const bladeHeat = broken ? '#64748b' : (victory ? '#e0f2fe' : lerpColor('#f97316', '#fef08a', p));
      if (!broken) {
        ctx.save();
        ctx.translate(ax, ay - 5);
        if (victory) {
          ctx.translate(0, -56 + Math.sin(this.time * 3) * 6);
          ctx.rotate(-0.18);
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 24;
        }
        // Guard & hilt
        if (p > 0.45 || victory) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(-76, -4, 24, 8);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(-52, -14, 7, 28);
        }
        // Blade shape widens/sharpens with progress
        const blen = lerp(52, 92, p);
        ctx.fillStyle = bladeHeat;
        ctx.beginPath();
        ctx.moveTo(-45, -7);
        ctx.lineTo(-45 + blen, -6);
        ctx.lineTo(-45 + blen + 16, 0);
        ctx.lineTo(-45 + blen, 6);
        ctx.lineTo(-45, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        // Snapped blade in two cold grey halves!
        ctx.save();
        ctx.translate(ax - 24, ay - 5);
        ctx.rotate(-0.12);
        ctx.fillStyle = '#64748b';
        ctx.beginPath(); ctx.moveTo(-36, -6); ctx.lineTo(14, -6); ctx.lineTo(6, 0); ctx.lineTo(15, 6); ctx.lineTo(-36, 6); ctx.closePath(); ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.translate(ax + 40, groundY - 8);
        ctx.rotate(0.45);
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.moveTo(-20, -6); ctx.lineTo(28, -5); ctx.lineTo(42, 0); ctx.lineTo(28, 5); ctx.lineTo(-20, 6); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Hammer arm
      let hAngle = -0.3;
      if (running) {
        hAngle = cyc < 0.44 ? lerp(0.1, -1.5, cyc / 0.44) : (cyc < 0.6 ? lerp(-1.5, 0.25, (cyc - 0.44) / 0.16) : lerp(0.25, 0.1, (cyc - 0.6) / 0.4));
      } else if (broken) {
        hAngle = -0.95;
      } else if (victory) {
        hAngle = -1.2;
      }
      ctx.save();
      ctx.translate(ax + 84, ay - 36);
      ctx.rotate(hAngle);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-76, -4, 72, 8);
      ctx.fillStyle = '#475569';
      roundRect(ctx, -92, -16, 26, 32, 4); ctx.fill();
      ctx.restore();

      // Rising ambient embers
      if (!broken) {
        this.ambient.slice(0, 20).forEach(m => {
          const ex = ((m.x + Math.sin(this.time + m.p) * 0.04 + 1) % 1) * w;
          const ey = h - ((m.y * h + this.time * 42 * (0.6 + m.c)) % h);
          ctx.fillStyle = m.c > 0.5 ? 'rgba(251,146,60,0.65)' : 'rgba(254,240,138,0.55)';
          ctx.beginPath(); ctx.arc(ex, ey, m.s * 0.85, 0, Math.PI * 2); ctx.fill();
        });
      }
    }

    // ---------------------------------------------------------
    // 5. RAZZO ORBITALE
    // ---------------------------------------------------------
    drawRocket(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = victory ? 1 : this.progress;

      // Sky transitions from launchpad daylight → stratosphere → deep space
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, lerpColor('#1d4ed8', '#050816', Math.min(1, p * 1.25)));
      sky.addColorStop(1, lerpColor('#93c5fd', '#1e1b4b', Math.min(1, p * 1.15)));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Stars fade in as rocket climbs
      const starAlpha = clamp((p - 0.12) * 1.4, 0, 1);
      if (starAlpha > 0.02) {
        this.stars.forEach(s => {
          const sy = (s.y * h + (running ? this.time * 75 * (0.5 + p) : 0)) % h;
          const tw = 0.55 + Math.sin(this.time * 3 + s.tw) * 0.45;
          ctx.fillStyle = `rgba(255,255,255,${starAlpha * tw})`;
          ctx.beginPath(); ctx.arc(s.x * w, sy, s.r, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Earth curved horizon at high altitude
      if (p > 0.55) {
        const ep = (p - 0.55) / 0.45;
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(w * 0.5, h + 460 - ep * 120, 520, Math.PI * 1.15, Math.PI * 1.85);
        ctx.fill();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)';
        ctx.lineWidth = 6;
        ctx.stroke();
      }

      // Clouds scrolling past
      if (p < 0.75) {
        const cAlpha = clamp(1 - (p - 0.35) / 0.4, 0, 0.78);
        ctx.fillStyle = `rgba(255,255,255,${cAlpha})`;
        for (let i = 0; i < 6; i++) {
          const cx = w * ((i * 0.21 + 0.08) % 1);
          const cy = ((i * 95 + (running ? this.time * 160 : 0)) % (h + 120)) - 60;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 62, 20, 0, 0, Math.PI * 2);
          ctx.ellipse(cx - 28, cy + 6, 36, 14, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 28, cy + 6, 38, 15, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Rocket position
      const rx = w * 0.5 + (running ? Math.sin(this.time * 19) * 1.4 : 0);
      const ry = broken ? h * 0.56 + Math.sin(this.time * 2.5) * 10 : lerp(h * 0.62, h * 0.43, p) + Math.sin(this.time * 3) * 4;
      const tilt = broken ? Math.sin(this.time * 3) * 0.28 + 0.16 : 0;

      // Launchpad tower at start
      if (p < 0.22 && !broken) {
        const padOff = p * h * 2.4;
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, h * 0.79 + padOff, w, h);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(w * 0.5 - 86, h * 0.36 + padOff, 14, h * 0.44);
        ctx.fillRect(w * 0.5 - 72, h * 0.48 + padOff, 32, 6);
      }

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(tilt);

      // Emergency parachute if broken!
      if (broken) {
        ctx.strokeStyle = 'rgba(226,232,240,0.8)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-4, -56); ctx.lineTo(-42, -110); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(4, -56); ctx.lineTo(42, -110); ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, -108, 44, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-16, -108); ctx.quadraticCurveTo(0, -152, 16, -108); ctx.closePath(); ctx.fill();
      }

      // Exhaust plume
      if (running || victory) {
        const flameH = (running ? 76 : 42) + Math.sin(this.time * 36) * 14;
        const fg = ctx.createLinearGradient(0, 48, 0, 48 + flameH);
        fg.addColorStop(0, '#fef08a');
        fg.addColorStop(0.45, '#fb923c');
        fg.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(-16, 48);
        ctx.quadraticCurveTo(0, 48 + flameH * 1.18, 16, 48);
        ctx.closePath();
        ctx.fill();
      } else if (broken) {
        // Dark smoke puffs
        for (let i = 0; i < 4; i++) {
          const sy = 56 + ((this.time * 40 + i * 24) % 85);
          ctx.fillStyle = 'rgba(51,65,85,0.55)';
          ctx.beginPath(); ctx.arc(Math.sin(this.time * 4 + i) * 14, sy, 14 + i * 4, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Fins
      ctx.fillStyle = '#e11d48';
      ctx.beginPath(); ctx.moveTo(-22, 16); ctx.lineTo(-42, 48); ctx.lineTo(-22, 44); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(22, 16); ctx.lineTo(42, 48); ctx.lineTo(22, 44); ctx.closePath(); ctx.fill();

      // Body
      ctx.fillStyle = '#f8fafc';
      roundRect(ctx, -24, -44, 48, 92, 16); ctx.fill();
      // Nosecone
      ctx.fillStyle = broken ? '#991b1b' : '#e11d48';
      ctx.beginPath();
      ctx.moveTo(-24, -30);
      ctx.quadraticCurveTo(0, -86, 24, -30);
      ctx.closePath();
      ctx.fill();
      // Porthole window
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(0, -6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#334155';
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.arc(-4, -10, 3.5, 0, Math.PI * 2); ctx.fill();

      // Solar panels unfold on victory
      if (victory) {
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 1.5;
        ctx.fillRect(-78, 4, 52, 20); ctx.strokeRect(-78, 4, 52, 20);
        ctx.fillRect(26, 4, 52, 20); ctx.strokeRect(26, 4, 52, 20);
      }
      ctx.restore();

      // Red strobe tint on break
      if (broken && Math.sin(this.time * 10) > 0.3) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
        ctx.fillRect(0, 0, w, h);
      }
    }

    // ---------------------------------------------------------
    // 6. POZIONE ALCHEMICA
    // ---------------------------------------------------------
    drawAlchemy(ctx, w, h) {
      const broken = this.status === 'broken';
      const running = this.status === 'running';
      const victory = this.status === 'victory';
      const p = this.progress;
      const deskY = h * 0.78;

      // Cozy wizard studio background
      const bg = ctx.createLinearGradient(0, 0, 0, deskY);
      bg.addColorStop(0, broken ? '#1e1026' : '#141129');
      bg.addColorStop(1, broken ? '#2e1633' : '#241a3f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, deskY);

      // Arched starry window
      const wx = w * 0.24, wy = h * 0.36;
      ctx.fillStyle = '#090b1f';
      ctx.beginPath();
      ctx.arc(wx, wy - 20, 56, Math.PI, 0);
      ctx.lineTo(wx + 56, wy + 70);
      ctx.lineTo(wx - 56, wy + 70);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3b2e5e';
      ctx.lineWidth = 6;
      ctx.stroke();
      // Moon
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.arc(wx - 16, wy - 14, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#090b1f';
      ctx.beginPath(); ctx.arc(wx - 10, wy - 18, 13, 0, Math.PI * 2); ctx.fill();

      // Desk
      ctx.fillStyle = '#3f2719';
      ctx.fillRect(0, deskY, w, h - deskY);
      ctx.fillStyle = '#5c3a24';
      ctx.fillRect(0, deskY, w, 7);

      // Potion color evolves with progress
      let liquid = '#a855f7';
      if (broken) liquid = '#7e22ce';
      else if (victory) liquid = '#fde047';
      else if (p < 0.33) liquid = lerpColor('#f59e0b', '#10b981', p / 0.33);
      else if (p < 0.66) liquid = lerpColor('#10b981', '#38bdf8', (p - 0.33) / 0.33);
      else liquid = lerpColor('#38bdf8', '#fde047', (p - 0.66) / 0.34);

      const fx = w * 0.54;
      const fy = deskY - 62;

      // Magical glow halo
      const halo = ctx.createRadialGradient(fx, fy, 12, fx, fy, 150 + (victory ? 40 : 0));
      halo.addColorStop(0, broken ? 'rgba(168, 85, 247, 0.35)' : liquid.replace('rgb(', 'rgba(').replace(')', ', 0.35)').replace('#fde047', 'rgba(253,224,71,0.45)').replace('#a855f7', 'rgba(168,85,247,0.35)'));
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Burner flame under flask
      if (!broken) {
        const fh = (running ? 24 : 14) + Math.sin(this.time * 12) * 5;
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.moveTo(fx - 14, deskY);
        ctx.quadraticCurveTo(fx, deskY - fh, fx + 14, deskY);
        ctx.closePath();
        ctx.fill();
      }
      // Tripod stand
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(fx - 40, deskY); ctx.lineTo(fx - 26, deskY - 22); ctx.lineTo(fx + 26, deskY - 22); ctx.lineTo(fx + 40, deskY); ctx.stroke();

      // Overflowing purple foam when broken
      if (broken) {
        ctx.fillStyle = 'rgba(168, 85, 247, 0.72)';
        ctx.beginPath(); ctx.ellipse(fx, deskY + 8, 130, 18, 0, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 6; i++) {
          const sx = fx + Math.sin(this.time * 2 + i * 1.4) * 34;
          const sy = fy - 42 - ((this.time * 32 + i * 24) % 95);
          ctx.fillStyle = 'rgba(192, 132, 252, 0.45)';
          ctx.beginPath(); ctx.arc(sx, sy, 16 + i * 3, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Glass Alembic Flask
      ctx.save();
      ctx.translate(fx, fy);
      if (broken) ctx.rotate(0.28);

      // Liquid clipped inside bulb
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 6, 48, 0, Math.PI * 2);
      ctx.clip();
      const fillTop = broken ? 14 : lerp(22, -24, Math.max(0.2, p));
      ctx.fillStyle = liquid;
      ctx.beginPath();
      ctx.moveTo(-60, 60);
      for (let x = -56; x <= 56; x += 8) {
        const y = fillTop + Math.sin(x * 0.1 + this.time * (running ? 5 : 2)) * (running ? 5 : 2);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(60, 60);
      ctx.closePath();
      ctx.fill();

      // Bubbles inside potion
      if (!broken) {
        for (let i = 0; i < 7; i++) {
          const bx = -26 + (i * 9) % 52;
          const by = 44 - ((this.time * (running ? 52 : 22) + i * 17) % 52);
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // Flask outline
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 6, 48, -Math.PI * 0.36, Math.PI * 1.36);
      ctx.stroke();
      ctx.strokeRect(-14, -68, 28, 30);
      // Rim
      roundRect(ctx, -19, -72, 38, 7, 3);
      ctx.fillStyle = 'rgba(226,232,240,0.45)'; ctx.fill();
      ctx.stroke();

      // Glass shine
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 6, 37, Math.PI * 0.9, Math.PI * 1.25); ctx.stroke();

      ctx.restore();

      // Rising sparkles from flask neck
      if (!broken) {
        for (let i = 0; i < (victory ? 16 : 9); i++) {
          const t = ((this.time * (running ? 0.9 : 0.45) + i * 0.14) % 1);
          const sx = fx + Math.sin(t * 7 + i) * 26;
          const sy = fy - 76 - t * 92;
          ctx.fillStyle = `rgba(254, 240, 138, ${1 - t})`;
          ctx.beginPath(); ctx.arc(sx, sy, 3.2 * (1 - t * 0.4), 0, Math.PI * 2); ctx.fill();
        }
      }

      // Open spellbook & candle on right
      const bx = w * 0.79;
      ctx.fillStyle = '#7c2d12';
      roundRect(ctx, bx - 36, deskY - 12, 72, 12, 3); ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(bx - 30, deskY - 16, 28, 8);
      ctx.fillRect(bx + 2, deskY - 16, 28, 8);
      // Candle
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(bx + 22, deskY - 46, 12, 30);
      if (!broken) {
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.ellipse(bx + 28, deskY - 54 + Math.sin(this.time * 10) * 1.5, 4.5, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  window.ChronoScenes = {
    META: SCENE_META,
    BY_ID: META_BY_ID,
    Renderer: SceneRenderer
  };
})();
