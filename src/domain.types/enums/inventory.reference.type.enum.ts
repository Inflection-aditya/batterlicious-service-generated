
export enum InventoryReferenceType {
        Order = 'Order',
    Manual = 'Manual',
    Return = 'Return',
    Purchase = 'Purchase',
    Damage = 'Damage',

}

export const InventoryReferenceTypeList: InventoryReferenceType[] = [
    InventoryReferenceType.Order,
    InventoryReferenceType.Manual,
    InventoryReferenceType.Return,
    InventoryReferenceType.Purchase,
    InventoryReferenceType.Damage,
];
