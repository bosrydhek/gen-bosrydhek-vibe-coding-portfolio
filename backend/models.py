from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ARRAY
from sqlalchemy.sql import func
from database import Base


class Profile(Base):
    __tablename__ = "profile"
    id = Column(Integer, primary_key=True, default=1)
    name = Column(String(200), nullable=False)
    title = Column(String(200))
    subtitle = Column(String(500))
    location = Column(String(200))
    about = Column(Text)
    avatar = Column(String(500), nullable=True)


class Tool(Base):
    __tablename__ = "tools"
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    category = Column(String(100))
    sort_order = Column(Integer, default=0)


class Service(Base):
    __tablename__ = "services"
    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(300), nullable=False)
    description = Column(Text)
    icon = Column(String(100))
    tags = Column(ARRAY(String), default=[])
    available = Column(Boolean, default=True)
    sort_order = Column(Integer, default=0)


class CurrentWork(Base):
    __tablename__ = "current_work"
    id = Column(Integer, primary_key=True, autoincrement=True)
    project = Column(String(300), nullable=False)
    type = Column(String(200))
    status = Column(String(100))
    description = Column(Text)
    stage = Column(String(500))
    tags = Column(ARRAY(String), default=[])


class PortfolioItem(Base):
    __tablename__ = "portfolio_items"
    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(300), nullable=False)
    description = Column(Text)
    tags = Column(ARRAY(String), default=[])
    status = Column(String(100), default="placeholder")
    link = Column(String(500), default="#")
    sort_order = Column(Integer, default=0)


class SupportTier(Base):
    __tablename__ = "support_tiers"
    id = Column(Integer, primary_key=True, autoincrement=True)
    amount = Column(Float, nullable=False)
    label = Column(String(200))
    description = Column(Text)
    sort_order = Column(Integer, default=0)


class ImportantLink(Base):
    __tablename__ = "important_links"
    id = Column(Integer, primary_key=True, autoincrement=True)
    label = Column(String(200), nullable=False)
    description = Column(String(500))
    url = Column(String(500), default="#")
    icon = Column(String(100))
    sort_order = Column(Integer, default=0)


class RecentPost(Base):
    __tablename__ = "recent_posts"
    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(500), nullable=False)
    excerpt = Column(Text)
    date = Column(DateTime(timezone=True), server_default=func.now())
    read_time = Column(String(50))
    link = Column(String(500), default="#")
    sort_order = Column(Integer, default=0)


class SocialLink(Base):
    __tablename__ = "social_links"
    id = Column(Integer, primary_key=True, autoincrement=True)
    platform = Column(String(200), nullable=False)
    url = Column(String(500), default="#")
    icon = Column(String(100))
    sort_order = Column(Integer, default=0)


class ContactMessage(Base):
    __tablename__ = "contact_messages"
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    email = Column(String(300), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
