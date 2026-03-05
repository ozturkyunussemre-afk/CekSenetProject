from pydantic import BaseModel
from datetime import date
from enum import Enum
from typing import Optional

class SenetDurum(str, Enum):
    beklemede = "beklemede"
    odendi = "odendi"
    protestolu = "protestolu"
    iptal = "iptal"

class SenetCreate(BaseModel):
    senet_no: str
    borclu: str
    alacakli: str
    tutar: float
    vade_tarihi: date
    durum: SenetDurum = SenetDurum.beklemede
    aciklama: Optional[str] = None

class SenetUpdate(BaseModel):
    borclu: Optional[str] = None
    alacakli: Optional[str] = None
    tutar: Optional[float] = None
    vade_tarihi: Optional[date] = None
    durum: Optional[SenetDurum] = None
    aciklama: Optional[str] = None

class SenetResponse(SenetCreate):
    id: int
    user_id: int
    created_at: str

    class Config:
        from_attributes = True
