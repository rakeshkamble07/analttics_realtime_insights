from decimal import Decimal


def register_user(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "first_name": "Test",
            "last_name": "User",
            "email": "product-test@example.com",
            "phone": None,
            "password": "Secure-pass1!",
            "agree_terms": True,
        },
    )
    assert response.status_code == 201


def product_payload(**overrides):
    payload = {
        "sku": "SKU-1001",
        "name": "Wireless Mouse",
        "description": "Ergonomic wireless mouse",
        "category": "Accessories",
        "price": "29.99",
        "stock_quantity": 25,
        "image_url": "https://example.com/mouse.png",
        "is_active": True,
    }
    return {**payload, **overrides}


def test_product_crud_and_filters(client):
    unauthenticated = client.get("/api/v1/products")
    assert unauthenticated.status_code == 401

    register_user(client)
    created = client.post("/api/v1/products", json=product_payload())

    assert created.status_code == 201
    assert created.json()["sku"] == "SKU-1001"
    assert Decimal(created.json()["price"]) == Decimal("29.99")

    product_id = created.json()["id"]
    assert client.get(f"/api/v1/products/{product_id}").status_code == 200
    assert len(client.get("/api/v1/products?q=mouse").json()) == 1
    assert len(client.get("/api/v1/products?category=Other").json()) == 0

    updated = client.put(
        f"/api/v1/products/{product_id}",
        json=product_payload(name="Bluetooth Mouse", stock_quantity=12),
    )
    assert updated.status_code == 200
    assert updated.json()["name"] == "Bluetooth Mouse"
    assert updated.json()["stock_quantity"] == 12

    assert client.delete(f"/api/v1/products/{product_id}").status_code == 204
    assert client.get(f"/api/v1/products/{product_id}").status_code == 404


def test_create_product_rejects_duplicate_sku_and_invalid_values(client):
    register_user(client)
    assert client.post("/api/v1/products", json=product_payload()).status_code == 201

    duplicate = client.post("/api/v1/products", json=product_payload())
    assert duplicate.status_code == 409

    negative_price = client.post(
        "/api/v1/products",
        json=product_payload(sku="SKU-1002", price="-1"),
    )
    assert negative_price.status_code == 422

    negative_stock = client.post(
        "/api/v1/products",
        json=product_payload(sku="SKU-1003", stock_quantity=-1),
    )
    assert negative_stock.status_code == 422
