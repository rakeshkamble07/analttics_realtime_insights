from decimal import Decimal


def register_user(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "first_name": "Order",
            "last_name": "Test",
            "email": "order-test@example.com",
            "phone": None,
            "password": "Secure-pass1!",
            "agree_terms": True,
        },
    )
    assert response.status_code == 201


def order_payload(**overrides):
    payload = {
        "customer": "Jane Cooper",
        "product": "Wireless Headphones",
        "amount": "12450.00",
        "status": "Completed",
        "payment_method": "Credit Card",
    }
    return {**payload, **overrides}


def test_order_crud_and_filters(client):
    assert client.get("/api/v1/orders").status_code == 401
    register_user(client)

    created = client.post("/api/v1/orders", json=order_payload())
    assert created.status_code == 201
    assert created.json()["order_number"].startswith("ORD-")
    assert created.json()["customer"] == "Jane Cooper"
    assert Decimal(created.json()["amount"]) == Decimal("12450.00")

    order_id = created.json()["id"]
    assert client.get(f"/api/v1/orders/{order_id}").status_code == 200
    assert len(client.get("/api/v1/orders?q=Jane").json()) == 1
    assert len(client.get("/api/v1/orders?status=Completed").json()) == 1
    assert len(client.get("/api/v1/orders?payment_method=UPI").json()) == 0

    updated = client.patch(
        f"/api/v1/orders/{order_id}",
        json={"status": "Refunded"},
    )
    assert updated.status_code == 200
    assert updated.json()["status"] == "Refunded"

    assert client.delete(f"/api/v1/orders/{order_id}").status_code == 204
    assert client.get(f"/api/v1/orders/{order_id}").status_code == 404


def test_order_validation_and_missing_order(client):
    register_user(client)
    assert client.post(
        "/api/v1/orders",
        json=order_payload(amount="-1"),
    ).status_code == 422
    assert client.post(
        "/api/v1/orders",
        json=order_payload(payment_method="Cash"),
    ).status_code == 422
    assert client.patch("/api/v1/orders/not-found", json={}).status_code == 422
    assert client.get("/api/v1/orders/not-found").status_code == 404
