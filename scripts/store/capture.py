import asyncio, subprocess, time, json, sys
from playwright.async_api import async_playwright
srv = subprocess.Popen(['npx','--yes','serve','-s','/tmp/derli-web','-l','8766'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(6)
BASE='http://localhost:8766'
SEED = r"""
() => {
  const raw = JSON.parse(localStorage.getItem('derli-state-v1'));
  const s = raw.state; const now = Date.now(); const D = 86400000;
  const ago = { 'seed-unloadDishwasher': 0.2, 'seed-wipeCounter': 1, 'seed-organizeFridge': 3, 'seed-cleanStove': 5,
    'seed-fluffCushions': 0.1, 'seed-vacuumLiving': 4, 'seed-dustShelves': 6,
    'seed-wipeSink': 5, 'seed-sweepBathroom': 6, 'seed-cleanToilet': 12, 'seed-changeTowels': 11,
    'seed-makeBed': 1, 'seed-foldLaundry': 3, 'seed-changeSheets': 5, 'seed-booksByColor': 2 };
  s.tasks = s.tasks.map(t => ago[t.id] !== undefined ? { ...t, lastDoneAt: now - ago[t.id] * D } : t);
  s.completions = [];
  const mins = [25, 40, 15, 55, 30, 70, 15];
  for (let i = 0; i < 7; i++) s.completions.push({ taskId: 'seed-wipeCounter', at: now - (6 - i) * D, minutes: mins[i], points: mins[i] * 2, source: 'task' });
  s.points = 240; s.premium = true;
  localStorage.setItem('derli-state-v1', JSON.stringify(raw));
}
"""
async def shoot(lang):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width':440,'height':956}, device_scale_factor=3, locale=('tr-TR' if lang=='tr' else 'en-US'))
        pg = await ctx.new_page()
        await pg.goto(BASE+'/onboarding'); await pg.wait_for_timeout(2500)
        await pg.get_by_role('button', name=('Devam et' if lang=='tr' else 'Continue')).click(); await pg.wait_for_timeout(1500)
        await pg.evaluate(SEED)
        out=f'/home/claude/store/raw/{lang}'
        import os; os.makedirs(out, exist_ok=True)
        await pg.goto(BASE+'/'); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/1-home.png')
        await pg.goto(BASE+'/scene/morning-bedroom'); await pg.wait_for_timeout(2500)
        btns = pg.locator('[role=button]')
        for name in (['Perdeleri aç','Yatağı topla','Kupayı komodine koy'] if lang=='tr' else ['Open the curtains','Make the bed','Mug on the nightstand']):
            await pg.get_by_role('button', name=name, exact=True).first.click(); await pg.wait_for_timeout(700)
        await pg.wait_for_timeout(800); await pg.screenshot(path=f'{out}/2-scene.png')
        await pg.goto(BASE+'/quick'); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/3-quick.png')
        await pg.goto(BASE+'/modes'); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/4-modes.png')
        await pg.goto(BASE+'/room/bathroom'); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/5-room.png')
        await pg.goto(BASE+'/report'); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/6-report.png')
        await b.close()
async def main():
    for lang in ['tr','en']: await shoot(lang)
asyncio.run(main()); srv.terminate()
