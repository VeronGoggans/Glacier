from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from src.backend.data.storage.metadata import Database

router = APIRouter(tags=['Objects'])


router.post('/object', status_code=status.HTTP_201_CREATED)
def upload_object(metadata: Session = Depends(Database.get_connection)):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/objects/{bucket_id}')
def get_objects(
    bucket_id: str, 
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/object/{object_id}')
def get_object(
    object_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete('/object/{object_id}')
def delete_object(
    object_id: str, 
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
