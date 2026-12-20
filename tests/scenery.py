"""Exercise resolution selection, out-of-order loading and animation on a local server."""
import shutil
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.set_default_timeout(15000)
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000/')
    page.wait_for_selector('#land[data-act="1"]')
    assert page.locator('#land img').first.get_attribute('src') == 'art/1@2x.webp'
    assert page.locator('#list').bounding_box()['width'] <= 1160
    page.click('[data-mode]')
    page.wait_for_selector('#cloth')
    assert page.evaluate("document.querySelector('#cloth').getContext('webgl') !== null")
    # Hold Act III until Act VI has rendered. The stale result must not appear.
    held = []
    page.route('**/3@2x.webp', lambda route: held.append(route))
    with page.expect_request('**/3@2x.webp'):
        page.click('button[data-act="2"]')
    page.click('button[data-act="5"]')
    page.wait_for_selector('#land[data-act="6"]')
    assert held
    with page.expect_response('**/3@2x.webp'):
        held.pop().continue_()
    page.wait_for_timeout(700)
    assert page.locator('#land img').count() == 1
    assert page.locator('#land img').get_attribute('src') == 'art/6@2x.webp'
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_selector('#cloth', state='hidden')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.wait_for_selector('#land img[src="art/6.webp"]')
    assert not errors, errors
    browser.close()
    print('Scenery checks passed')
