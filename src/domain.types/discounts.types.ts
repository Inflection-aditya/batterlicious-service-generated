import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { DiscountType } from './enums/discount.type.enum';


export interface DiscountsCreateModel {
    DiscountName: string;
    DiscountType: DiscountType;
    DiscountValue: number;
    MaxDiscountAmount: number;
    MinPurchaseAmount: number;
    ApplicableTo: string;
    CounponCode: string;
    UsageLimit: number;
    ValidFrom: Date;
    ValidTo: string;
ProductCategoriesId: uuid;
ProductsId: uuid;
VendorsId: uuid;
}

export interface DiscountsUpdateModel {
    DiscountName?: string;
    DiscountType?: DiscountType;
    DiscountValue?: number;
    MaxDiscountAmount?: number;
    MinPurchaseAmount?: number;
    ApplicableTo?: string;
    CounponCode?: string;
    UsageLimit?: number;
    ValidFrom?: Date;
    ValidTo?: string;
ProductCategoriesId?: uuid;
ProductsId?: uuid;
VendorsId?: uuid;
}

export interface DiscountsResponseDto {
    id: uuid;
    DiscountName: string;
    DiscountType: DiscountType;
    DiscountValue: number;
    MaxDiscountAmount: number;
    MinPurchaseAmount: number;
    ApplicableTo: string;
    CounponCode: string;
    UsageLimit: number;
    ValidFrom: Date;
    ValidTo: string;
ProductCategoriesId: uuid;
ProductsId: uuid;
VendorsId: uuid;
}

export interface DiscountsSearchFilters extends BaseSearchFilters {
    DiscountName?: string;
    DiscountType?: DiscountType;
    DiscountValue?: number;
    MaxDiscountAmount?: number;
    MinPurchaseAmount?: number;
    ApplicableTo?: string;
    CounponCode?: string;
    UsageLimit?: number;
    ValidFrom?: Date;
    ValidTo?: string;
productCategoriesId?: uuid;
productsId?: uuid;
vendorsId?: uuid;
}

export interface DiscountsSearchResults extends BaseSearchResults {
        Items: DiscountsResponseDto[];

}
