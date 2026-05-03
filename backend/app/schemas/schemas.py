from pydantic import BaseModel, EmailStr

class RegisterIn(BaseModel):
    name: str
    email: EmailStr
    password: str

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class ToolIn(BaseModel):
    text: str
    mode: str = 'professional'

class AuthOut(BaseModel):
    access_token: str
    token_type: str = 'bearer'
    user: dict
