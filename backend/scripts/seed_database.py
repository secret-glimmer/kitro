import sys
from pathlib import Path

# Add the backend directory to Python path so we can import app
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))
from faker import Faker
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.models import User, Product, Sale, UserRole, ProductCategory
from app.core.auth import get_password_hash
from datetime import datetime, timedelta
import random

# Create tables
Base.metadata.create_all(bind=engine)

fake = Faker()

def seed_users(db: Session):
    """Seed users with different roles"""
    users = [
        {
            "email": "admin@kitro.ch",
            "password": "password123",
            "role": UserRole.ADMIN
        },
        {
            "email": "manager@kitro.ch",
            "password": "password123",
            "role": UserRole.MANAGER
        },
        {
            "email": "user@kitro.ch",
            "password": "password123",
            "role": UserRole.USER
        }
    ]
    
    for user_data in users:
        existing = db.query(User).filter(User.email == user_data["email"]).first()
        if not existing:
            user = User(
                email=user_data["email"],
                hashed_password=get_password_hash(user_data["password"]),
                role=user_data["role"]
            )
            db.add(user)
    
    db.commit()
    print("✓ Users seeded")

def seed_products(db: Session):
    """Seed products with various categories"""
    categories = list(ProductCategory)
    products = []
    
    # Create diverse products
    product_names = [
        ("Laptop Pro 15", "High-performance laptop", ProductCategory.ELECTRONICS, 1299.99),
        ("Smartphone X", "Latest smartphone model", ProductCategory.ELECTRONICS, 899.99),
        ("Wireless Headphones", "Noise-cancelling headphones", ProductCategory.ELECTRONICS, 249.99),
        ("Gaming Mouse", "RGB gaming mouse", ProductCategory.ELECTRONICS, 79.99),
        ("USB-C Cable", "Fast charging cable", ProductCategory.ELECTRONICS, 19.99),
        ("Cotton T-Shirt", "Comfortable cotton t-shirt", ProductCategory.CLOTHING, 29.99),
        ("Denim Jeans", "Classic blue jeans", ProductCategory.CLOTHING, 79.99),
        ("Winter Jacket", "Warm winter jacket", ProductCategory.CLOTHING, 149.99),
        ("Running Shoes", "Comfortable running shoes", ProductCategory.CLOTHING, 99.99),
        ("Baseball Cap", "Stylish baseball cap", ProductCategory.CLOTHING, 24.99),
        ("Organic Apples", "Fresh organic apples", ProductCategory.FOOD, 4.99),
        ("Whole Grain Bread", "Healthy whole grain bread", ProductCategory.FOOD, 3.99),
        ("Organic Coffee", "Premium organic coffee", ProductCategory.FOOD, 12.99),
        ("Dark Chocolate", "Premium dark chocolate", ProductCategory.FOOD, 6.99),
        ("Honey", "Natural wildflower honey", ProductCategory.FOOD, 8.99),
        ("Python Programming", "Learn Python programming", ProductCategory.BOOKS, 39.99),
        ("Web Development Guide", "Complete web dev guide", ProductCategory.BOOKS, 49.99),
        ("Data Science Handbook", "Comprehensive data science book", ProductCategory.BOOKS, 59.99),
        ("JavaScript Essentials", "Modern JavaScript guide", ProductCategory.BOOKS, 34.99),
        ("Design Patterns", "Software design patterns", ProductCategory.BOOKS, 44.99),
        ("Yoga Mat", "Premium yoga mat", ProductCategory.SPORTS, 29.99),
        ("Dumbbells Set", "Adjustable dumbbells", ProductCategory.SPORTS, 89.99),
        ("Basketball", "Official size basketball", ProductCategory.SPORTS, 24.99),
        ("Tennis Racket", "Professional tennis racket", ProductCategory.SPORTS, 129.99),
        ("Running Shorts", "Lightweight running shorts", ProductCategory.SPORTS, 34.99),
    ]
    
    for name, description, category, price in product_names:
        existing = db.query(Product).filter(Product.name == name).first()
        if not existing:
            stock_quantity = random.randint(0, 100)
            total_sold = random.randint(0, 500)
            
            product = Product(
                name=name,
                description=description,
                category=category,
                price=price,
                stock_quantity=stock_quantity,
                total_sold=total_sold
            )
            db.add(product)
            products.append(product)
    
    db.commit()
    print(f"✓ {len(products)} Products seeded")
    return products

def seed_sales(db: Session, products):
    """Seed sales data for the last year"""
    sales = []
    now = datetime.now()
    
    for product in products:
        # Create sales over the past year
        num_sales = random.randint(10, 50)
        for _ in range(num_sales):
            days_ago = random.randint(0, 365)
            sold_at = now - timedelta(days=days_ago)
            quantity = random.randint(1, 5)
            
            sale = Sale(
                product_id=product.id,
                quantity=quantity,
                price=product.price,
                sold_at=sold_at
            )
            db.add(sale)
            sales.append(sale)
    
    db.commit()
    print(f"✓ {len(sales)} Sales seeded")

def main():
    db = SessionLocal()
    try:
        print("Starting database seeding...")
        seed_users(db)
        products = seed_products(db)
        seed_sales(db, products)
        print("✓ Database seeding completed!")
    except Exception as e:
        print(f"✗ Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()
