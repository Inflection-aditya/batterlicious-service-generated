
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class PaymentMethodsCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodType: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodName: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefualt: str = field(metadata={"min_length": 0, "max_length": 64})
    IsActive: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class PaymentMethodsUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodType: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodName: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefualt: str = field(metadata={"min_length": 0, "max_length": 64})
    IsActive: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class PaymentMethodsSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodType: str = field(metadata={"min_length": 0, "max_length": 64})
    MethodName: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefualt: str = field(metadata={"min_length": 0, "max_length": 64})
    IsActive: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
