
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class UserWalletsCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Balance: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserWalletsUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Balance: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserWalletsSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Balance: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
