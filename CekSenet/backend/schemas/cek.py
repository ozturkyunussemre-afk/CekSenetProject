from pydantic import BaseModel
from datetime import date
from enum import Enum
from typing import Optional

class CekDurum(str, Enum):
    beklemede = "beklemede"
    tahsil_edildi = "tahsil_edildi"
    karsilıksiz = "karsilıksiz"
    iptal = "iptal"

class CekCreate(BaseModel):
    cek_no: str
    keside_eden: str
    banka: str
    tutar: float
    vade_tarihi: date
    durum: CekDurum = CekDurum.beklemede
    aciklama: Optional[str] = None

class CekUpdate(BaseModel):
    keside_eden: Optional[str] = None
    banka: Optional[str] = None
    tutar: Optional[float] = None
    vade_tarihi: Optional[date] = None
    durum: Optional[CekDurum] = None
    aciklama: Optional[str] = None

class CekResponse(CekCreate):
    id: int
    user_id: int
    created_at: str

    class Config:
        from_attributes = True
