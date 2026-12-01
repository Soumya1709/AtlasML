import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.upload import router as upload_router
from backend.api.pipeline import router as pipeline_router
from backend.api.experiment import router as experiment_router
from backend.api.health import router as health_router


app = FastAPI(
    title="AtlasML",
    description="Autonomous Machine Learning Research Scientist",
    version="1.0.0"
)

origins = [
    o.strip().rstrip("/")
    for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(upload_router)
app.include_router(experiment_router)
app.include_router(pipeline_router)
app.include_router(health_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AtlasML"
    }