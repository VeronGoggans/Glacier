from src.backend.data.enums.container_type import ContainerType


class FolderService:

    def create(self, user_id: str, parent_id: str, parent_type: ContainerType, name: str):
        ...


    def get_by_id(self, user_id: str, folder_id: str):
        ...


    def get_all(self, user_id: str, bucket_id: str):
        ...


    def update(self, user_id: str, folder_id: str, name: str):
        ...


    def move(self, user_id: str, folder_id: str, parent_id: str, parent_type: ContainerType):
        ...


    def delete(self, user_id: str, folder_id: str):
        ...


folder_service = FolderService()
