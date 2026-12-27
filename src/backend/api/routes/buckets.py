from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from src.backend.data.storage.metadata import Database

router = APIRouter(tags=['Buckets'])


@router.post('/bucket/{user_id}', status_code=status.HTTP_201_CREATED)
def create_bucket(
    user_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/buckets/{user_id}')
def get_buckets(
    user_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/bucket/{bucket_id}')
def get_bucket(
    bucket_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.put('/bucket/{bucket_id}')
def update_bucket(
    bucket_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete('/bucket/{bucket_id}')
def delete_bucket(
    bucket_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))