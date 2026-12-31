async page => {
  await page.setViewportSize({ width: 1120, height: 900 });

  const smoothScroll = async (targetY, totalMs) => {
    await page.evaluate(({ y, dur }) => new Promise((resolve) => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const goal = y === 'end' ? maxY : Math.min(maxY, y);
      const startY = window.scrollY;
      const t0 = performance.now();
      const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: startY + (goal - startY) * ease(p), behavior: 'instant' });
        if (p < 1) requestAnimationFrame(step);
        else resolve(true);
      };
      requestAnimationFrame(step);
    }), { y: targetY, dur: totalMs });
  };

  // 1. Official Home (9.0s)
  await page.goto('https://www.hecm-afrique.net/', { waitUntil: 'load', timeout: 25000 });
  await page.waitForTimeout(700);
  await page.screencast.start({ path: '.playwright-cli/vid_official_home.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(900);
  await smoothScroll('end', 6800);
  await page.waitForTimeout(1300);
  await page.screencast.stop();

  // 2. Official Formations (8.0s)
  await page.goto('https://www.hecm-afrique.net/formations.php', { waitUntil: 'load', timeout: 25000 });
  await page.waitForTimeout(600);
  await page.screencast.start({ path: '.playwright-cli/vid_official_formations.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(900);
  await smoothScroll('end', 5700);
  await page.waitForTimeout(1400);
  await page.screencast.stop();

  // 3. Official Campus (9.0s)
  await page.goto('https://www.hecm-afrique.net/campus.php', { waitUntil: 'load', timeout: 25000 });
  await page.waitForTimeout(700);
  await page.screencast.start({ path: '.playwright-cli/vid_official_campus.webm', size: { width: 1120, height: 900 }, fps: 30 });
  await page.waitForTimeout(900);
  await smoothScroll(2600, 6800);
  await page.waitForTimeout(1300);
  await page.screencast.stop();

  return 'official-clips-done';
}
