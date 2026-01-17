from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from app.models import UserRole, ProductCategory

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: Optional[UserRole] = UserRole.USER

class UserResponse(BaseModel):
    id: int
    email: str
    role: UserRole
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    category: ProductCategory
    price: float
    stock_quantity: int = 0

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[ProductCategory] = None
    price: Optional[float] = None
    stock_quantity: Optional[int] = None

class ProductResponse(ProductBase):
    id: int
    total_sold: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

class ProductSummary(ProductResponse):
    total_sold_eur: float
    in_stock_left: int

class OverviewMetrics(BaseModel):
    total_products_sold: int
    total_products_available: int
    total_gains_after_taxes: float
    avg_gain_per_product: float

class CategoryStock(BaseModel):
    category: str
    count: int

class TopProduct(BaseModel):
    id: int
    name: str
    total_sold: int
    stock_quantity: int
    stock_status: str

class SalesDataPoint(BaseModel):
    date: str
    total_sold: float

class ReminderCreate(BaseModel):
    message: str
