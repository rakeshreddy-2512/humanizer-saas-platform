from datetime import datetime, timedelta
from jose import jwt
from passlib.context import CryptContext
from app.core.config import settings

pwd = CryptContext(schemes=['bcrypt'], deprecated='auto')
def hash_password(password: str): return pwd.hash(password)
def verify_password(p: str, h: str): return pwd.verify(p, h)
def create_token(sub: str):
    payload = {'sub': sub, 'exp': datetime.utcnow() + timedelta(minutes=settings.access_token_minutes)}
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)
