
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class DiscountsCreateModel:
    DiscountName: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountType: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountValue: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    MinPurchaseAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    ApplicableTo: str = field(metadata={"min_length": 0, "max_length": 64})
    CounponCode: str = field(metadata={"min_length": 0, "max_length": 64})
    UsageLimit: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidFrom: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidTo: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DiscountsUpdateModel:
    DiscountName: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountType: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountValue: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    MinPurchaseAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    ApplicableTo: str = field(metadata={"min_length": 0, "max_length": 64})
    CounponCode: str = field(metadata={"min_length": 0, "max_length": 64})
    UsageLimit: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidFrom: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidTo: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DiscountsSearchParams:
    DiscountName: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountType: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountValue: str = field(metadata={"min_length": 0, "max_length": 64})
    MaxDiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    MinPurchaseAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    ApplicableTo: str = field(metadata={"min_length": 0, "max_length": 64})
    CounponCode: str = field(metadata={"min_length": 0, "max_length": 64})
    UsageLimit: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidFrom: str = field(metadata={"min_length": 0, "max_length": 64})
    ValidTo: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
