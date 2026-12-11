import re
from playwright.sync_api import Playwright, sync_playwright, expect


def run(playwright: Playwright) -> None:
    browser = playwright.chromium.launch(headless=False)
    context = browser.new_context()
    page = context.new_page()
    page.goto("http://localhost:5173/")
    page.get_by_role("textbox").first.click()
    page.get_by_role("textbox").first.fill("1234567890")
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("USD").nth(2).click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("RUB").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("AUD").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("GBP").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("CAD").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("CNY").nth(1).click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("EUR").nth(1).click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="NZD").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="CHF").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="JPY").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="KZT").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="BTC").first.click()
    
    page.locator(".down-div").first.click()
    page.get_by_role("listitem").filter(has_text="ETH").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="BNB").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="ADA").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="DOGE").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="XRP").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="XML").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="BCH").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("LINK").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="SOL").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="TRX").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="UNI").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("USDT").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="USDC").first.click()
    
    page.locator(".down-div").first.click()
    page.get_by_role("listitem").filter(has_text="XMR").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="ZEC").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="DAI").first.click()
    
    page.get_by_role("img", name="down").first.click()
    page.get_by_role("listitem").filter(has_text="LEO").first.click()
    
    page.get_by_role("button", name="Convert", exact=True).click()
    page.close()

    # ---------------------
    context.close()
    browser.close()


with sync_playwright() as playwright:
    run(playwright)
