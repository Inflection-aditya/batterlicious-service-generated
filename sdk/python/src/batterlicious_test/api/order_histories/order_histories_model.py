
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class OrderHistoryCreateModel:
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    PreviousStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    StatusNote: str = field(metadata={"min_length": 0, "max_length": 64})
    UpdatedBy: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderHistoryUpdateModel:
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    PreviousStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    StatusNote: str = field(metadata={"min_length": 0, "max_length": 64})
    UpdatedBy: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderHistorySearchParams:
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    PreviousStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    StatusNote: str = field(metadata={"min_length": 0, "max_length": 64})
    UpdatedBy: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
