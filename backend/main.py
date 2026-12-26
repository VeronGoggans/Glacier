from fastapi import FastAPI

from backend.api.routes import objects, folders, buckets


app = FastAPI(title="Glacier")

app.include_router(objects.router)
app.include_router(folders.router)
app.include_router(buckets.router)