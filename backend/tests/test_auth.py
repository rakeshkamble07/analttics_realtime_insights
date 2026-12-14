def register_payload(email: str = "rakesh@example.com") -> dict[str, object]:
    return {
        "first_name": "Rakesh",
        "last_name": "Kamble",
        "email": email,
        "phone": "",
        "password": "Secure-pass1!",
        "agree_terms": True,
    }


def test_register_creates_session_and_current_user(client):
    response = client.post("/api/v1/auth/register", json=register_payload())

    assert response.status_code == 201
    assert response.json()["email"] == "rakesh@example.com"
    assert response.json()["phone"] is None
    assert "password_hash" not in response.json()
    assert "analytics_session" in response.cookies
    assert "httponly" in response.headers["set-cookie"].lower()

    current_user = client.get("/api/v1/auth/me")
    assert current_user.status_code == 200
    assert current_user.json()["first_name"] == "Rakesh"


def test_login_and_logout_revoke_session(client):
    client.post("/api/v1/auth/register", json=register_payload())
    client.cookies.clear()

    login = client.post(
        "/api/v1/auth/login",
        json={"email": "rakesh@example.com", "password": "Secure-pass1!"},
    )
    assert login.status_code == 200
    assert client.get("/api/v1/auth/me").status_code == 200

    logout = client.post("/api/v1/auth/logout")
    assert logout.status_code == 204
    assert client.get("/api/v1/auth/me").status_code == 401


def test_register_rejects_duplicate_email(client):
    client.post("/api/v1/auth/register", json=register_payload())
    response = client.post("/api/v1/auth/register", json=register_payload())

    assert response.status_code == 409


def test_login_rejects_invalid_credentials(client):
    client.post("/api/v1/auth/register", json=register_payload())
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "rakesh@example.com", "password": "wrong-password"},
    )

    assert response.status_code == 401


def test_health_and_readiness(client):
    assert client.get("/api/v1/health").json() == {"status": "ok"}
    assert client.get("/api/v1/ready").json() == {"status": "ready"}


def test_register_rejects_weak_password_and_unaccepted_terms(client):
    weak_password = register_payload()
    weak_password["password"] = "password"
    assert client.post("/api/v1/auth/register", json=weak_password).status_code == 422

    terms_not_accepted = register_payload("another@example.com")
    terms_not_accepted["agree_terms"] = False
    assert (
        client.post("/api/v1/auth/register", json=terms_not_accepted).status_code
        == 422
    )
