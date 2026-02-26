import { WalletTransactions } from '../typeorm/models/wallet.transactions.entity';
import { WalletTransactionsResponseDto } from '../../domain.types/wallet.transactions.types';

///////////////////////////////////////////////////////////////////////////////////

export class WalletTransactionsMapper {

    static toResponseDto = (walletTransactions: WalletTransactions): WalletTransactionsResponseDto => {
        if (walletTransactions == null) {
            return null;
        }
        const dto: WalletTransactionsResponseDto = {
            id: walletTransactions.id,
                        TransactionType: walletTransactions.TransactionType,
            Amount: walletTransactions.Amount,
            Description: walletTransactions.Description,
            ReferenceOrderId: walletTransactions.ReferenceOrderId,
            PaymentMethod: walletTransactions.PaymentMethod,
            TransactionStatus: walletTransactions.TransactionStatus,
            UserWalletsId: walletTransactions.UserWallets?.id,
            OrderId: walletTransactions.Order?.id,
            /*
            UserWallets: walletTransactions.UserWallets? {
            UserId: walletTransactions.UserWallets.UserId,
            Balance: walletTransactions.UserWallets.Balance,            } : null,
            Order: walletTransactions.Order? {
            UserId: walletTransactions.Order.UserId,
            OrderNumber: walletTransactions.Order.OrderNumber,
            DeliveryAddressId: walletTransactions.Order.DeliveryAddressId,
            OrderStatus: walletTransactions.Order.OrderStatus,
            PaymentMethod: walletTransactions.Order.PaymentMethod,
            DeliveryCharges: walletTransactions.Order.DeliveryCharges,
            TotalAmount: walletTransactions.Order.TotalAmount,
            PaymentStatus: walletTransactions.Order.PaymentStatus,
            TaxAmount: walletTransactions.Order.TaxAmount,
            DiscountAmount: walletTransactions.Order.DiscountAmount,
            SubTotal: walletTransactions.Order.SubTotal,
            EstimateddeliveryTime: walletTransactions.Order.EstimateddeliveryTime,
            ActualDeliveryTime: walletTransactions.Order.ActualDeliveryTime,
            CancellationReason: walletTransactions.Order.CancellationReason,
            VendorsId: walletTransactions.Order.Vendors?.id,
            DeliveryPartnerId: walletTransactions.Order.DeliveryPartner?.id,
            DiscountsId: walletTransactions.Order.Discounts?.id,            } : null
*/

        };
        return dto;
    };

}
