// Run axe-core against every built page (desktop + mobile viewports). Exits 1 on any violation.
// Usage: npm run build && (npm run serve &) && npm run test:a11y
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = (process.env.A11Y_URL ?? 'http://localhost:4321/d3x-website/').replace(/\/?$/, '/');
const pages = ['', 'services/it/', 'services/ml/', 'services/ai-engineering/', 'services/product-building/',
  'services/marketing/', 'services/user-acquisition/', 'services/end-to-end-deployment/',
  'work/', 'work/advanced-emr/', 'founder/', 'book-a-call/', '404.html'];
const viewports = [{ width: 1440, height: 900 }, { width: 390, height: 844 }];

const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
let total = 0;
for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
  for (const p of pages) {
    const page = await ctx.newPage();
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    total += r.violations.length;
    const line = `${vp.width}px /${p} — ${r.violations.length} violations, ${r.passes.length} passes, ${r.incomplete.length} incomplete`;
    console.log(line);
    for (const v of r.violations) {
      console.log(`  ✗ ${v.id} (${v.impact}): ${v.help}`);
      for (const n of v.nodes.slice(0, 5)) console.log(`      ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1]?.trim() ?? ''}`);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`\nTotal violations: ${total}`);
process.exit(total ? 1 : 0);
