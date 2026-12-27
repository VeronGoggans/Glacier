from fastapi import FastAPI

from src.backend.api.routes import objects
from src.backend.api.routes import buckets, folders


app = FastAPI(title="Glacier")

app.include_router(objects.router)
app.include_router(folders.router)
app.include_router(buckets.router)