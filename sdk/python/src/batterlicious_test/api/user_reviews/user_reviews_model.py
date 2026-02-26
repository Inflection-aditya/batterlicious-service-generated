
from dataclasses import dataclass, field
from typing import Optional, Dict

@dataclass
class UserReviewsCreateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewType: str = field(metadata={"min_length": 0, "max_length": 64})
    OverallRating: str = field(metadata={"min_length": 0, "max_length": 64})
    FoodQualityRating: str = field(metadata={"min_length": 0, "max_length": 64})
    PackagingRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ValueRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ServiceRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewTitle: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewText: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserReviewsUpdateModel:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewType: str = field(metadata={"min_length": 0, "max_length": 64})
    OverallRating: str = field(metadata={"min_length": 0, "max_length": 64})
    FoodQualityRating: str = field(metadata={"min_length": 0, "max_length": 64})
    PackagingRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ValueRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ServiceRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewTitle: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewText: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class UserReviewsSearchParams:
    UserId: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewType: str = field(metadata={"min_length": 0, "max_length": 64})
    OverallRating: str = field(metadata={"min_length": 0, "max_length": 64})
    FoodQualityRating: str = field(metadata={"min_length": 0, "max_length": 64})
    PackagingRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ValueRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ServiceRating: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewTitle: str = field(metadata={"min_length": 0, "max_length": 64})
    ReviewText: str = field(metadata={"min_length": 0, "max_length": 64})


@dataclass
class ApiResponse:
    Data: Dict
    Message: Optional[str] = field(default=None, metadata={"min_length": 2, "max_length": 500})
    Success: Optional[bool] = None
