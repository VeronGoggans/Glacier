from src.backend.data.storage.base import Storage


class LocalStorage(Storage):

    def read(self, object_id: str):
        pass

    def write(self, object_id: str, data: bytes):
        pass

    def batch_read(self, object_ids: list[str]):
        pass

    def batch_write(self, objects: dict[str, bytes]):
        pass
