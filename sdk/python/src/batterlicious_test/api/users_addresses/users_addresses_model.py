
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class UsersAddressCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressType: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine1: str = field(metadata={"min_length": 0, "max_length": 64})
    City: str = field(metadata={"min_length": 0, "max_length": 64})
    PostalCode: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefault: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine2: str = field(metadata={"min_length": 0, "max_length": 64})
    State: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UsersAddressUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressType: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine1: str = field(metadata={"min_length": 0, "max_length": 64})
    City: str = field(metadata={"min_length": 0, "max_length": 64})
    PostalCode: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefault: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine2: str = field(metadata={"min_length": 0, "max_length": 64})
    State: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UsersAddressSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressType: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine1: str = field(metadata={"min_length": 0, "max_length": 64})
    City: str = field(metadata={"min_length": 0, "max_length": 64})
    PostalCode: str = field(metadata={"min_length": 0, "max_length": 64})
    IsDefault: str = field(metadata={"min_length": 0, "max_length": 64})
    AddressLine2: str = field(metadata={"min_length": 0, "max_length": 64})
    State: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
