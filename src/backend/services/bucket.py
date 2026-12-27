from src.backend.data.enums.bucket_type import BucketType
from src.backend.data.enums.bucket_quota import BucketQuota


class BucketService:

    def create(self, user_id: str, name: str, type: BucketType, quota: BucketQuota):
        ...


    def get_by_id(self, user_id: str, bucket_id: str):
        ...


    def get_all(self, user_id: str):
        ...


    def update(self, user_id: str, bucket_id: str, name: str, type: BucketType, quota: BucketQuota):
        ...


    def delete(self, user_id: str, bucket_id: str):
        ...


bucket_service = BucketService()
