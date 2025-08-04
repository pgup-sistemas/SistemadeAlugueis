from fastapi import APIRouter, HTTPException, Depends, status
from typing import Optional
from site_config import SiteConfigModel
from models import User
from server import get_current_user, UserType

from motor.motor_asyncio import AsyncIOMotorDatabase
from fastapi import Request

router = APIRouter()

SITE_CONFIG_COLLECTION = "site_config"

async def get_site_config_from_db(db: AsyncIOMotorDatabase) -> Optional[dict]:
    doc = await db[SITE_CONFIG_COLLECTION].find_one({})
    return doc

@router.get("/site-config", response_model=SiteConfigModel)
async def get_site_config(request: Request):
    db = request.app.state.mongodb
    config = await get_site_config_from_db(db)
    if not config:
        raise HTTPException(status_code=404, detail="Configuração institucional não encontrada")
    return config

@router.put("/site-config", response_model=SiteConfigModel)
async def update_site_config(
    data: SiteConfigModel,
    request: Request,
    current_user: User = Depends(get_current_user)
):
    if current_user.tipo != UserType.ADMIN:
        raise HTTPException(status_code=403, detail="Apenas admin pode atualizar a configuração institucional")
    db = request.app.state.mongodb
    await db[SITE_CONFIG_COLLECTION].delete_many({})  # Garante que só exista 1
    await db[SITE_CONFIG_COLLECTION].insert_one(data.dict())
    return data
