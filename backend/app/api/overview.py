from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta
from typing import List
from app.core.database import get_db
from app.core.auth import get_current_user
from app.models import User, Product, Sale
from app.utils.permissions import get_accessible_categories
from app.schemas import (
    OverviewMetrics,
    CategoryStock,
    TopProduct,
    SalesDataPoint,
)

router = APIRouter()

@router.get("/overview/metrics", response_model=OverviewMetrics)
def get_overview_metrics(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    accessible_categories = get_accessible_categories(current_user.role)
    
    query = db.query(Product)
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    products = query.all()
    
    total_products_sold = sum(p.total_sold for p in products)
    total_products_available = sum(p.stock_quantity for p in products)
    
    TAX_RATE = 0.20
    total_revenue = sum(p.total_sold * p.price for p in products)
    total_gains_after_taxes = total_revenue * (1 - TAX_RATE)
    avg_gain_per_product = total_gains_after_taxes / len(products) if products else 0
    
    return OverviewMetrics(
        total_products_sold=total_products_sold,
        total_products_available=total_products_available,
        total_gains_after_taxes=round(total_gains_after_taxes, 2),
        avg_gain_per_product=round(avg_gain_per_product, 2)
    )

@router.get("/overview/category-stock", response_model=List[CategoryStock])
def get_category_stock(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    accessible_categories = get_accessible_categories(current_user.role)
    
    query = db.query(Product.category, func.count(Product.id).label('count'))
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    results = query.group_by(Product.category).all()
    
    return [CategoryStock(category=cat.value, count=count) for cat, count in results]

@router.get("/overview/top-products", response_model=List[TopProduct])
def get_top_products(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    accessible_categories = get_accessible_categories(current_user.role)
    
    query = db.query(Product)
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    products = query.order_by(Product.total_sold.desc()).limit(5).all()
    
    def get_stock_status(stock_quantity: int) -> str:
        if stock_quantity == 0:
            return "Out of Stock"
        elif stock_quantity < 10:
            return "Low Stock"
        else:
            return "In Stock"
    
    return [
        TopProduct(
            id=p.id,
            name=p.name,
            total_sold=p.total_sold,
            stock_quantity=p.stock_quantity,
            stock_status=get_stock_status(p.stock_quantity)
        )
        for p in products
    ]

@router.get("/sales/over-time", response_model=List[SalesDataPoint])
def get_sales_over_time(
    period: str = "week",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    accessible_categories = get_accessible_categories(current_user.role)
    
    now = datetime.utcnow()
    if period == "week":
        start_date = now - timedelta(days=7)
        date_format = "%Y-%m-%d"
    elif period == "month":
        start_date = now - timedelta(days=30)
        date_format = "%Y-%m-%d"
    elif period == "year":
        start_date = now - timedelta(days=365)
        date_format = "%Y-%m"
    else:
        start_date = now - timedelta(days=7)
        date_format = "%Y-%m-%d"
    
    date_expr = func.date(Sale.sold_at)
    query = db.query(
        date_expr.label('date'),
        func.sum(Sale.quantity * Sale.price).label('total')
    ).join(Product)
    
    if accessible_categories is not None:
        query = query.filter(Product.category.in_(accessible_categories))
    
    results = query.filter(
        Sale.sold_at >= start_date
    ).group_by(date_expr).order_by('date').all()
    
    def _fmt(d, fmt):
        if hasattr(d, 'strftime'):
            return d.strftime(fmt)
        return d[:7] if fmt == "%Y-%m" and isinstance(d, str) and len(d) >= 7 else str(d or "")
    
    return [
        SalesDataPoint(date=_fmt(date, date_format), total_sold=float(total or 0))
        for date, total in results
    ]
