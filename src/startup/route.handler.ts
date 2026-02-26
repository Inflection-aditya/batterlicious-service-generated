import express from "express";
import { logger } from "../logger/logger";
// Routes imports start here -->


























import { register as registerUsersAddressRoutes } from "../api/users.address/users.address.routes";
import { register as registerProductCategoriesRoutes } from "../api/product.categories/product.categories.routes";
import { register as registerProductsRoutes } from "../api/products/products.routes";
import { register as registerShoppingcartRoutes } from "../api/shoppingcart/shoppingcart.routes";
import { register as registerOrderRoutes } from "../api/order/order.routes";
import { register as registerOrderItemsRoutes } from "../api/order.items/order.items.routes";
import { register as registerUserSubscriptionRoutes } from "../api/user.subscription/user.subscription.routes";
import { register as registerUserWalletsRoutes } from "../api/user.wallets/user.wallets.routes";
import { register as registerWalletTransactionsRoutes } from "../api/wallet.transactions/wallet.transactions.routes";
import { register as registerDeliverySlotsRoutes } from "../api/delivery.slots/delivery.slots.routes";
import { register as registerOrderDeliverySlotsRoutes } from "../api/order.delivery.slots/order.delivery.slots.routes";
import { register as registerUserNotificationRoutes } from "../api/user.notification/user.notification.routes";
import { register as registerPaymentMethodsRoutes } from "../api/payment.methods/payment.methods.routes";
import { register as registerOtpVerificationRoutes } from "../api/otp.verification/otp.verification.routes";
import { register as registerOrderHistoryRoutes } from "../api/order.history/order.history.routes";
import { register as registerUserReviewsRoutes } from "../api/user.reviews/user.reviews.routes";
import { register as registerSubscriptionPlanRoutes } from "../api/subscription.plan/subscription.plan.routes";
import { register as registerVendorsRoutes } from "../api/vendors/vendors.routes";
import { register as registerDeliveryPartnerRoutes } from "../api/delivery.partner/delivery.partner.routes";
import { register as registerProductVariantsRoutes } from "../api/product.variants/product.variants.routes";
import { register as registerDeliveryChargesRoutes } from "../api/delivery.charges/delivery.charges.routes";
import { register as registerInventoryRoutes } from "../api/inventory/inventory.routes";
import { register as registerDiscountsRoutes } from "../api/discounts/discounts.routes";
import { register as registerDiscountUsageRoutes } from "../api/discount.usage/discount.usage.routes";
// Routes imports end here <--
























////////////////////////////////////////////////////////////////////////////////////

export class RouteHandler {

    public static setup = async (expressApp: express.Application): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            try {

                //Handling the base route
                expressApp.get('/api/{{ApiVersion}}/', (_request, response) => {
                    response.send({
                        message : `{{Service}} Service API [Version ${process.env.API_VERSION}]`,
                    });
                });
                expressApp.get('/health-check', (_request, response) => {
                    response.send('ok');
                });

                // Routes start here -->
























                
                
                registerUsersAddressRoutes(expressApp);
registerProductCategoriesRoutes(expressApp);
registerProductsRoutes(expressApp);
registerShoppingcartRoutes(expressApp);
registerOrderRoutes(expressApp);
registerOrderItemsRoutes(expressApp);
registerUserSubscriptionRoutes(expressApp);
registerUserWalletsRoutes(expressApp);
registerWalletTransactionsRoutes(expressApp);
registerDeliverySlotsRoutes(expressApp);
registerOrderDeliverySlotsRoutes(expressApp);
registerUserNotificationRoutes(expressApp);
registerPaymentMethodsRoutes(expressApp);
registerOtpVerificationRoutes(expressApp);
registerOrderHistoryRoutes(expressApp);
registerUserReviewsRoutes(expressApp);
registerSubscriptionPlanRoutes(expressApp);
registerVendorsRoutes(expressApp);
registerDeliveryPartnerRoutes(expressApp);
registerProductVariantsRoutes(expressApp);
registerDeliveryChargesRoutes(expressApp);
registerInventoryRoutes(expressApp);
registerDiscountsRoutes(expressApp);
registerDiscountUsageRoutes(expressApp);
// Routes end here <--

























                resolve(true);

            } catch (error) {
                logger.error('Error initializing the router: ' + error.message);
                reject(false);
            }
        });
    };

}
