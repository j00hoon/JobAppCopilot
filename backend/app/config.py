from pathlib import Path
import os

from pydantic import BaseModel


class AppConfig(BaseModel):
    data_dir: Path


def get_config() -> AppConfig:
    project_root = Path(__file__).resolve().parents[2]
    configured_data_dir = os.getenv("JOB_APP_DATA_DIR")
    data_dir = Path(configured_data_dir) if configured_data_dir else project_root / "data"
    return AppConfig(data_dir=data_dir)
