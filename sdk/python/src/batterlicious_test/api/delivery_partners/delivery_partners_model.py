
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class DeliveryPartnerCreateModel:
    PartnerName: str = field(metadata={"min_length": 0, "max_length": 64})
    PartnerType: str = field(metadata={"min_length": 0, "max_length": 64})
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Email: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleType: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleNo: str = field(metadata={"min_length": 0, "max_length": 64})
    LicenseNo: str = field(metadata={"min_length": 0, "max_length": 64})
    CoverageAreas: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliveryPartnerUpdateModel:
    PartnerName: str = field(metadata={"min_length": 0, "max_length": 64})
    PartnerType: str = field(metadata={"min_length": 0, "max_length": 64})
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Email: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleType: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleNo: str = field(metadata={"min_length": 0, "max_length": 64})
    LicenseNo: str = field(metadata={"min_length": 0, "max_length": 64})
    CoverageAreas: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class DeliveryPartnerSearchParams:
    PartnerName: str = field(metadata={"min_length": 0, "max_length": 64})
    PartnerType: str = field(metadata={"min_length": 0, "max_length": 64})
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Email: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleType: str = field(metadata={"min_length": 0, "max_length": 64})
    VehicleNo: str = field(metadata={"min_length": 0, "max_length": 64})
    LicenseNo: str = field(metadata={"min_length": 0, "max_length": 64})
    CoverageAreas: str = field(metadata={"min_length": 0, "max_length": 64})
    Rating: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
