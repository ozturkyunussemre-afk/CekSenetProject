from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.cek import Cek
from schemas.cek import CekCreate, CekUpdate, CekResponse
from typing import List
from auth.jwt import decode_token
from fastapi.security import OAuth2PasswordBearer

router = APIRouter(prefix="/cekler", tags=["Çekler"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user_id(token: str = Depends(oauth2_scheme)):
    try:
        payload = decode_token(token)
        return int(payload["sub"])
    except:
        raise HTTPException(status_code=401, detail="Geçersiz token")

@router.get("/", response_model=List[CekResponse])
def get_cekler(db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    return db.query(Cek).filter(Cek.user_id == user_id).all()

@router.post("/", response_model=CekResponse)
def create_cek(cek: CekCreate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_cek = Cek(**cek.dict(), user_id=user_id)
    db.add(db_cek)
    db.commit()
    db.refresh(db_cek)
    return db_cek

@router.get("/{cek_id}", response_model=CekResponse)
def get_cek(cek_id: int, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_cek = db.query(Cek).filter(Cek.id == cek_id, Cek.user_id == user_id).first()
    if not db_cek:
        raise HTTPException(status_code=404, detail="Çek bulunamadı")
    return db_cek

@router.put("/{cek_id}", response_model=CekResponse)
def update_cek(cek_id: int, cek: CekUpdate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_cek = db.query(Cek).filter(Cek.id == cek_id, Cek.user_id == user_id).first()
    if not db_cek:
        raise HTTPException(status_code=404, detail="Çek bulunamadı")
    for key, value in cek.dict(exclude_none=True).items():
        setattr(db_cek, key, value)
    db.commit()
    db.refresh(db_cek)
    return db_cek

@router.delete("/{cek_id}")
def delete_cek(cek_id: int, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    db_cek = db.query(Cek).filter(Cek.id == cek_id, Cek.user_id == user_id).first()
    if not db_cek:
        raise HTTPException(status_code=404, detail="Çek bulunamadı")
    db.delete(db_cek)
    db.commit()
    return {"message": "Çek silindi"}
