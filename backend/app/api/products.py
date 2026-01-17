from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List, Optional
from app.core.database import get_db
from app.core.auth import get_current_user
from app.models import User, Product, StockReminder
from app.utils.permissions import get_accessible_categories
from app.schemas import (
    ProductUpdate,
    ProductResponse,
    ProductSummary,
    ReminderCreate,
)

router = APIRouter()

@router.get("/products", response_model=List[ProductResponse])
def get_products(
    skip: int = 0,
    limit: int = 10,
    search: Optional[str] = None,
    sort_by: Optional[str] = None,
    order: Optional[str] = "asc",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    accessible_categories = get_accessible_categories(current_user.role)
    
    query = db.query(Product)
    
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))
    
    if sort_by == "name":
        if order == "desc":
            query = query.order_by(Product.name.desc())
        else:
            query = query.order_by(Product.name.asc())
    elif sort_by == "price":
        if order == "desc":
            query = query.order_by(Product.price.desc())
        else:
            query = query.order_by(Product.price.asc())
    else:
        query = query.order_by(Product.id.asc())
    
    products = query.offset(skip).limit(limit).all()
    return products

@router.get("/products/count")
def get_products_count(
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    accessible_categories = get_accessible_categories(current_user.role)
    query = db.query(Product)
    
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))
    
    return {"count": query.count()}

@router.get("/products/{product_id}", response_model=ProductSummary)
def get_product(product_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    accessible_categories = get_accessible_categories(current_user.role)
    if accessible_categories is not None and product.category not in accessible_categories:
        raise HTTPException(status_code=403, detail="Access denied")
    
    total_sold_eur = product.total_sold * product.price
    in_stock_left = product.stock_quantity
    
    return ProductSummary(
        **product.__dict__,
        total_sold_eur=total_sold_eur,
        in_stock_left=in_stock_left
    )

@router.put("/products/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_update: ProductUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    accessible_categories = get_accessible_categories(current_user.role)
    if accessible_categories is not None and product.category not in accessible_categories:
        raise HTTPException(status_code=403, detail="Access denied")
    
    update_data = product_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(product, field, value)
    
    product.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(product)
    return product

@router.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    accessible_categories = get_accessible_categories(current_user.role)
    if accessible_categories is not None and product.category not in accessible_categories:
        raise HTTPException(status_code=403, detail="Access denied")
    
    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}

@router.post("/products/{product_id}/reminder")
def create_stock_reminder(
    product_id: int,
    reminder_data: ReminderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    reminder = StockReminder(
        product_id=product_id,
        user_id=current_user.id,
        message=reminder_data.message
    )
    db.add(reminder)
    db.commit()
    return {"message": "Reminder created successfully"}
