
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class DiscountUsageCreateModel:
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    UsedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DiscountUsageUpdateModel:
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    UsedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DiscountUsageSearchParams:
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    UsedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
