from pydantic import BaseModel


class UploadRequest(BaseModel):
    parent_type: str
    

