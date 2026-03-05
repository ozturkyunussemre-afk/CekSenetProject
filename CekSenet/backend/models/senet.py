from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey, Enum, DateTime
from sqlalchemy.sql import func
from database import Base
import enum

class SenetDurum(str, enum.Enum):
    beklemede = "beklemede"
    odendi = "odendi"
    protestolu = "protestolu"
    iptal = "iptal"

class Senet(Base):
    __tablename__ = "senetler"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    senet_no = Column(String, unique=True, index=True)
    borclu = Column(String)
    alacakli = Column(String)
    tutar = Column(Float)
    vade_tarihi = Column(Date)
    durum = Column(Enum(SenetDurum), default=SenetDurum.beklemede)
    aciklama = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
