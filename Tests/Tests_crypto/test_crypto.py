import requests, time

BASE_URL = "http://localhost:5139/api/crypto/convert"

currencies = [
    "BTC", "ETH", "USDT", "BNB", "XRP",
    
    "USDC", "SOL", "TRX", "HYPE", "ZEC",

    "DOGE", "XMR", "LINK", "ADA",
  
    "XLM", "BCH", "NEAR", "DAI", "UNI"]

TO_CUR = ["usd","rub","eur"]




def convert_all(to_cur=TO_CUR, amount=1):
    results = {}
    
    for cur in currencies:
        results[cur] = {}
        for to in to_cur:
            try:
                r = requests.get(BASE_URL, params={"from": cur, "to": to, "amount": amount}, timeout=10)
                r.raise_for_status()
                results[cur][to] = r.json()
                print(f"{cur} → {to}: 200")
            except requests.exceptions.RequestException as e:
                results[cur][to] = {"error": str(e)}
                print(f"{cur} → {to}: ОШИБКА — {e}")
            time.sleep(6.0)
        time.sleep(12.0)
    return results

if __name__ == "__main__":
    for cur, data in convert_all().items():
        print(f"{cur}:")
        for to, result in data.items():
            print(f"  {to}: {result}")