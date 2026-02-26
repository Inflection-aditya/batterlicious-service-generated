
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class UserReviewsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    ReviewType: string;
    @IsNumber()
    OverallRating: number;
    @IsNumber()
    FoodQualityRating: number;
    @IsNumber()
    PackagingRating: number;
    @IsNumber()
    ValueRating: number;
    @IsNumber()
    ServiceRating: number;
    @IsString()
    ReviewTitle: string;
    @IsString()
    ReviewText: string;

}

export class UserReviewsUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    ReviewType?: string;
    @IsOptional()
    @IsNumber()
    OverallRating?: number;
    @IsOptional()
    @IsNumber()
    FoodQualityRating?: number;
    @IsOptional()
    @IsNumber()
    PackagingRating?: number;
    @IsOptional()
    @IsNumber()
    ValueRating?: number;
    @IsOptional()
    @IsNumber()
    ServiceRating?: number;
    @IsOptional()
    @IsString()
    ReviewTitle?: string;
    @IsOptional()
    @IsString()
    ReviewText?: string;

}

export class UserReviewsSearchParams {
    @IsString()
    name: string;
}

export class ApiResponse<T> {
    Data: T;

    @IsOptional()
    @IsString()
    Message?: string;

    @IsOptional()
    @IsBoolean()
    Success?: boolean;
}
