
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class OtpVerificationCreateModel:
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Otp: str = field(metadata={"min_length": 0, "max_length": 64})
    Purpose: str = field(metadata={"min_length": 0, "max_length": 64})
    IsVerified: str = field(metadata={"min_length": 0, "max_length": 64})
    Attempts: str = field(metadata={"min_length": 0, "max_length": 64})
    ExpiresAt: str = field(metadata={"min_length": 0, "max_length": 64})
    VerifiedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OtpVerificationUpdateModel:
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Otp: str = field(metadata={"min_length": 0, "max_length": 64})
    Purpose: str = field(metadata={"min_length": 0, "max_length": 64})
    IsVerified: str = field(metadata={"min_length": 0, "max_length": 64})
    Attempts: str = field(metadata={"min_length": 0, "max_length": 64})
    ExpiresAt: str = field(metadata={"min_length": 0, "max_length": 64})
    VerifiedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class OtpVerificationSearchParams:
    Phone: str = field(metadata={"min_length": 0, "max_length": 64})
    Otp: str = field(metadata={"min_length": 0, "max_length": 64})
    Purpose: str = field(metadata={"min_length": 0, "max_length": 64})
    IsVerified: str = field(metadata={"min_length": 0, "max_length": 64})
    Attempts: str = field(metadata={"min_length": 0, "max_length": 64})
    ExpiresAt: str = field(metadata={"min_length": 0, "max_length": 64})
    VerifiedAt: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
