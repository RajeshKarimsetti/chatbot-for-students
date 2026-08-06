import pytest
from app.core.security import get_password_hash, verify_password, create_access_token, decode_access_token

def test_password_hashing():
    password = "secret_password_123"
    hashed = get_password_hash(password)
    assert hashed != password
    assert verify_password(password, hashed) is True
    assert verify_password("wrong_password", hashed) is False

def test_jwt_token_generation():
    subject = "1"
    role = "student"
    token = create_access_token(subject=subject, role=role)
    assert token is not None
    
    payload = decode_access_token(token)
    assert payload is not None
    assert payload.get("sub") == "1"
    assert payload.get("role") == "student"
