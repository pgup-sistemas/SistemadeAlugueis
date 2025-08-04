from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
from passlib.context import CryptContext
import jwt
from models import *


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security configuration
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-change-this')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Helper functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
    
    user = await db.users.find_one({"id": user_id})
    if user is None:
        raise credentials_exception
    return User(**user)

# Create the main app without a prefix
app = FastAPI()

# MongoDB disponível em app.state.mongodb para uso em rotas customizadas
app.state.mongodb = db

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============================================================================
# AUTHENTICATION ROUTES
# ============================================================================

@api_router.post("/auth/register", response_model=UserResponse)
async def register_user(user_data: UserCreate):
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password and create user
    hashed_password = get_password_hash(user_data.senha)
    user_dict = user_data.dict()
    user_dict["senha_hash"] = hashed_password
    del user_dict["senha"]
    
    user = User(**user_dict)
    await db.users.insert_one(user.dict())
    
    return UserResponse(**user.dict())

@api_router.post("/auth/login", response_model=LoginResponse)
async def login_user(user_credentials: UserLogin):
    # Find user by email
    user_data = await db.users.find_one({"email": user_credentials.email})
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    user = User(**user_data)
    
    # Verify password
    if not verify_password(user_credentials.senha, user.senha_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.id}, expires_delta=access_token_expires
    )
    
    return LoginResponse(
        access_token=access_token,
        user=UserResponse(**user.dict())
    )

# ============================================================================
# USER ROUTES
# ============================================================================

@api_router.get("/users/me", response_model=UserResponse)
async def get_current_user_profile(current_user: User = Depends(get_current_user)):
    return UserResponse(**current_user.dict())

@api_router.put("/users/me", response_model=UserResponse)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user)
):
    update_data = user_update.dict(exclude_unset=True)
    if update_data:
        await db.users.update_one(
            {"id": current_user.id},
            {"$set": update_data}
        )
        
        # Get updated user
        updated_user_data = await db.users.find_one({"id": current_user.id})
        updated_user = User(**updated_user_data)
        return UserResponse(**updated_user.dict())
    
    return UserResponse(**current_user.dict())

# ============================================================================
# CATEGORY ROUTES
# ============================================================================

@api_router.get("/categories", response_model=List[Category])
async def get_categories():
    categories = await db.categories.find({"ativo": True}).to_list(1000)
    return [Category(**category) for category in categories]

@api_router.post("/categories", response_model=Category)
async def create_category(
    category_data: CategoryCreate,
    current_user: User = Depends(get_current_user)
):
    # Only admin can create categories
    if current_user.tipo != UserType.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can create categories"
        )
    
    category = Category(**category_data.dict())
    await db.categories.insert_one(category.dict())
    return category

@api_router.put("/categories/{category_id}", response_model=Category)
async def update_category(
    category_id: str,
    category_update: CategoryUpdate,
    current_user: User = Depends(get_current_user)
):
    # Only admin can update categories
    if current_user.tipo != UserType.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can update categories"
        )
    
    # Check if category exists
    existing_category = await db.categories.find_one({"id": category_id})
    if not existing_category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    update_data = category_update.dict(exclude_unset=True)
    if update_data:
        await db.categories.update_one(
            {"id": category_id},
            {"$set": update_data}
        )
        
        updated_category_data = await db.categories.find_one({"id": category_id})
        return Category(**updated_category_data)
    
    return Category(**existing_category)

# ============================================================================
# ITEM ROUTES
# ============================================================================

@api_router.get("/items", response_model=List[Item])
async def get_items(
    categoria: Optional[str] = None,
    status: Optional[ItemStatus] = None,
    skip: int = 0,
    limit: int = 100
):
    filter_query = {}
    if categoria:
        filter_query["categoria"] = categoria
    if status:
        filter_query["status"] = status
    
    items = await db.items.find(filter_query).skip(skip).limit(limit).to_list(limit)
    return [Item(**item) for item in items]

@api_router.post("/items", response_model=Item)
async def create_item(
    item_data: ItemCreate,
    current_user: User = Depends(get_current_user)
):
    # Only locadores can create items
    if current_user.tipo not in [UserType.ADMIN, UserType.LOCADOR]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only locadores can create items"
        )
    
    # Check if category exists
    category = await db.categories.find_one({"id": item_data.categoria, "ativo": True})
    if not category:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid category"
        )
    
    item_dict = item_data.dict()
    item_dict["usuario_id"] = current_user.id
    item = Item(**item_dict)
    
    await db.items.insert_one(item.dict())
    return item

@api_router.get("/items/{item_id}", response_model=Item)
async def get_item(item_id: str):
    item_data = await db.items.find_one({"id": item_id})
    if not item_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found"
        )
    return Item(**item_data)

@api_router.put("/items/{item_id}", response_model=Item)
async def update_item(
    item_id: str,
    item_update: ItemUpdate,
    current_user: User = Depends(get_current_user)
):
    # Check if item exists
    existing_item_data = await db.items.find_one({"id": item_id})
    if not existing_item_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found"
        )
    
    existing_item = Item(**existing_item_data)
    
    # Only owner or admin can update
    if current_user.tipo != UserType.ADMIN and existing_item.usuario_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own items"
        )
    
    update_data = item_update.dict(exclude_unset=True)
    if update_data:
        # Validate category if being updated
        if "categoria" in update_data:
            category = await db.categories.find_one({"id": update_data["categoria"], "ativo": True})
            if not category:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid category"
                )
        
        await db.items.update_one(
            {"id": item_id},
            {"$set": update_data}
        )
        
        updated_item_data = await db.items.find_one({"id": item_id})
        return Item(**updated_item_data)
    
    return existing_item

@api_router.delete("/items/{item_id}")
async def delete_item(
    item_id: str,
    current_user: User = Depends(get_current_user)
):
    # Check if item exists
    existing_item_data = await db.items.find_one({"id": item_id})
    if not existing_item_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found"
        )
    
    existing_item = Item(**existing_item_data)
    
    # Only owner or admin can delete
    if current_user.tipo != UserType.ADMIN and existing_item.usuario_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own items"
        )
    
    # Check if item has active contracts
    active_contracts = await db.contracts.find_one({
        "item_id": item_id,
        "status": {"$in": [ContractStatus.PENDENTE, ContractStatus.ATIVO]}
    })
    
    if active_contracts:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete item with active contracts"
        )
    
    await db.items.delete_one({"id": item_id})
    return {"message": "Item deleted successfully"}

# ============================================================================
# CONTRACT ROUTES
# ============================================================================

@api_router.get("/contracts", response_model=List[Contract])
async def get_contracts(
    current_user: User = Depends(get_current_user),
    status: Optional[ContractStatus] = None,
    skip: int = 0,
    limit: int = 100
):
    filter_query = {}
    
    # Filter by user role
    if current_user.tipo == UserType.LOCATARIO:
        filter_query["locatario_id"] = current_user.id
    elif current_user.tipo == UserType.LOCADOR:
        filter_query["locador_id"] = current_user.id
    # Admin can see all contracts
    
    if status:
        filter_query["status"] = status
    
    contracts = await db.contracts.find(filter_query).skip(skip).limit(limit).to_list(limit)
    return [Contract(**contract) for contract in contracts]

@api_router.post("/contracts", response_model=Contract)
async def create_contract(
    contract_data: ContractCreate,
    current_user: User = Depends(get_current_user)
):
    # Only locatarios can create contracts
    if current_user.tipo != UserType.LOCATARIO:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only locatarios can create contracts"
        )
    
    # Check if item exists and is available
    item_data = await db.items.find_one({"id": contract_data.item_id})
    if not item_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found"
        )
    
    item = Item(**item_data)
    if item.status != ItemStatus.DISPONIVEL:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Item is not available"
        )
    
    # Calculate total value
    days = (contract_data.data_fim - contract_data.data_inicio).days + 1
    valor_total = item.valor_diaria * days
    
    contract_dict = contract_data.dict()
    contract_dict.update({
        "locador_id": item.usuario_id,
        "locatario_id": current_user.id,
        "valor_total": valor_total
    })
    
    contract = Contract(**contract_dict)
    await db.contracts.insert_one(contract.dict())
    
    # Update item status to reserved
    await db.items.update_one(
        {"id": contract_data.item_id},
        {"$set": {"status": ItemStatus.RESERVADO}}
    )
    
    return contract

@api_router.put("/contracts/{contract_id}", response_model=Contract)
async def update_contract(
    contract_id: str,
    contract_update: ContractUpdate,
    current_user: User = Depends(get_current_user)
):
    # Check if contract exists
    existing_contract_data = await db.contracts.find_one({"id": contract_id})
    if not existing_contract_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Contract not found"
        )
    
    existing_contract = Contract(**existing_contract_data)
    
    # Only locador, locatario or admin can update
    if (current_user.tipo != UserType.ADMIN and 
        existing_contract.locador_id != current_user.id and 
        existing_contract.locatario_id != current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own contracts"
        )
    
    update_data = contract_update.dict(exclude_unset=True)
    if update_data:
        await db.contracts.update_one(
            {"id": contract_id},
            {"$set": update_data}
        )
        
        # If contract is completed or cancelled, update item status
        if "status" in update_data:
            if update_data["status"] in [ContractStatus.CONCLUIDO, ContractStatus.CANCELADO]:
                await db.items.update_one(
                    {"id": existing_contract.item_id},
                    {"$set": {"status": ItemStatus.DISPONIVEL}}
                )
            elif update_data["status"] == ContractStatus.ATIVO:
                await db.items.update_one(
                    {"id": existing_contract.item_id},
                    {"$set": {"status": ItemStatus.ALUGADO}}
                )
        
        updated_contract_data = await db.contracts.find_one({"id": contract_id})
        return Contract(**updated_contract_data)
    
    return existing_contract

# Include the router in the main app
from server_site_config import router as site_config_router
app.include_router(site_config_router, prefix="/api")
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
