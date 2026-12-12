from fastapi import APIRouter, Depends
from app.core.auth import require_user

router = APIRouter(prefix="/api/v1/ai", tags=["AI"])

@router.post("/{module}/analyze")
def request_analysis(module: str, user: dict = Depends(require_user)):
    allowed = {"dermatology", "hair", "body", "medical-image"}
    if module not in allowed:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Unknown AI module")
    # No model is bundled. Never fabricate findings.
    return {
        "status": "not_configured",
        "module": module,
        "job_id": None,
        "message": "No validated model is configured. No medical finding has been generated."
    }
