from playwright.sync_api import sync_playwright
import sys
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={"width":1200,"height":900})
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.on("console",lambda m: errs.append("console:"+m.text) if m.type=="error" and "ERR_" not in m.text and "Failed to load" not in m.text else None)
    pg.goto("file:///mnt/user-data/outputs/crossverse_lab/index.html")
    pg.check('input[value="solo"]'); pg.wait_for_timeout(200)
    pg.fill("[data-name]","Tester")
    pg.select_option("#bots","2")
    pg.click('[data-act="start"]'); pg.click('[data-act="roll"]'); pg.click('[data-act="beginDraft"]'); pg.click('[data-act="ready"]')
    pg.screenshot(path="shot_draft.png")
    for i in range(10):
        pg.click(".card >> nth=0")
        pg.click(".slot.ready >> nth=0")
    print("tras draft:", pg.inner_text("main")[:80].replace("\n"," | "))
    pg.screenshot(path="shot_reveal.png",full_page=True)
    # votar y cerrar
    for btn in pg.query_selector_all('[data-act="vote"][data-s="A"]'): pass
    pg.click('[data-act="vote"][data-s="A"] >> nth=0')
    pg.click('[data-act="close"]')
    print("clasificación:", pg.inner_text(".stand").replace("\n"," | "))
    pg.screenshot(path="shot_final.png",full_page=True)
    # modo local 3 jugadores con reroll
    pg.click('[data-act="again"]'); pg.select_option("#n","3")
    for i,e in enumerate(pg.query_selector_all("[data-name]")): e.fill(f"J{i+1}")
    pg.click('[data-act="start"]'); pg.click('[data-act="roll"]'); pg.click('[data-act="beginDraft"]')
    for t in range(3):
        pg.click('[data-act="ready"]'); pg.click('[data-act="reroll"]')
        for i in range(10):
            pg.click(".card >> nth=0"); pg.click(".slot.ready >> nth=0")
    print("local 3 jugadores ->", pg.inner_text("main")[:60].replace("\n"," | "), "| duelos:", len(pg.query_selector_all(".duel")))
    b.close()
print("errores:",errs)
