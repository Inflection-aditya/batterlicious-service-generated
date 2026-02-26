
export enum DiscountType {
        Percentage = 'Percentage',
    FlatAmount = 'FlatAmount',
    FreeShipping = 'FreeShipping',

}

export const DiscountTypeList: DiscountType[] = [
    DiscountType.Percentage,
    DiscountType.FlatAmount,
    DiscountType.FreeShipping,
];
