# AI services

This directory contains integration boundaries, not trained medical models.

- `deepderm/`: dermatology model adapter
- `hair_analysis/`: hair/scalp adapter
- `body_assessment/`: visual documentation adapter
- `alzmind/`: medical imaging adapter
- `sentis/`: orchestration interface

Each adapter must return `not_configured` until a validated model is installed, versioned, evaluated and approved for the intended research workflow. Never generate placeholder diagnoses.
