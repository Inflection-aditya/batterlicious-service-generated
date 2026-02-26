import { OrderItems } from '../typeorm/models/order.items.entity';
import { OrderItemsResponseDto } from '../../domain.types/order.items.types';

///////////////////////////////////////////////////////////////////////////////////

export class OrderItemsMapper {

    static toResponseDto = (orderItems: OrderItems): OrderItemsResponseDto => {
        if (orderItems == null) {
            return null;
        }
        const dto: OrderItemsResponseDto = {
            id: orderItems.id,
                        Quantity: orderItems.Quantity,
            UnitPrice: orderItems.UnitPrice,
            TotalPrice: orderItems.TotalPrice,
            ItemName: orderItems.ItemName,
            OrderId: orderItems.Order?.id,
            ProductsId: orderItems.Products?.id,
            ProductVariantsId: orderItems.ProductVariants?.id,
            /*
            Order: orderItems.Order? {
            UserId: orderItems.Order.UserId,
            OrderNumber: orderItems.Order.OrderNumber,
            DeliveryAddressId: orderItems.Order.DeliveryAddressId,
            OrderStatus: orderItems.Order.OrderStatus,
            PaymentMethod: orderItems.Order.PaymentMethod,
            DeliveryCharges: orderItems.Order.DeliveryCharges,
            TotalAmount: orderItems.Order.TotalAmount,
            PaymentStatus: orderItems.Order.PaymentStatus,
            TaxAmount: orderItems.Order.TaxAmount,
            DiscountAmount: orderItems.Order.DiscountAmount,
            SubTotal: orderItems.Order.SubTotal,
            EstimateddeliveryTime: orderItems.Order.EstimateddeliveryTime,
            ActualDeliveryTime: orderItems.Order.ActualDeliveryTime,
            CancellationReason: orderItems.Order.CancellationReason,
            VendorsId: orderItems.Order.Vendors?.id,
            DeliveryPartnerId: orderItems.Order.DeliveryPartner?.id,
            DiscountsId: orderItems.Order.Discounts?.id,            } : null,
            Products: orderItems.Products? {
            ProductName: orderItems.Products.ProductName,
            ProductDescription: orderItems.Products.ProductDescription,
            ProductImage: orderItems.Products.ProductImage,
            Price: orderItems.Products.Price,
            IsAvailable: orderItems.Products.IsAvailable,
            ProductType: orderItems.Products.ProductType,
            Quantity: orderItems.Products.Quantity,
            Weight: orderItems.Products.Weight,
            FinalPrice: orderItems.Products.FinalPrice,
            ProductcategoriesId: orderItems.Products.ProductCategories?.id,
            VendorsId: orderItems.Products.Vendors?.id,            } : null,
            ProductVariants: orderItems.ProductVariants? {
            VariantName: orderItems.ProductVariants.VariantName,
            VariantType: orderItems.ProductVariants.VariantType,
            PriceAdjustments: orderItems.ProductVariants.PriceAdjustments,
            StockQuantity: orderItems.ProductVariants.StockQuantity,
            ProductsId: orderItems.ProductVariants.Products?.id,            } : null
*/

        };
        return dto;
    };

}
