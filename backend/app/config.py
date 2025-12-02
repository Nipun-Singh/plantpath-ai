import os
import yaml
from pathlib import Path
from pydantic import BaseModel
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Configuration management for PlantPath AI"""
    
    GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
    BASE_DIR = Path(__file__).parent
    
    @staticmethod
    def load_yaml(filename: str) -> Dict[str, Any]:
        """Load and parse YAML configuration file"""
        file_path = Config.BASE_DIR / filename
        with open(file_path, 'r') as file:
            return yaml.safe_load(file)
    
    @classmethod
    def get_agents_config(cls) -> Dict[str, Any]:
        """Load agents configuration"""
        return cls.load_yaml('agents.yaml')
    
    @classmethod
    def get_tasks_config(cls) -> Dict[str, Any]:
        """Load tasks configuration"""
        return cls.load_yaml('tasks.yaml')

