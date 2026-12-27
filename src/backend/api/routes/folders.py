from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from src.backend.data.storage.metadata import Database

router = APIRouter(tags=['Folders'])


@router.post('/folder', status_code=status.HTTP_201_CREATED)
def create_folder(metadata: Session = Depends(Database.get_connection)):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/folders')
def get_folders(metadata: Session = Depends(Database.get_connection)):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get('/folder/{folder_id}')
def get_folder(
    folder_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.put('/folder/{folder_id}')
def update_folder(
    folder_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete('/folder/{folder_id}')
def delete_folder(
    folder_id: str,
    metadata: Session = Depends(Database.get_connection)
):
    try:
        pass
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))