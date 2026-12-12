from fastapi import Header, HTTPException
from jose import jwt, JWTError
from app.core.config import settings

async def require_user(authorization: str | None = Header(default=None)) -> dict:
    \"\"\"Verify a Supabase access token.

    For production, prefer Supabase JWKS verification with key rotation support.
    This HS256 implementation is only valid when the project uses the matching
    legacy JWT secret and algorithm. Configure and test this against your project.
    \"\"\"
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    token = authorization.split(" ", 1)[1]
    if not settings.supabase_jwt_secret:
        raise HTTPException(status_code=503, detail="JWT verification is not configured")
    try:
        claims = jwt.decode(token, settings.supabase_jwt_secret, algorithms=["HS256"], options={"verify_aud": False})
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired access token")
    if not claims.get("sub"):
        raise HTTPException(status_code=401, detail="Token has no user subject")
    return {"id": claims["sub"], "email": claims.get("email"), "claims": claims}
