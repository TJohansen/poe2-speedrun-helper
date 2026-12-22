"""Release regressions. Run against the same project subpath served by Pages."""
import json
import shutil
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000/'
KEY = 'poe2-speedrun-helper.profiles.v1'


def saved(page):
    return json.loads(page.evaluate('key => localStorage.getItem(key)', KEY))


def wait_for_check(page, zone):
    page.wait_for_function(
        "([key,id]) => JSON.parse(localStorage.getItem(key))?.all[0].checks[id]?.[0]",
        arg=[KEY, zone])


def all_rewards(page):
    page.click('#summary')
    page.click('[data-reward-tab=all]')


def tabs(browser):
    context = browser.new_context(reduced_motion='reduce')
    first, second = context.new_page(), context.new_page()
    first.goto(URL)
    second.goto(URL)
    first.click('[data-all=riverbank]')
    second.wait_for_selector('[data-all=riverbank][aria-checked=true]')
    second.click('[data-mode]')
    first.wait_for_selector('[data-finish=clearfell-encampment]')
    assert saved(second)['all'][0]['checks']['riverbank'] == [True, True]

    # Keep the second tab in the Rewards dialog so its snapshot stays stale.
    all_rewards(second)
    first.click('[data-task="0"] + .square')
    wait_for_check(first, 'clearfell-encampment')
    second.click('[data-boon=boon-medved] + .square')
    second.wait_for_selector('#expedition-status:has-text("Another tab")')
    assert saved(first)['all'][0]['checks']['clearfell-encampment'][0]
    second.reload()
    assert second.is_checked('[data-task="0"]')
    context.close()


def immediate_reload(page):
    page.goto(URL)
    all_rewards(page)
    # Keep the async write queued until the document is destroyed.
    page.evaluate("""key => new Promise(ready => {
      navigator.locks.request(key, () => {
        ready()
        return new Promise(() => {})
      })
    })""", KEY)
    page.check('[data-boon=boon-uhtred]')
    assert page.evaluate('key => localStorage.getItem(key)', KEY) is None
    page.reload()
    all_rewards(page)
    assert page.is_checked('[data-boon=boon-uhtred]')
    page.close()


def recovery(page):
    page.goto(URL)
    page.click('[data-all=riverbank]')
    wait_for_check(page, 'riverbank')
    state = saved(page)
    old = dict(state['all'][0], name='Older run',
               checks={'gone': [True], 'clearfell': [True, False, True]},
               picks={'halls-dead': ['obsolete', '+5% Cold Resistance']})
    state['all'] += [None, old]
    page.evaluate('([key,value])=>localStorage.setItem(key,value)', [KEY, json.dumps(state)])
    page.reload()
    assert page.get_attribute('[data-all=riverbank]', 'aria-checked') == 'true'
    page.click('#profile')
    page.click('.profile-list button:has-text("Older run")')
    page.wait_for_selector('#profile span:has-text("Older run")', state="attached")
    page.wait_for_function("key => JSON.parse(localStorage.getItem(key)).active === 1", arg=KEY)
    fixed = saved(page)
    assert len(fixed['all']) == 2
    assert fixed['all'][1]['checks'] == {'clearfell': [True, False]}
    assert fixed['all'][1]['picks'] == {'halls-dead': ['', '+5% Cold Resistance']}
    page.click('#profile')
    with page.expect_download() as download:
        page.click('button:has-text("Download recovery data")')
    assert json.loads(download.value.path().read_text()) == [None, old]
    page.click('#profile')
    page.once('dialog', lambda dialog: dialog.accept())
    page.click('button:has-text("Discard recovery copy")')
    assert page.evaluate('key => localStorage.getItem(key)', KEY + '.recovery') is None

    # Repair is only for browser data. File imports remain strict.
    page.click('#profile')
    page.set_input_files('.profile-menu input[type=file]', {
        'name': 'invalid.json', 'mimeType': 'application/json',
        'buffer': json.dumps({'version': 1, 'profile': old}).encode()
    })
    page.wait_for_selector('.profile-status:has-text("valid profile")')
    assert saved(page) == fixed
    page.close()


def legacy_progress(page):
    # A v1 profile browsed Act VI, finished the original one-task Drowned City
    # and never had the option to record beacons. Exercise both decode paths.
    old = dict(name='Earlier campaign', act=5, focus=True,
               position={'2': 'drowned-city', '5': 'corrupted-expanse'},
               checks={'jungle-ruins': [True, True, True], 'drowned-city': [True],
                       'boon-uhtred': [True]}, picks={'venom-crypts': ['25% increased Stun Threshold']})
    page.goto(URL)
    state = {'all': [old], 'active': 0}
    page.evaluate('([key,value])=>localStorage.setItem(key,value)', [KEY, json.dumps(state)])
    page.reload()
    assert page.inner_text('h1') == 'Corrupted Expanse'
    assert saved(page) == state
    assert page.locator('button[data-act="2"].has-progress').is_visible()
    page.click('[data-resume]')
    assert page.locator('[data-finish=molten-vault]').is_visible()
    page.keyboard.press('ArrowLeft')
    assert page.locator('[data-finish=drowned-city]').is_visible()
    assert page.locator('.focus-info [data-task]:checked').count() == 2
    page.click('#profile')
    page.set_input_files('.profile-menu input[type=file]', {
        'name': 'legacy.json', 'mimeType': 'application/json',
        'buffer': json.dumps({'version': 1, 'profile': old}).encode()
    })
    page.wait_for_function("key => JSON.parse(localStorage.getItem(key)).active === 1", arg=KEY)
    original, imported = saved(page)['all']
    assert imported['position'] == old['position']
    for profile in [original, imported]:
        assert profile['progress'] == 'molten-vault'
        assert profile['beacons'] == {}
        assert profile['checks'] == {**old['checks'], 'drowned-city': [True, True]}
        assert profile['picks'] == old['picks']
    assert page.evaluate('key => localStorage.getItem(key)', KEY + '.recovery') is None
    page.close()


def campaign_progress(page):
    page.goto(URL)
    page.click('button[data-act="2"]')
    page.click('[data-expand=jiquani-sanctum]')
    page.click('[data-zone=jiquani-sanctum][data-task="0"] + .square')
    page.click('button[data-act="5"]')
    page.reload()
    assert page.locator('button[data-act="2"].has-progress').is_visible()
    assert page.locator('button[data-act="5"][aria-current]').is_visible()
    assert page.locator('#summary[data-missing]').is_visible()

    # Expected bonuses follow actual progress despite browsing another act.
    def assert_bonus(stat, collected, expected):
        row = page.locator(f'dialog [data-stat="{stat}"]')
        assert row.locator('[data-collected]').get_attribute('data-collected') == str(collected)
        assert row.locator('[data-expected]').get_attribute('data-expected') == str(expected)

    page.click('#summary')
    assert page.get_attribute('[data-reward-tab=bonuses]', 'aria-selected') == 'true'
    assert_bonus('passives', 0, 10)
    assert_bonus('spirit', 0, 30)
    assert_bonus('fire', 0, 10)
    page.click('dialog .bonus-missing [data-go=jungle-ruins]')
    # The book grants the points even if the later waypoint task is open.
    page.click('.focus-info [data-task="1"] + .square')
    page.click('#summary')
    assert_bonus('passives', 2, 10)
    page.click('.bonus-help summary')
    assert page.locator('.bonus-help svg[role=img]').is_visible()
    page.keyboard.press('Escape')
    page.click('[data-finish=jungle-ruins]')
    assert 'Sanctum' in page.inner_text('.tl-stop.is-progress')
    page.click('[data-resume]')
    assert page.is_checked('[data-zone=jiquani-sanctum][data-task="0"]')
    assert not page.locator('[data-resume]:visible').count()
    page.click('#summary')
    assert_bonus('passives', 2, 10)
    assert not page.locator('dialog .bonus-missing [data-go=jungle-ruins]').count()
    page.keyboard.press('Escape')

    # An explicit correction can rewind the marker without changing any checks.
    page.keyboard.press('ArrowLeft')
    page.click('[data-set-progress=machinarium]')
    page.click('#overviewMode')
    page.click('button[data-act="0"]')
    page.click('[data-resume]')
    assert page.locator('[data-finish=machinarium]').is_visible()
    page.reload()
    assert saved(page)['all'][0]['progress'] == 'machinarium'
    assert saved(page)['all'][0]['checks']['jiquani-sanctum'][0]
    page.close()


def beacons(page):
    page.goto(URL)
    page.click('button[data-act="2"]')
    page.click('[data-all=jungle-ruins]')
    page.click('[data-expand=jungle-ruins]')
    assert not page.is_checked('[data-beacon=jungle-ruins]')
    page.click('[data-beacon=jungle-ruins] + .square')
    assert page.get_attribute('[data-all=jungle-ruins]', 'aria-checked') == 'true'
    page.click('[data-expand=drowned-city]')
    page.click('[data-zone=drowned-city][data-task="0"] + .square')
    page.reload()
    # New saves with just the waypoint must not get the legacy completion.
    assert page.get_attribute('[data-all=drowned-city]', 'aria-checked') == 'false'
    page.click('[data-expand=drowned-city]')
    assert not page.is_checked('[data-zone=drowned-city][data-task="1"]')
    page.click('.collection-count.beacons')
    assert page.get_attribute('[data-reward-tab=all]', 'aria-selected') == 'true'
    assert page.locator('dialog .collection-summary.beacons [data-go]').count() == 6
    assert page.eval_on_selector('dialog', 'd => d.scrollWidth <= d.clientWidth')
    page.click('dialog .collection-summary.beacons [data-go=infested-barrens]')
    page.click('.focus-info [data-beacon=infested-barrens] + .square')
    page.reload()
    assert page.is_checked('.focus-info [data-beacon=infested-barrens]')
    assert not page.locator('.focus-info [data-task]:checked').count()
    page.click('#summary')
    assert page.eval_on_selector('dialog', 'd => d.scrollWidth <= d.clientWidth')
    page.keyboard.press('Escape')
    profile = saved(page)['all'][0]
    assert profile['beacons'] == {'jungle-ruins': True, 'infested-barrens': True}
    assert profile['progress'] == 'drowned-city'
    assert not page.locator('.focus-info .collection-guidance:visible').count()
    page.click('#overviewMode')
    for zone in ['venom-crypts', 'chimeral-wetlands', 'jiquani-sanctum', 'matlan-waterways']:
        page.click(f'[data-expand="{zone}"]')
        page.click(f'[data-beacon="{zone}"] + .square')
    all_rewards(page)
    page.click('dialog .collection-summary.beacons summary')
    assert 'Vaal Ruins' in page.inner_text('dialog .collection-summary.beacons p')
    page.keyboard.press('Escape')
    page.click('#profile')
    with page.expect_download() as download:
        page.click('[data-action=export]')
    page.click('#profile')
    page.set_input_files('.profile-menu input[type=file]', download.value.path())
    page.wait_for_function("key => JSON.parse(localStorage.getItem(key)).active === 1", arg=KEY)
    source, copy = saved(page)['all']
    assert sum(copy['beacons'].values()) == 6
    assert copy['beacons'] == source['beacons']
    assert copy['progress'] == source['progress'] == 'drowned-city'
    page.close()


def side_objectives(page):
    page.goto(URL)
    original = dict(name='Map test', act=3, position={'3':'whakapanu'}, focus=False,
                    checks={'whakapanu': [True, True, False], 'shrike-island': [None, True, True],
                            'isle-of-kin': [False, False], 'kedge-bay': [True, True]},
                    picks={'abandoned-prison': ['30% increased Life Recovery from Flasks']},
                    progress='whakapanu', beacons={'jungle-ruins': True})
    page.evaluate('([k,p]) => localStorage.setItem(k, JSON.stringify({active:0, all:[p]}))', [KEY, original])
    page.reload()
    assert '2 / 4' in page.inner_text('.collection-count.maps')
    assert saved(page)['all'][0] == original
    page.click('[data-expand=whakapanu]')
    assert page.is_checked('[data-map=whakapanu]')
    assert page.is_checked('[data-zone=whakapanu][data-task="0"]')
    assert not page.is_checked('[data-zone=whakapanu][data-task="1"]')
    page.click('[data-all=isle-of-kin]')
    page.click('[data-expand=isle-of-kin]')
    assert not page.is_checked('[data-map=isle-of-kin]')
    page.click('[data-map=isle-of-kin] + .square')
    page.click('.collection-count.maps')
    assert page.locator('dialog .maps[open] [data-go]').count() == 4
    page.click('dialog .maps [data-go=shrike-island]')
    page.click('[data-map=shrike-island] + .square')
    assert 'Dannig' in page.inner_text('.collection-guidance')
    page.reload()
    assert page.is_checked('[data-map=shrike-island]')
    page.click('[data-tracker=maps]')
    page.click('dialog .acolytes summary')
    assert page.locator('dialog .acolytes [data-go]').count() == 5
    page.click('dialog .acolytes [data-go=mausoleum]')
    page.click('[data-acolyte=mausoleum] + .square')
    assert not page.locator('.focus-info [data-task]:checked').count()
    page.click('[data-finish=mausoleum]')
    page.keyboard.press('ArrowLeft')
    assert page.is_checked('[data-acolyte=mausoleum]')
    page.click('#profile')
    with page.expect_download() as download:
        page.click('[data-action=export]')
    def load_file(file):
        page.click('#profile')
        page.set_input_files('.profile-menu input[type=file]', file)
    load_file(download.value.path())
    page.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).active===1",arg=KEY)
    load_file({'name': 'old.json', 'mimeType': 'application/json',
               'buffer': json.dumps({'version':1, 'profile':original}).encode()})
    page.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).active===2",arg=KEY)
    first, copy, old = saved(page)['all']
    assert first['maps'] == copy['maps'] and sum(copy['maps'].values()) == 4
    assert first['acolytes'] == copy['acolytes'] == {'mausoleum': True}
    assert old['maps'] == {'whakapanu': True, 'kedge-bay': True}
    assert old['checks'] == {k:v[1:] for k,v in original['checks'].items()}
    assert old['progress'] == 'whakapanu' and old['acolytes'] == {}
    page.click('[data-expand=abandoned-prison]')
    assert page.is_visible('[data-expand=abandoned-prison] .justice')
    page.click('[data-go=abandoned-prison]')
    assert page.input_value('select') == original['picks']['abandoned-prison'][0]
    page.select_option('select', index=2)
    page.reload()
    assert 'Mana Recovery' in page.input_value('select')
    assert page.eval_on_selector('.focus-info', 'e=>e.scrollWidth<=e.clientWidth')
    for player in first, copy, old:
        assert player['beacons'] == original['beacons']
        assert player['picks'] == original['picks']
        assert player['checks']['whakapanu'] == [True,False]
    assert page.evaluate('k=>localStorage.getItem(k+".recovery")', KEY) is None
    page.close()


def privacy(page):
    marker = 'LocalOnlyTestCharacter'
    requests = []
    def check_request(route):
        request = route.request
        local = (request.url.startswith(URL.rstrip('/') + '/') and
                 marker not in request.url and request.method == 'GET' and
                 request.post_data is None)
        requests.append(local)
        if local:
            route.continue_()
        else:
            route.abort()

    page.context.route('**/*', check_request)
    page.goto(URL)
    page.click('#profile')
    page.click('[data-action=new]')
    page.fill('.profile-form input', marker)
    page.click('.profile-form button')
    page.click('[data-all=riverbank]')
    page.click('#profile')
    with page.expect_download() as download:
        page.click('[data-action=export]')
    backup = download.value.path()
    assert json.loads(backup.read_text())['profile']['name'] == marker
    page.click('#profile')
    page.set_input_files('.profile-menu input[type=file]', backup)
    page.wait_for_function("name => document.querySelector('#profile span').textContent === name",
                           arg=marker + ' (2)')
    assert page.get_attribute('[data-all=riverbank]', 'aria-checked') == 'true'
    for index in range(6):
        page.click(f'button[data-act="{index}"]')
        page.wait_for_selector(f'#land[data-act="{index+1}"]')
    assert requests and all(requests)
    assert not page.context.cookies()
    page.close()


def navigation(page):
    page.goto(URL)
    page.click('#hide')
    page.click('[data-expand=riverbank]')
    for i in [0, 1]:
        page.click(f'[data-zone=riverbank][data-task="{i}"] + .square')
    assert not page.locator('[data-all=riverbank]').count()
    page.click('[data-mode]')
    assert page.inner_text('h1') == 'Clearfell Encampment'
    page.click('[data-task="0"] + .square')
    page.keyboard.press('ArrowRight')
    assert page.inner_text('h1') == 'Clearfell'
    page.click('[data-task="0"] + .square')
    page.keyboard.press('f')
    assert page.locator('#overview').is_visible()
    page.close()


def stable_header(page):
    # A long profile name used to shrink or disappear when Resume appeared.
    page.goto(URL)
    player = dict(name='W' * 32, act=2, focus=True, position={}, progress='sandswept-marsh',
                  checks={}, picks={})
    page.evaluate('([k,p]) => localStorage.setItem(k, JSON.stringify({active:0, all:[p]}))', [KEY, player])
    page.reload()
    page.wait_for_selector('#overviewMode')
    page.evaluate('document.fonts.ready')
    for width in [2560, 2048, 1440, 1280, 1024, 390, 320]:
        page.set_viewport_size(dict(width=width, height=900))
        page.evaluate("""() => {
          const $ = s => document.querySelector(s)
          const rect = s => $(s).getBoundingClientRect()
          const positions = () => JSON.stringify(['#acts','#acts+.rule','#overviewMode',
            '#summary','#profile','#profile span'].map(rect))
          const before = positions()
          const color = getComputedStyle($('#acts .has-progress')).color
          $('button[data-act="1"]').click()
          if (positions() !== before) throw Error('Tools shifted at ' + innerWidth)
          if (rect('[data-resume]').left < rect('#tools').left - 1) throw Error('Resume overflow')
          if (getComputedStyle($('[data-resume] .icon')).color !== color ||
              getComputedStyle($('#acts .has-progress'), '::before').backgroundColor !== color)
            throw Error('Destination act color missing')
          if (innerWidth >= 1280 && !/Resume\\s*Act III/.test($('[data-resume]').innerText))
            throw Error('Missing resume label')
          $('[data-resume]').click()
          if (positions() !== before) throw Error('Tools shifted on return')
        }""")
    page.close()


def stable_timeline(page):
    page.goto(URL)
    page.click('[data-mode]')
    page.evaluate("document.fonts.ready")
    for width, height in [(2560, 1329), (1280, 720), (390, 844)]:
        page.set_viewport_size(dict(width=width, height=height))
        # Include a nested path, a wrapped stop name and the longest reward form.
        positions = page.evaluate("""() => {
          const rect = selector => document.querySelector(selector).getBoundingClientRect()
          return [[0,'Clearfell'], [0,'Clearfell Encampment · Departure'],
                  [1,'The Well of Souls'], [3,'Halls of the Dead']].map(([act,name]) => {
            document.querySelector('button[data-act="' + act + '"]').click()
            Array.from(document.querySelectorAll('.tl-stop')).find(b => b.textContent === name).click()
            const marker = rect('.tl-stop:not(.tl-side,.tl-mid) i')
            const text = rect('.tl-stop[aria-current] span')
            const track = rect('.tl-scroll')
            if (text.bottom > track.bottom || text.top < track.top) throw Error(name)
            return [marker.y + marker.height/2, rect('.steps .primary').y]
          })
        }""")
        assert all(pair == positions[0] for pair in positions), (width, positions)
        axis, button = positions[0]
        assert button < axis <= height - 89
        if width == 2560:
            assert abs(axis * .8 - 950) < 2
        page.click('summary')
        page.wait_for_function("""() => document.querySelector('details p').getBoundingClientRect().bottom
            <= document.querySelector('.steps').getBoundingClientRect().top + 1""")
        assert page.locator('.steps .primary').bounding_box()['y'] == button
    page.close()


def failed_save(page):
    page.add_init_script("Storage.prototype.setItem = () => { throw new Error('quota') }")
    page.goto(URL)
    all_rewards(page)
    page.click('[data-boon=boon-uhtred] + .square')
    error = page.locator('dialog #expedition-status')
    error.wait_for(state='visible')
    assert 'Export' in error.inner_text()
    page.wait_for_function("""() => {
      const e = document.querySelector('#expedition-status')
      const {x,y} = e.getBoundingClientRect()
      return document.elementFromPoint(x+4,y+4) === e
    }""")
    page.close()


def artwork(page):
    page.route('**/art/5*.webp', lambda route: route.abort())
    page.goto(URL)
    page.wait_for_selector('#land[data-act="1"] img')
    page.click('button[data-act="4"]')
    page.wait_for_selector('#land.preview[data-act="5"]')
    assert page.get_attribute('#weather','data-act') == '5'
    assert not page.locator('#land img').count()
    assert 'previews.webp' in page.eval_on_selector('#land', "e => getComputedStyle(e,'::before').backgroundImage")
    page.click('button[data-act="1"]')
    page.wait_for_selector('#land[data-act="2"]:not(.preview) img')
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    errors = []
    def new_page(width=1200, height=840):
        page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion='reduce')
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.set_default_timeout(8000)
        return page

    tabs(browser)
    immediate_reload(new_page())
    recovery(new_page())
    legacy_progress(new_page())
    campaign_progress(new_page())
    beacons(new_page(390,844))
    side_objectives(new_page(390,844))
    privacy(new_page())
    navigation(new_page())
    stable_header(new_page())
    stable_timeline(new_page())
    failed_save(new_page(390,600))
    artwork(new_page(1920,1080))
    assert not errors, errors
    browser.close()
    print('Save integrity, recovery, progress, beacons, bonuses, privacy, navigation, storage warning and image fallback checks passed')
