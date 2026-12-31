async page => {
  await page.setViewportSize({ width: 1120, height: 900 });

  const revealAll = async () => {
    await page.addStyleTag({
      content: `
        .reveal-item {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      `,
    });
    await page.evaluate(() => {
      document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'));
    });
  };

  const smoothScroll = async (fromY, toY, totalMs) => {
    await page.evaluate(({ from, to, dur }) => new Promise((resolve) => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const start = from === 'current' ? window.scrollY : Math.min(maxY, from);
      const goal = to === 'end' ? maxY : Math.min(maxY, to);
      const t0 = Date.now();
      const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const timer = setInterval(() => {
        const p = Math.min(1, (Date.now() - t0) / dur);
        window.scrollTo({ top: start + (goal - start) * ease(p), behavior: 'instant' });
        if (p >= 1) {
          clearInterval(timer);
          resolve(true);
        }
      }, 16);
    }), { from: fromY, to: toY, dur: totalMs });
  };

  // 1. Our Home (9.3s, 1120x900)
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(500);
  await page.screencast.start({ path: '.playwright-cli/vid_ours_home.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(800);
  await smoothScroll(0, 'end', 7300);
  await page.waitForTimeout(1200);
  await page.screencast.stop();

  // 2. Our Formations (8.0s, 1120x900)
  await page.goto('http://localhost:3000/formations', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(500);
  await page.screencast.start({ path: '.playwright-cli/vid_ours_formations.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(700);
  await smoothScroll(0, 780, 1800);
  const masterBtn = page.getByRole('button', { name: /Master/i }).first();
  if (await masterBtn.count()) {
    await masterBtn.click();
  }
  await page.waitForTimeout(800);
  await smoothScroll('current', 1700, 3200);
  await page.waitForTimeout(1300);
  await page.screencast.stop();

  // 3. Our Campus + Interactive Map + Serpentine Scrollytelling 1999-2026 (9.2s, 1120x900)
  await page.goto('http://localhost:3000/campus', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(500);
  await page.screencast.start({ path: '.playwright-cli/vid_ours_campus.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(450);
  await smoothScroll(0, 960, 1400);
  await page.waitForTimeout(450);
  const timelineBounds = await page.evaluate(() => {
    const g = document.querySelector('[data-testid="heritage-timeline-grid"]');
    if (!g) return { startY: 4100, endY: 7000 };
    const r = g.getBoundingClientRect();
    const top = r.top + window.scrollY;
    return { startY: Math.max(0, top - 190), endY: top + r.height - 760 };
  });
  await smoothScroll('current', timelineBounds.startY, 900);
  await page.waitForTimeout(300);
  await smoothScroll(timelineBounds.startY, timelineBounds.endY, 4900);
  await page.waitForTimeout(800);
  await page.screencast.stop();

  // 4. Spotlight 16:9 (9.5s, 1440x810): Admissions Tuition Tables + Quick Form + Footer Author Note
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(500);
  await page.screencast.start({ path: '.playwright-cli/vid_ours_spotlight.webm', size: { width: 1440, height: 810 }, fps: 30 });
  await page.waitForTimeout(550);
  await smoothScroll(0, 2150, 2400);
  await page.waitForTimeout(550);
  await smoothScroll(2150, 'end', 3500);
  const authorLink = page.locator('footer a[href*="horaciochinkoun.site"]').first();
  if (await authorLink.count()) {
    await authorLink.hover();
  }
  await page.waitForTimeout(2500);
  await page.screencast.stop();

  return 'ours-clips-recorded';
}
