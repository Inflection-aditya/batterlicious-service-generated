
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class InventoryCreateModel:
    ChangeType: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityChange: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityBefore: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityAfter: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceType: str = field(metadata={"min_length": 0, "max_length": 64})
    Notes: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class InventoryUpdateModel:
    ChangeType: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityChange: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityBefore: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityAfter: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceType: str = field(metadata={"min_length": 0, "max_length": 64})
    Notes: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class InventorySearchParams:
    ChangeType: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityChange: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityBefore: str = field(metadata={"min_length": 0, "max_length": 64})
    QuantityAfter: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceType: str = field(metadata={"min_length": 0, "max_length": 64})
    Notes: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
