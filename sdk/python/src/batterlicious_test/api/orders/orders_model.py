
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class OrderCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderNumber: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryAddressId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryCharges: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    TaxAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    SubTotal: str = field(metadata={"min_length": 0, "max_length": 64})
    EstimateddeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    ActualDeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    CancellationReason: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderNumber: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryAddressId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryCharges: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    TaxAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    SubTotal: str = field(metadata={"min_length": 0, "max_length": 64})
    EstimateddeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    ActualDeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    CancellationReason: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OrderSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderNumber: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryAddressId: str = field(metadata={"min_length": 0, "max_length": 64})
    OrderStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    DeliveryCharges: str = field(metadata={"min_length": 0, "max_length": 64})
    TotalAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentStatus: str = field(metadata={"min_length": 0, "max_length": 64})
    TaxAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    DiscountAmount: str = field(metadata={"min_length": 0, "max_length": 64})
    SubTotal: str = field(metadata={"min_length": 0, "max_length": 64})
    EstimateddeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    ActualDeliveryTime: str = field(metadata={"min_length": 0, "max_length": 64})
    CancellationReason: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
