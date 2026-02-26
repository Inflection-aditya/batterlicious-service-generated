
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class UserSubscriptionCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    StartDate: str = field(metadata={"min_length": 0, "max_length": 64})
    EndDate: str = field(metadata={"min_length": 0, "max_length": 64})
    SubscriptionName: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserSubscriptionUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    StartDate: str = field(metadata={"min_length": 0, "max_length": 64})
    EndDate: str = field(metadata={"min_length": 0, "max_length": 64})
    SubscriptionName: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserSubscriptionSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    Status: str = field(metadata={"min_length": 0, "max_length": 64})
    StartDate: str = field(metadata={"min_length": 0, "max_length": 64})
    EndDate: str = field(metadata={"min_length": 0, "max_length": 64})
    SubscriptionName: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
