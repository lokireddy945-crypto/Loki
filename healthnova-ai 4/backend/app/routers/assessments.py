from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from app.core.auth import require_user
from app.database import get_db
from app.models import Assessment
from app.schemas import AssessmentCreate

router = APIRouter(prefix="/api/v1/assessments", tags=["assessments"])

@router.post("")
def create_assessment(payload: AssessmentCreate, user: dict = Depends(require_user), db: Session = Depends(get_db)):
    row = Assessment(
        patient_id=UUID(user["id"]),
        assessment_type=payload.assessment_type,
        body_region=payload.body_region,
        symptoms=payload.symptoms,
        status="submitted",
        metadata_json={"upload_ids": [str(x) for x in payload.upload_ids]},
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"id": str(row.id), "status": row.status, "message": "Assessment saved"}

@router.get("")
def list_assessments(user: dict = Depends(require_user), db: Session = Depends(get_db)):
    rows = db.query(Assessment).filter(Assessment.patient_id == UUID(user["id"])).order_by(Assessment.created_at.desc()).limit(100).all()
    return [{"id": str(r.id), "assessment_type": r.assessment_type, "body_region": r.body_region, "status": r.status, "created_at": r.created_at.isoformat()} for r in rows]

@router.get("/{assessment_id}")
def get_assessment(assessment_id: UUID, user: dict = Depends(require_user), db: Session = Depends(get_db)):
    row = db.query(Assessment).filter(Assessment.id == assessment_id, Assessment.patient_id == UUID(user["id"])).first()
    if not row:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return {"id": str(row.id), "assessment_type": row.assessment_type, "body_region": row.body_region, "symptoms": row.symptoms, "status": row.status}
