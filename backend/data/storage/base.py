from abc import ABC, abstractmethod


class Storage(ABC):
    @abstractmethod
    def read(self, object_id: str):
        pass

    @abstractmethod
    def write(self, object_id: str, data: bytes):
        pass

    @abstractmethod
    def batch_read(self, object_ids: list[str]):
        pass

    @abstractmethod
    def batch_write(self, objects: dict[str, bytes]):
        pass
