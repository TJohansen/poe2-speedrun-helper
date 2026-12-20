"""Compare the rendered silhouette in Focus mode with and without hardware support."""
from io import BytesIO
import shutil
import sys
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000/'
with sync_playwright() as pw:
    for backend in ['webgl','2d']:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'),
                                     args=['--disable-webgl'] if backend == '2d' else [])
        page = browser.new_page(viewport={'width':1672,'height':941})
        page.set_default_timeout(15000)
        page.goto(url)
        page.click('[data-mode]')
        page.wait_for_selector('#cloth')
        assert page.evaluate(f"!!document.querySelector('#cloth').getContext('{backend}')")
        # Isolate the figure from unrelated weather, lighting, and terrain changes.
        page.add_style_tag(content="""
          #land img, #weather, #scene:after { visibility:hidden }
          #exile { background:white; filter:none!important; transition:none!important }
        """)
        bounds = page.locator('#cloth').bounding_box()
        def frame():
            return Image.open(BytesIO(page.screenshot(clip=bounds))).convert('L')
        first = frame()
        page.wait_for_timeout(800)
        second = frame()
        diff = ImageChops.difference(first, second)
        assert diff.crop((0,0,166,420)).getbbox() is None, 'Head or body moved'
        changed = sum(diff.crop((220,95,362,355)).histogram()[65:])
        assert changed > 300, 'Cloak stayed still'
        print(backend, changed, 'high-contrast hem pixels changed')
        # Across acts, the exact same canvas must remain over the new art.
        page.evaluate("window.originalFigure = document.querySelector('#cloth')")
        for i in range(1,6):
            page.click(f'button[data-act="{i}"]')
            page.wait_for_selector(f'#land[data-act="{i+1}"]')
            assert page.evaluate("window.originalFigure === document.querySelector('#cloth')")
            assert page.locator('#cloth').bounding_box() == bounds
        page.emulate_media(reduced_motion='reduce')
        page.wait_for_selector('#cloth', state='hidden')
        page.click('#profile')
        page.click('[data-action=wind]')
        page.wait_for_selector('#cloth')
        page.reload()
        page.wait_for_selector('#cloth')
        browser.close()
