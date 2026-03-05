from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.senet import Senet
from schemas.senet import SenetCreate, SenetUpdate, SenetResponse
from typing import List
from auth.jwt import decode_token
from fastapi.security import OAuth2PasswordBearer

router = APIRouter(prefix="/senetler", tags=["Senetler"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user_id(token: str = Depends(oauth2_scheme)):
    try:
        payload = decode_token(token)
        return int(payload["sub"])
    except:
        raise HTTPException(status_code=401, detail="Geçersiz token")

@router.get("/", response_model=List[SenetResponse])
def get_senetler(db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    return db.query(Senet).filter(Senet.user_id == user_id).all()

@router.post("/", response_model=SenetResponse)
def create_senet(senet: SenetCreate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_senet = Senet(**senet.dict(), user_id=user_id)
    db.add(db_senet)
    db.commit()
    db.refresh(db_senet)
    return db_senet

@router.get("/{senet_id}", response_model=SenetResponse)
def get_senet(senet_id: int, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_senet = db.query(Senet).filter(Senet.id == senet_id, Senet.user_id == user_id).first()
    if not db_senet:
        raise HTTPException(status_code=404, detail="Senet bulunamadı")
    return db_senet

@router.put("/{senet_id}", response_model=SenetResponse)
def update_senet(senet_id: int, senet: SenetUpdate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_senet = db.query(Senet).filter(Senet.id == senet_id, Senet.user_id == user_id).first()
    if not db_senet:
        raise HTTPException(status_code=404, detail="Senet bulunamadı")
    for key, value in senet.dict(exclude_none=True).items():
        setattr(db_senet, key, value)
    db.commit()
    db.refresh(db_senet)
    return db_senet

@router.delete("/{senet_id}")
def delete_senet(senet_id: int, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_senet = db.query(Senet).filter(Senet.id == senet_id, Senet.user_id == user_id).first()
    if not db_senet:
        raise HTTPException(status_code=404, detail="Senet bulunamadı")
    db.delete(db_senet)
    db.commit()
    return {"message": "Senet silindi"}
