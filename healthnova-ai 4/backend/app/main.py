from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers.assessments import router as assessments_router
from app.routers.ai import router as ai_router
from app.core.auth import require_user
from fastapi import Depends

app = FastAPI(title=settings.app_name, version="0.1.0", description="HealthNova AI research platform API")

origins = [x.strip() for x in settings.cors_origins.split(",") if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["GET","POST","PUT","PATCH","DELETE"], allow_headers=["Authorization","Content-Type"])

@app.get("/health")
def health():
    return {"status": "ok", "environment": settings.app_env}

@app.get("/api/v1/auth/me")
def me(user: dict = Depends(require_user)):
    return {"id": user["id"], "email": user["email"]}

app.include_router(assessments_router)
app.include_router(ai_router)
