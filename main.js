/* ─────────────────────────────────────────
   PUNEET WARATHE PORTFOLIO — JS
───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // ─── CUSTOM CURSOR ───
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .project-card, .about-card').forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
  });

  // ─── NAVBAR SCROLL ───
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ─── AVATAR INTERACTION ───
  const avatarContainer = document.getElementById('avatarContainer');
  const avatarSvg       = document.getElementById('avatarSvg');
  const eyeLeft         = document.getElementById('eyeLeft');
  const eyeRight        = document.getElementById('eyeRight');
  const mouth           = document.getElementById('avatarMouth');
  const waveArm         = document.getElementById('waveArm');

  let isHovering = false;
  let blinkInterval;

  // Blink animation
  function blink() {
    const leftPupil  = eyeLeft.querySelector('ellipse:last-of-type');
    const rightPupil = eyeRight.querySelector('ellipse:last-of-type');
    [leftPupil, rightPupil].forEach(p => {
      if (p) {
        p.setAttribute('ry', '1');
        setTimeout(() => p.setAttribute('ry', '5'), 120);
      }
    });
  }

  function startBlinking() {
    blinkInterval = setInterval(() => {
      blink();
      // Double blink occasionally
      if (Math.random() > 0.7) setTimeout(blink, 300);
    }, 3000 + Math.random() * 2000);
  }
  startBlinking();

  // Eye follow cursor
  avatarContainer.addEventListener('mousemove', e => {
    const rect = avatarSvg.getBoundingClientRect();
    const svgW = rect.width, svgH = rect.height;
    const relX = (e.clientX - rect.left) / svgW;
    const relY = (e.clientY - rect.top)  / svgH;

    // Map to SVG coordinates (viewBox 420x520)
    const svgX = relX * 420;
    const svgY = relY * 520;

    // Move pupils towards cursor (limited range)
    const leftEyeCx  = 185, leftEyeCy  = 188;
    const rightEyeCx = 235, rightEyeCy = 188;

    const maxPupilOffset = 3.5;

    function pupilOffset(cx, cy) {
      const dx = svgX - cx, dy = svgY - cy;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const norm = dist > 0 ? 1/dist : 0;
      return {
        x: Math.min(Math.abs(dx * norm), maxPupilOffset) * Math.sign(dx),
        y: Math.min(Math.abs(dy * norm), maxPupilOffset) * Math.sign(dy)
      };
    }

    const lOff = pupilOffset(leftEyeCx,  leftEyeCy);
    const rOff = pupilOffset(rightEyeCx, rightEyeCy);

    // Update left eye pupils (3rd & 4th ellipse children = iris & pupil)
    const lEllipses = eyeLeft.querySelectorAll('ellipse');
    if (lEllipses[1]) {
      lEllipses[1].setAttribute('cx', leftEyeCx  + lOff.x * 0.8);
      lEllipses[1].setAttribute('cy', leftEyeCy  + lOff.y * 0.8);
    }
    if (lEllipses[2]) {
      lEllipses[2].setAttribute('cx', leftEyeCx  + lOff.x);
      lEllipses[2].setAttribute('cy', leftEyeCy  + lOff.y);
    }

    const rEllipses = eyeRight.querySelectorAll('ellipse');
    if (rEllipses[1]) {
      rEllipses[1].setAttribute('cx', rightEyeCx + rOff.x * 0.8);
      rEllipses[1].setAttribute('cy', rightEyeCy + rOff.y * 0.8);
    }
    if (rEllipses[2]) {
      rEllipses[2].setAttribute('cx', rightEyeCx + rOff.x);
      rEllipses[2].setAttribute('cy', rightEyeCy + rOff.y);
    }

    // Subtle head tilt towards cursor
    const tiltX = (relX - 0.5) * 6;
    const tiltY = (relY - 0.5) * 4;
    avatarSvg.style.transform = `rotate(${tiltX * 0.3}deg) translateX(${tiltX * 0.5}px) translateY(${tiltY * 0.3}px)`;
  });

  // Smile on hover
  avatarContainer.addEventListener('mouseenter', () => {
    isHovering = true;
    mouth.setAttribute('d', 'M 190 235 Q 210 252 230 235');
    avatarSvg.style.filter = 'drop-shadow(0 20px 60px rgba(0,245,212,0.35))';
    // Wave arm
    waveArm && waveArm.classList.add('waving');
  });

  avatarContainer.addEventListener('mouseleave', () => {
    isHovering = false;
    mouth.setAttribute('d', 'M 193 236 Q 210 248 227 236');
    avatarSvg.style.transform = '';
    avatarSvg.style.filter = 'drop-shadow(0 20px 60px rgba(0,245,212,0.12))';
    waveArm && waveArm.classList.remove('waving');
    // Reset pupils
    const lEllipses = eyeLeft.querySelectorAll('ellipse');
    const rEllipses = eyeRight.querySelectorAll('ellipse');
    if (lEllipses[1]) { lEllipses[1].setAttribute('cx', 185); lEllipses[1].setAttribute('cy', 188); }
    if (lEllipses[2]) { lEllipses[2].setAttribute('cx', 185); lEllipses[2].setAttribute('cy', 188); }
    if (rEllipses[1]) { rEllipses[1].setAttribute('cx', 235); rEllipses[1].setAttribute('cy', 188); }
    if (rEllipses[2]) { rEllipses[2].setAttribute('cx', 235); rEllipses[2].setAttribute('cy', 188); }
  });

  // Click surprise
  avatarContainer.addEventListener('click', () => {
    blink(); blink();
    mouth.setAttribute('d', 'M 190 233 Q 210 256 230 233');
    avatarSvg.style.transform = 'scale(1.04)';
    setTimeout(() => {
      avatarSvg.style.transform = '';
      mouth.setAttribute('d', isHovering ? 'M 190 235 Q 210 252 230 235' : 'M 193 236 Q 210 248 227 236');
    }, 400);
    // Spawn a little particle
    spawnParticles(avatarContainer);
  });

  // ─── PARTICLE BURST ───
  function spawnParticles(container) {
    const emojis = ['✨','🤖','💡','🧠','⚡'];
    for (let i = 0; i < 6; i++) {
      const p = document.createElement('div');
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.cssText = `
        position:absolute; font-size:1.2rem; pointer-events:none;
        left:50%; top:50%; z-index:100;
        animation: particleFly 0.8s ease forwards;
        --tx: ${(Math.random()-0.5)*200}px;
        --ty: ${(Math.random()-0.5)*200}px;
      `;
      container.appendChild(p);
      setTimeout(() => p.remove(), 900);
    }
  }

  // Particle keyframe injection
  if (!document.getElementById('particleStyle')) {
    const style = document.createElement('style');
    style.id = 'particleStyle';
    style.textContent = `
      @keyframes particleFly {
        from { transform: translate(-50%,-50%) scale(0); opacity: 1; }
        to   { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1); opacity: 0; }
      }
      #waveArm.waving {
        animation: wave 0.5s ease-in-out infinite alternate;
        transform-origin: 310px 370px;
      }
      @keyframes wave {
        from { transform: rotate(-10deg); }
        to   { transform: rotate(15deg); }
      }
    `;
    document.head.appendChild(style);
  }

  // ─── SCROLL ANIMATIONS ───
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate proficiency bars
        entry.target.querySelectorAll('.prof-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
    });
  }, { threshold: 0.15 });

  // Observe timeline items
  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
    observer.observe(el);
  });

  // Observe sections for bar animation
  document.querySelectorAll('.proficiency-bars').forEach(el => observer.observe(el));

  // Animate about cards
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.about-card, .project-card, .skill-cluster').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
    cardObserver.observe(el);
  });

  // ─── ACTIVE NAV LINKS ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--accent)' : '';
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => navObserver.observe(s));

  // ─── SMOOTH COUNT-UP FOR STATS ───
  function countUp(el, target, duration) {
    let start = 0;
    const step = () => {
      start += Math.ceil(target / (duration / 16));
      if (start >= target) { el.textContent = target + '+'; return; }
      el.textContent = start + '+';
      requestAnimationFrame(step);
    };
    step();
  }

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(num => {
          const val = parseInt(num.textContent);
          if (!isNaN(val)) countUp(num, val, 1200);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.hero-stats').forEach(el => statsObserver.observe(el));

  // ─── TYPING EFFECT for hero role ─── 
  const roleEl = document.querySelector('.hero-role');
  if (roleEl) {
    const roles = ['AI / ML Engineer', 'LLM Architect', 'Agentic AI Builder', 'MSc AI for Business'];
    let ri = 0, ci = 0, deleting = false;
    
    function typeRole() {
      const current = roles[ri];
      if (!deleting) {
        roleEl.innerHTML = current.slice(0, ci) + '<span style="border-right:2px solid var(--accent);margin-left:2px">&nbsp;</span>';
        ci++;
        if (ci > current.length) {
          deleting = true;
          setTimeout(typeRole, 1800);
          return;
        }
      } else {
        roleEl.innerHTML = current.slice(0, ci) + '<span style="border-right:2px solid var(--accent);margin-left:2px">&nbsp;</span>';
        ci--;
        if (ci < 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
          ci = 0;
          setTimeout(typeRole, 300);
          return;
        }
      }
      setTimeout(typeRole, deleting ? 60 : 90);
    }

    // Start after initial animation
    setTimeout(typeRole, 1200);
  }

});
