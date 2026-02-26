
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class ProductsCreateModel:
    ProductName: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductDescription: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductImage: str = field(metadata={"min_length": 0, "max_length": 64})
    Price: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductType: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    Weight: str = field(metadata={"min_length": 0, "max_length": 64})
    FinalPrice: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ProductsUpdateModel:
    ProductName: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductDescription: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductImage: str = field(metadata={"min_length": 0, "max_length": 64})
    Price: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductType: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    Weight: str = field(metadata={"min_length": 0, "max_length": 64})
    FinalPrice: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ProductsSearchParams:
    ProductName: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductDescription: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductImage: str = field(metadata={"min_length": 0, "max_length": 64})
    Price: str = field(metadata={"min_length": 0, "max_length": 64})
    IsAvailable: str = field(metadata={"min_length": 0, "max_length": 64})
    ProductType: str = field(metadata={"min_length": 0, "max_length": 64})
    Quantity: str = field(metadata={"min_length": 0, "max_length": 64})
    Weight: str = field(metadata={"min_length": 0, "max_length": 64})
    FinalPrice: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
