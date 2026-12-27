from fastapi import UploadFile

from src.backend.data.enums.container_type import ContainerType


class ObjectService:

    def upload(self, user_id: str, parent_id: str, parent_type: ContainerType, objects: list[UploadFile]):
        ...


    def get_by_id(self, user_id: str, object_id: str):
        ...


    def get_all(self, user_id: str, parent_id: str, parent_type: ContainerType):
        ...


    def move(self, user_id: str, object_id: str, parent_id: str, parent_type: ContainerType):
        ...


    def delete(self, user_id: str, object_id: str):
        ...


object_service = ObjectService()
