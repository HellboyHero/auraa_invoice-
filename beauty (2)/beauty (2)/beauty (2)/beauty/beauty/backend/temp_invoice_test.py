import json
from urllib import request, error

payload = {
    "customer_name": "Test User",
    "selected_services": [{"name": "Test Service", "price": 500, "quantity": 1}],
    "gst_percentage": 18,
    "payment_method": "Cash"
}

data = json.dumps(payload).encode("utf-8")
req = request.Request(
    "http://127.0.0.1:8000/api/invoices/",
    data=data,
    headers={"Content-Type": "application/json"},
    method="POST",
)

try:
    with request.urlopen(req, timeout=10) as resp:
        print("status", resp.status)
        print("text", resp.read().decode("utf-8"))
except error.HTTPError as e:
    print("status", e.code)
    print("text", e.read().decode("utf-8", errors="ignore"))
except Exception as e:
    print("error", e)


