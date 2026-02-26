
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class OrderDeliverySlotsCreateModel:
    BookedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderDeliverySlotsUpdateModel:
    BookedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderDeliverySlotsSearchParams:
    BookedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
