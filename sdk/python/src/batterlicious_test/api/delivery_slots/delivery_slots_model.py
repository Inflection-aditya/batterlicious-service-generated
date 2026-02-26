
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class DeliverySlotsCreateModel:
    SlotDate: str = field(metadata={"min_length": 0, "max_length": 64})
    StartTime: str = field(metadata={"min_length": 0, "max_length": 64})
    EndTime: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    CurrentOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    SlotName: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliverySlotsUpdateModel:
    SlotDate: str = field(metadata={"min_length": 0, "max_length": 64})
    StartTime: str = field(metadata={"min_length": 0, "max_length": 64})
    EndTime: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    CurrentOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    SlotName: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliverySlotsSearchParams:
    SlotDate: str = field(metadata={"min_length": 0, "max_length": 64})
    StartTime: str = field(metadata={"min_length": 0, "max_length": 64})
    EndTime: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    CurrentOrders: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    SlotName: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
