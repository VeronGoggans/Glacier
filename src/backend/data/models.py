from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.orm import relationship, backref
from sqlalchemy.ext.declarative import declarative_base

from src.backend.data.enums.bucket_type import BucketType



Base = declarative_base()


class User(Base):
    __tablename__ = 'users'

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    password = Column(String, nullable=True)
    object_type = Column(String, nullable=False, default='user')

    buckets = relationship("Bucket", backref="user", passive_deletes=True)


class Bucket(Base):
    __tablename__ = 'buckets'

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    size = Column(String, nullable=False)
    quota = Column(String, nullable=False)
    type = Column(String, nullable=False, default=BucketType.DOCUMENTS.value)
    object_type = Column(String, nullable=False, default='bucket')
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=True)

    folders = relationship("Folder", backref="bucket", passive_deletes=True)
    objects = relationship("Object", backref="bucket", passive_deletes=True)


class Folder(Base):
    __tablename__ = 'folders'

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    object_type = Column(String, nullable=False, default='folder')    
    parent_id = Column(String, ForeignKey('folders.id', ondelete='CASCADE'), nullable=True)
    bucket_id = Column(String, ForeignKey('buckets.id', ondelete='CASCADE'), nullable=True)

    subfolders = relationship("Folder", backref=backref("parent_folder", remote_side=[id]), passive_deletes=True)
    objects = relationship("Object", backref="folder", passive_deletes=True)


class Object(Base):
    __tablename__ = 'objects'

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    path = Column(String, nullable=False)
    size = Column(String, nullable=False)
    content_type = Column(String, nullable=False)
    object_type = Column(String, nullable=False, default='object')
    created_date = Column(String, nullable=False)
    folder_id = Column(String, ForeignKey('folders.id', ondelete='CASCADE'), nullable=True)
