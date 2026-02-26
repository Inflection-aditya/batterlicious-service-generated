
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class ProductVariantsCreateModel:
    VariantName: str = field(metadata={"min_length": 0, "max_length": 64})
    VariantType: str = field(metadata={"min_length": 0, "max_length": 64})
    PriceAdjustments: str = field(metadata={"min_length": 0, "max_length": 64})
    StockQuantity: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ProductVariantsUpdateModel:
    VariantName: str = field(metadata={"min_length": 0, "max_length": 64})
    VariantType: str = field(metadata={"min_length": 0, "max_length": 64})
    PriceAdjustments: str = field(metadata={"min_length": 0, "max_length": 64})
    StockQuantity: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ProductVariantsSearchParams:
    VariantName: str = field(metadata={"min_length": 0, "max_length": 64})
    VariantType: str = field(metadata={"min_length": 0, "max_length": 64})
    PriceAdjustments: str = field(metadata={"min_length": 0, "max_length": 64})
    StockQuantity: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
