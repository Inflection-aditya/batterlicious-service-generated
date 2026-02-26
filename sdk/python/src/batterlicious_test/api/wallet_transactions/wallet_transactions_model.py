
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class WalletTransactionsCreateModel:
    TransactionType: str = field(metadata={"min_length": 0, "max_length": 64})
    Amount: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceOrderId: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    TransactionStatus: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class WalletTransactionsUpdateModel:
    TransactionType: str = field(metadata={"min_length": 0, "max_length": 64})
    Amount: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceOrderId: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    TransactionStatus: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class WalletTransactionsSearchParams:
    TransactionType: str = field(metadata={"min_length": 0, "max_length": 64})
    Amount: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    ReferenceOrderId: str = field(metadata={"min_length": 0, "max_length": 64})
    PaymentMethod: str = field(metadata={"min_length": 0, "max_length": 64})
    TransactionStatus: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
