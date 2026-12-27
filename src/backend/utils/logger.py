from datetime import datetime, timezone

class Logger:

    @staticmethod
    def info(msg: str) -> None:
        timestamp = datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
        print(f'[{timestamp}] INFO: {msg}\n')

    @staticmethod
    def success(msg: str) -> None:
        timestamp = datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
        print(f'[{timestamp}] SUCCESS: {msg}\n')

    @staticmethod
    def error(msg: str) -> None:
        timestamp = datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
        print(f'[{timestamp}] ERROR: {msg}\n')
