from fastapi import APIRouter
from app.api.v1.endpoints.health import health_check
from app.api.v1.endpoints.bmi import router as bmi_router

router = APIRouter()

router.add_api_route("/health", health_check, methods=["GET"])
router.include_router(bmi_router, prefix="/bmi", tags=["bmi"])