from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey, Enum, DateTime
from sqlalchemy.sql import func
from database import Base
import enum

class CekDurum(str, enum.Enum):
    beklemede = "beklemede"
    tahsil_edildi = "tahsil_edildi"
    karsilıksiz = "karsilıksiz"
    iptal = "iptal"

class Cek(Base):
    __tablename__ = "cekler"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    cek_no = Column(String, unique=True, index=True)
    keside_eden = Column(String)
    banka = Column(String)
    tutar = Column(Float)
    vade_tarihi = Column(Date)
    durum = Column(Enum(CekDurum), default=CekDurum.beklemede)
    aciklama = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
