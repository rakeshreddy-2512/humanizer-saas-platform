from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.models import User, Report
from app.schemas.schemas import RegisterIn, LoginIn, ToolIn
from app.core.security import hash_password, verify_password, create_token
from app.services.nlp import humanize_text, detect_ai, plagiarism_check

router = APIRouter()

@router.post('/auth/register')
def register(payload: RegisterIn, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == payload.email).first():
        raise HTTPException(400, 'Email already exists')
    user = User(name=payload.name, email=payload.email, hashed_password=hash_password(payload.password))
    db.add(user); db.commit(); db.refresh(user)
    return {'id': user.id, 'email': user.email}

@router.post('/auth/login')
def login(payload: LoginIn, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(401, 'Invalid credentials')
    return {'access_token': create_token(str(user.id)), 'user': {'id': user.id, 'name': user.name, 'email': user.email}}

@router.post('/tools/humanize')
def humanize(payload: ToolIn):
    return {'result': humanize_text(payload.text, payload.mode)}

@router.post('/tools/detect')
def detect(payload: ToolIn):
    return detect_ai(payload.text)

@router.post('/tools/plagiarism')
def plagiarism(payload: ToolIn):
    return plagiarism_check(payload.text, ['This is a demo source text to compare similarity.'])

@router.get('/reports/demo')
def reports(db: Session = Depends(get_db)):
    items = db.query(Report).limit(20).all()
    return [{'id': r.id, 'type': r.report_type, 'score': r.score} for r in items]
