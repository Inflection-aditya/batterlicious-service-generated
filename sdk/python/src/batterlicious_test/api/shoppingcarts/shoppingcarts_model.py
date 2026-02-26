
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class ShoppingcartCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    UnitPrice: str = field(metadata={"min_length": 0, "max_length": 64})
    SpecialInstructions: str = field(metadata={"min_length": 0, "max_length": 64})
    AddedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ShoppingcartUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    UnitPrice: str = field(metadata={"min_length": 0, "max_length": 64})
    SpecialInstructions: str = field(metadata={"min_length": 0, "max_length": 64})
    AddedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ShoppingcartSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    UnitPrice: str = field(metadata={"min_length": 0, "max_length": 64})
    SpecialInstructions: str = field(metadata={"min_length": 0, "max_length": 64})
    AddedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
