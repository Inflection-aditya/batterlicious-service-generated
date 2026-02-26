
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class VendorsCreateModel:
    BusinessName: str = field(metadata={"min_length": 0, "max_length": 64})
    BusinessType: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    Logo: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactPhone: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactEmail: str = field(metadata={"min_length": 0, "max_length": 64})
    OpeningHours: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class VendorsUpdateModel:
    BusinessName: str = field(metadata={"min_length": 0, "max_length": 64})
    BusinessType: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    Logo: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactPhone: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactEmail: str = field(metadata={"min_length": 0, "max_length": 64})
    OpeningHours: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class VendorsSearchParams:
    BusinessName: str = field(metadata={"min_length": 0, "max_length": 64})
    BusinessType: str = field(metadata={"min_length": 0, "max_length": 64})
    Description: str = field(metadata={"min_length": 0, "max_length": 64})
    Logo: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactPhone: str = field(metadata={"min_length": 0, "max_length": 64})
    ContactEmail: str = field(metadata={"min_length": 0, "max_length": 64})
    OpeningHours: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
