from fastapi import FastAPI, APIRouter, Depends, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
import os
import logging
from pathlib import Path
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

from database import get_db, init_db, engine
from models import (
    Profile, Tool, Service, CurrentWork, PortfolioItem,
    SupportTier, ImportantLink, RecentPost, SocialLink, ContactMessage,
)
import seed_data

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ── Pydantic Schemas ──

class ProfileOut(BaseModel):
    id: int
    name: str
    title: Optional[str] = None
    subtitle: Optional[str] = None
    location: Optional[str] = None
    about: Optional[str] = None
    avatar: Optional[str] = None
    class Config:
        from_attributes = True

class ToolOut(BaseModel):
    id: int
    name: str
    category: Optional[str] = None
    class Config:
        from_attributes = True

class ServiceOut(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    icon: Optional[str] = None
    tags: Optional[List[str]] = []
    available: bool = True
    class Config:
        from_attributes = True

class CurrentWorkOut(BaseModel):
    id: int
    project: str
    type: Optional[str] = None
    status: Optional[str] = None
    description: Optional[str] = None
    stage: Optional[str] = None
    tags: Optional[List[str]] = []
    class Config:
        from_attributes = True

class PortfolioOut(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    tags: Optional[List[str]] = []
    status: Optional[str] = "placeholder"
    link: Optional[str] = "#"
    class Config:
        from_attributes = True

class SupportTierOut(BaseModel):
    id: int
    amount: float
    label: Optional[str] = None
    description: Optional[str] = None
    class Config:
        from_attributes = True

class LinkOut(BaseModel):
    id: int
    label: str
    description: Optional[str] = None
    url: Optional[str] = "#"
    icon: Optional[str] = None
    class Config:
        from_attributes = True

class PostOut(BaseModel):
    id: int
    title: str
    excerpt: Optional[str] = None
    date: Optional[datetime] = None
    read_time: Optional[str] = None
    link: Optional[str] = "#"
    class Config:
        from_attributes = True

class SocialOut(BaseModel):
    id: int
    platform: str
    url: Optional[str] = "#"
    icon: Optional[str] = None
    class Config:
        from_attributes = True

class ContactIn(BaseModel):
    name: str
    email: str
    message: str

class ContactOut(BaseModel):
    id: int
    name: str
    email: str
    message: str
    created_at: Optional[datetime] = None
    class Config:
        from_attributes = True


# ── Endpoints ──

@api_router.get("/")
async def root():
    return {"message": "Gen Bosrydhek Portfolio API"}

@api_router.get("/profile", response_model=Optional[ProfileOut])
async def get_profile(db: AsyncSession = Depends(get_db)):
    if db is None:
        return None
    result = await db.execute(select(Profile).limit(1))
    return result.scalar_one_or_none()

@api_router.get("/tools", response_model=List[ToolOut])
async def get_tools(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(Tool).order_by(Tool.sort_order))
    return result.scalars().all()

@api_router.get("/services", response_model=List[ServiceOut])
async def get_services(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(Service).order_by(Service.sort_order))
    return result.scalars().all()

@api_router.get("/current-work", response_model=List[CurrentWorkOut])
async def get_current_work(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(CurrentWork))
    return result.scalars().all()

@api_router.get("/portfolio", response_model=List[PortfolioOut])
async def get_portfolio(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(PortfolioItem).order_by(PortfolioItem.sort_order))
    return result.scalars().all()

@api_router.get("/support-tiers", response_model=List[SupportTierOut])
async def get_support_tiers(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(SupportTier).order_by(SupportTier.sort_order))
    return result.scalars().all()

@api_router.get("/links", response_model=List[LinkOut])
async def get_links(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(ImportantLink).order_by(ImportantLink.sort_order))
    return result.scalars().all()

@api_router.get("/posts", response_model=List[PostOut])
async def get_posts(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(RecentPost).order_by(RecentPost.sort_order))
    return result.scalars().all()

@api_router.get("/social", response_model=List[SocialOut])
async def get_social(db: AsyncSession = Depends(get_db)):
    if db is None:
        return []
    result = await db.execute(select(SocialLink).order_by(SocialLink.sort_order))
    return result.scalars().all()

@api_router.post("/contact", response_model=ContactOut)
async def create_contact(data: ContactIn, db: AsyncSession = Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured")
    msg = ContactMessage(name=data.name, email=data.email, message=data.message)
    db.add(msg)
    await db.commit()
    await db.refresh(msg)
    return msg

@api_router.post("/seed")
async def seed_database(db: AsyncSession = Depends(get_db)):
    """Populate all tables with initial data. Clears existing data first."""
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured")

    for model in [Profile, Tool, Service, CurrentWork, PortfolioItem,
                  SupportTier, ImportantLink, RecentPost, SocialLink]:
        await db.execute(delete(model))

    db.add(Profile(**seed_data.PROFILE))
    for t in seed_data.TOOLS:
        db.add(Tool(**t))
    for s in seed_data.SERVICES:
        db.add(Service(**s))
    for w in seed_data.CURRENT_WORK:
        db.add(CurrentWork(**w))
    for p in seed_data.PORTFOLIO_ITEMS:
        db.add(PortfolioItem(**p))
    for st in seed_data.SUPPORT_TIERS:
        db.add(SupportTier(**st))
    for lnk in seed_data.IMPORTANT_LINKS:
        db.add(ImportantLink(**lnk))
    for post in seed_data.RECENT_POSTS:
        db.add(RecentPost(**post))
    for sl in seed_data.SOCIAL_LINKS:
        db.add(SocialLink(**sl))

    await db.commit()
    return {"message": "Database seeded successfully"}


# ── App setup ──

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup():
    await init_db()
    logger.info("App started — tables ensured")

@app.on_event("shutdown")
async def shutdown():
    if engine:
        await engine.dispose()