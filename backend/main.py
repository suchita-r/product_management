from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import psycopg2
from psycopg2.extras import RealDictCursor
from contextlib import contextmanager
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database configuration
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/product_db")

@contextmanager
def get_db_connection():
    conn = psycopg2.connect(DATABASE_URL)
    try:
        yield conn
    finally:
        conn.close()

# Pydantic models
class ProductBase(BaseModel):
    name: str
    price: float
    image: str

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    image: Optional[str] = None

class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True

# Initialize database
@app.on_event("startup")
async def startup():
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("""
                CREATE TABLE IF NOT EXISTS products (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    price NUMERIC(10, 2) NOT NULL,
                    image TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            conn.commit()

# Routes
@app.get("/")
async def root():
    return {"message": "FastAPI Server is running"}

@app.get("/api/products")
async def get_products():
    try:
        with get_db_connection() as conn:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute("SELECT id, name, price, image FROM products ORDER BY id DESC")
                products = cur.fetchall()
                return {"success": True, "data": products}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")

@app.post("/api/products", status_code=201)
async def create_product(product: ProductCreate):
    if not product.name or not product.price or not product.image:
        raise HTTPException(status_code=400, detail="Please provide all fields")
    
    try:
        with get_db_connection() as conn:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(
                    "INSERT INTO products (name, price, image) VALUES (%s, %s, %s) RETURNING id, name, price, image",
                    (product.name, product.price, product.image)
                )
                new_product = cur.fetchone()
                conn.commit()
                return {"success": True, "data": new_product}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")

@app.put("/api/products/{product_id}")
async def update_product(product_id: int, product: ProductUpdate):
    try:
        with get_db_connection() as conn:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                # Build dynamic update query
                update_fields = []
                values = []
                
                if product.name is not None:
                    update_fields.append("name = %s")
                    values.append(product.name)
                if product.price is not None:
                    update_fields.append("price = %s")
                    values.append(product.price)
                if product.image is not None:
                    update_fields.append("image = %s")
                    values.append(product.image)
                
                if not update_fields:
                    raise HTTPException(status_code=400, detail="No fields to update")
                
                values.append(product_id)
                query = f"UPDATE products SET {', '.join(update_fields)} WHERE id = %s RETURNING id, name, price, image"
                
                cur.execute(query, values)
                updated_product = cur.fetchone()
                
                if not updated_product:
                    raise HTTPException(status_code=404, detail="Product not found")
                
                conn.commit()
                return {"success": True, "data": updated_product}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")

@app.delete("/api/products/{product_id}")
async def delete_product(product_id: int):
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("DELETE FROM products WHERE id = %s RETURNING id", (product_id,))
                deleted = cur.fetchone()
                
                if not deleted:
                    raise HTTPException(status_code=404, detail="Product not found")
                
                conn.commit()
                return {"success": True, "message": "Product deleted"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)