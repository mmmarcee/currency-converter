import re
from playwright.sync_api import Playwright, sync_playwright, expect

url = "http://localhost:5173/"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=False)
    page = browser.new_page()
    page.goto(url)  
    page.get_by_role("textbox").first.click()
    page.get_by_role("textbox").first.fill("1234567890")
    page.get_by_role("img", name="down").first.click()
    page.get_by_text("RUB").first.click()
    page.click('button#submit')
    page.fill('input[name="q"]', 'текст')
    page.screenshot(path='screenshot.png')
    
    content = page.content()
    browser.close()
