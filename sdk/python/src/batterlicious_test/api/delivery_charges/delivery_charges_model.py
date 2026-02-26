
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class DeliveryChargesCreateModel:
    ServiceType: str = field(metadata={"min_length": 0, "max_length": 64})
    MinDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    BaseCharge: str = field(metadata={"min_length": 0, "max_length": 64})
    PerKmCharge: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliveryChargesUpdateModel:
    ServiceType: str = field(metadata={"min_length": 0, "max_length": 64})
    MinDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    BaseCharge: str = field(metadata={"min_length": 0, "max_length": 64})
    PerKmCharge: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliveryChargesSearchParams:
    ServiceType: str = field(metadata={"min_length": 0, "max_length": 64})
    MinDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDistance: str = field(metadata={"min_length": 0, "max_length": 64})
    BaseCharge: str = field(metadata={"min_length": 0, "max_length": 64})
    PerKmCharge: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
