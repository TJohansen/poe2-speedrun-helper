"""With a local server running, call python tests/smoke.py [base URL]."""
import sys
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(reduced_motion="reduce")
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
    page.set_default_timeout(4000)
    page.goto(sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000/')
    click = page.click

    def all_rewards():
        click('#summary')
        click('[data-reward-tab=all]')

    click('[data-all=riverbank]')
    click('#hide')
    assert not page.locator('[data-all=riverbank]').count()
    click('[data-filter=Explore]')
    click('[data-expand=clearfell]')
    page.check('[data-zone=clearfell][data-task="0"]')
    click('[data-go=clearfell]')
    assert page.is_checked('[data-task="0"]')
    click('[data-finish]')
    assert page.inner_text('h1') == 'Mud Burrow'
    click('[data-next]')
    assert page.inner_text('h1') == 'The Grelwood'
    click('#overviewMode')
    assert page.get_attribute('[data-all=clearfell]', 'aria-checked')=='true'
    assert page.get_attribute('[data-all=mud-burrow]', 'aria-checked')=='false'
    click('[data-expand=hunting-grounds]')
    click('[data-go=hunting-grounds]')
    click('.tl-side:has-text("Freythorn")')
    assert 'Hunting Grounds' in page.inner_text('.return')
    click('[data-finish]')
    assert page.inner_text('h1') == 'Ogham Farmlands'
    page.reload()
    assert page.inner_text('h1') == 'Ogham Farmlands'
    all_rewards()
    assert '30 / 100' in page.inner_text('.totals')
    page.mouse.click(4,4)
    assert not page.locator('dialog').is_visible()
    assert page.inner_text('h1') == 'Ogham Farmlands'
    all_rewards()
    page.check("[data-boon=boon-uhtred]")
    page.reload()
    all_rewards()
    assert page.is_checked("[data-boon=boon-uhtred]")
    assert "30 / 100" in page.inner_text(".totals")
    click('dialog .reward-link[data-go=halls-dead]')
    page.select_option('[data-pick="1"]', index=2)
    page.reload()
    assert page.input_value('[data-pick="1"]') == '+5% Cold Resistance'
    page.check('[data-task="1"]')
    click('#summary')
    assert '+5% Cold Resistance' in page.inner_text('.bonus-choices [data-go=halls-dead]')
    assert page.get_attribute('[data-stat=cold] [data-collected]', 'data-collected') == '15'
    page.keyboard.press('Escape')
    click('#profile')
    assert not page.locator('dialog').is_visible()
    click('[data-action=edit]')
    page.mouse.click(4,4)
    assert not page.locator('dialog').is_visible()
    click('#profile')
    click('[data-action=new]')
    page.fill('.profile-form input', 'Second')
    click('.profile-form button')
    assert page.inner_text('h1') == 'Ogham'
    click('#profile')
    click('.profile-list button:first-child')
    assert page.inner_text('h1') == 'Halls of the Dead'
    click('#overviewMode')
    for width in [1440, 820, 390, 320]:
        page.set_viewport_size({'width':width,'height':844})
        for act in range(6):
            click(f'button[data-act="{act}"]')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width, act)
            click('[data-mode]')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width, act)
            assert page.locator('.tl-stop[aria-current]').count()==1
            click('#overviewMode')
    for act in range(6):
        click(f'button[data-act="{act}"]')
        page.evaluate('''() => {
          const ids = [...document.querySelectorAll('[data-all][aria-checked=false]')].map(b=>b.dataset.all)
          for(const id of ids) document.querySelector('[data-all="'+id+'"]').click()
        }''')
    all_rewards()
    assert '24 / 24' in page.inner_text('.totals') and '100 / 100' in page.inner_text('.totals')
    assert not errors, errors
    browser.close()
    print('Browser smoke checks passed')
