import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";


export interface UserReviewsCreateModel {
    UserId: uuid;
    ReviewType: string;
    OverallRating: number;
    FoodQualityRating: number;
    PackagingRating: number;
    ValueRating: number;
    ServiceRating: number;
    ReviewTitle: string;
    ReviewText: string;
VendorsId: uuid;
DeliveryPartnerId: uuid;
ProductsId: uuid;
OrderId: uuid;
}

export interface UserReviewsUpdateModel {
    UserId?: uuid;
    ReviewType?: string;
    OverallRating?: number;
    FoodQualityRating?: number;
    PackagingRating?: number;
    ValueRating?: number;
    ServiceRating?: number;
    ReviewTitle?: string;
    ReviewText?: string;
VendorsId?: uuid;
DeliveryPartnerId?: uuid;
ProductsId?: uuid;
OrderId?: uuid;
}

export interface UserReviewsResponseDto {
    id: uuid;
    UserId: uuid;
    ReviewType: string;
    OverallRating: number;
    FoodQualityRating: number;
    PackagingRating: number;
    ValueRating: number;
    ServiceRating: number;
    ReviewTitle: string;
    ReviewText: string;
VendorsId: uuid;
DeliveryPartnerId: uuid;
ProductsId: uuid;
OrderId: uuid;
}

export interface UserReviewsSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    ReviewType?: string;
    OverallRating?: number;
    FoodQualityRating?: number;
    PackagingRating?: number;
    ValueRating?: number;
    ServiceRating?: number;
    ReviewTitle?: string;
    ReviewText?: string;
vendorsId?: uuid;
deliveryPartnerId?: uuid;
productsId?: uuid;
orderId?: uuid;
}

export interface UserReviewsSearchResults extends BaseSearchResults {
        Items: UserReviewsResponseDto[];

}
