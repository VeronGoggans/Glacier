from sqlalchemy import create_engine, text, event
from sqlalchemy.orm import sessionmaker
from typing import TypeVar

from src.backend.utils.constants import GLACIER_METADATA_DATABASE_PATH
from src.backend.utils.logger import Logger



T = TypeVar("T")

class Database:
    SQLALCHEMY_DATABASE_URL = f"sqlite:///{GLACIER_METADATA_DATABASE_PATH}"
    engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
    SessionLocal = sessionmaker(
        autocommit=False, 
        autoflush=False, 
        bind=engine,
        expire_on_commit=False
    )


    # Needed to enable foreign key constraints in SQLite
    @event.listens_for(engine, "connect")
    def enable_foreign_keys(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON;")
        cursor.close()


    @staticmethod
    def get_connection():
        db = Database.SessionLocal()
        try:
            yield db  
        except Exception:
            db.rollback()  
            raise
        finally:
            db.close()


    @staticmethod
    def set_wal_mode() -> None:
        try:
            with Database.engine.connect() as connection:
                # PRAGMA statements for performance
                connection.execute(text("PRAGMA journal_mode=WAL;"))
                connection.execute(text("PRAGMA synchronous=NORMAL;"))                
                connection.commit()
        except Exception as e:
            Logger.error(f'Glacier metadata database error: {e}')
