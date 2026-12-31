async page => {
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

  // 1. Campus + Interactive Benin Map + Serpentine Scrollytelling 1999-2026 (target ~9.2s)
  await page.setViewportSize({ width: 1120, height: 900 });
  await page.goto('http://localhost:3000/campus', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(400);
  const top = await page.evaluate(() => {
    const r = document.querySelector('[data-testid="heritage-timeline-grid"]')?.getBoundingClientRect();
    return r ? r.top + window.scrollY : 4334;
  });

  await page.screencast.start({ path: '.playwright-cli/vid_ours_campus.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(450);
  await page.evaluate(() => window.scrollTo({ top: 960, behavior: 'smooth' }));
  await page.waitForTimeout(1450);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.max(0, top - 160));
  await page.waitForTimeout(850);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), top + 1050);
  await page.waitForTimeout(1500);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), top + 2250);
  await page.waitForTimeout(2100);
  await page.screencast.stop();

  // 2. Spotlight 16:9 (Admissions Tuition Tables + Quick Form + Footer Author Note, target ~9.5s)
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle', timeout: 25000 });
  await revealAll();
  await page.waitForTimeout(400);

  await page.screencast.start({ path: '.playwright-cli/vid_ours_spotlight.webm', size: { width: 1440, height: 810 }, fps: 30 });
  await page.waitForTimeout(550);
  await page.evaluate(() => window.scrollTo({ top: 2150, behavior: 'smooth' }));
  await page.waitForTimeout(1600);
  await page.evaluate(() => window.scrollTo({ top: 3450, behavior: 'smooth' }));
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: 'smooth' }));
  await page.waitForTimeout(1400);
  const authorLink = page.locator('footer a[href*="horaciochinkoun.site"]').first();
  if (await authorLink.count()) {
    await authorLink.hover();
  }
  await page.waitForTimeout(2200);
  await page.screencast.stop();

  return 'campus-and-spotlight-ok';
}
