import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_chat_response():
    response = client.post("/chat", json={"message": "Hello"})
    assert response.status_code == 200
    assert "response" in response.json()

def test_chat_translation():
    response = client.post("/chat", json={"message": "Hello", "language": "es"})
    assert response.status_code == 200
    assert response.json()["response"] == "Hola"

def test_chat_image_recognition():
    with open("tests/backend/test_image.jpg", "rb") as image_file:
        response = client.post("/chat/image", files={"file": image_file})
    assert response.status_code == 200
    assert "product_info" in response.json()