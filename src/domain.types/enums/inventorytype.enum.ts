
export enum Inventorytype {
        StockIn = 'StockIn',
    StockOut = 'StockOut',
    Adjustment = 'Adjustment',
    Return = 'Return',
    Damage = 'Damage',

}

export const InventorytypeList: Inventorytype[] = [
    Inventorytype.StockIn,
    Inventorytype.StockOut,
    Inventorytype.Adjustment,
    Inventorytype.Return,
    Inventorytype.Damage,
];
