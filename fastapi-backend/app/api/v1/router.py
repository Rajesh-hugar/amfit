from fastapi import APIRouter
from app.api.v1.endpoints.health import health_check

router = APIRouter()

router.add_api_route("/health", health_check, methods=["GET"])