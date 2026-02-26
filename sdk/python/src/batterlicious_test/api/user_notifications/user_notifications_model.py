
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class UserNotificationCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    NotificationType: str = field(metadata={"min_length": 0, "max_length": 64})
    Title: str = field(metadata={"min_length": 0, "max_length": 64})
    Message: str = field(metadata={"min_length": 0, "max_length": 64})
    IsRead: str = field(metadata={"min_length": 0, "max_length": 64})
    IsPushSent: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserNotificationUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    NotificationType: str = field(metadata={"min_length": 0, "max_length": 64})
    Title: str = field(metadata={"min_length": 0, "max_length": 64})
    Message: str = field(metadata={"min_length": 0, "max_length": 64})
    IsRead: str = field(metadata={"min_length": 0, "max_length": 64})
    IsPushSent: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserNotificationSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    NotificationType: str = field(metadata={"min_length": 0, "max_length": 64})
    Title: str = field(metadata={"min_length": 0, "max_length": 64})
    Message: str = field(metadata={"min_length": 0, "max_length": 64})
    IsRead: str = field(metadata={"min_length": 0, "max_length": 64})
    IsPushSent: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
