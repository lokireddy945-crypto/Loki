from pydantic import BaseModel, Field
from typing import Literal
from uuid import UUID

AssessmentType = Literal["skin", "hair", "body", "medical_image"]

class AssessmentCreate(BaseModel):
    assessment_type: AssessmentType
    body_region: str | None = Field(default=None, max_length=80)
    symptoms: str | None = Field(default=None, max_length=5000)
    upload_ids: list[UUID] = []

class AssessmentRead(BaseModel):
    id: UUID
    assessment_type: str
    body_region: str | None
    symptoms: str | None
    status: str
