def analyze(image_path: str) -> dict:
    return {
        "status": "not_configured",
        "model_name": None,
        "model_version": None,
        "observations": None,
        "message": "No validated DEEPDERM model is configured; no medical finding was generated."
    }
