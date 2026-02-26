
import {SDK} from './api/sdk';
import {BASE_URL} from './api/client';;

interface Config {
    API_KEY?: string;
}

function loadConfig(): Config | undefined {
    try {
        const configPath = require('path').resolve(__dirname, '../config.json');
        console.log(`Looking for config file at: ${configPath}`);
        return require(configPath) as Config;
    } catch (error) {
        console.error('Config file not found or invalid.', error);
        return undefined;
    }
}

function needsApiKey(): boolean {
    return true;
}

async function main() {
    const config = loadConfig();
    const apiKey = config?.API_KEY;

    if (!BASE_URL) {
        console.error('BASE_URL is not defined in client.ts.');
        return;
    }

    if (needsApiKey() && !apiKey) {
        console.error('API_KEY is required for this operation, but it is missing.');
        return;
    }

    console.log(apiKey ? 'API_KEY found, initializing SDK...' : 'No API_KEY found, initializing SDK without API_KEY...');
    const sdk = new SDK();

    // Perform operations with the SDK
    // await sdk.users-addresses.usersAddressOperations();
    // await sdk.product-categories.productCategoriesOperations();
    // await sdk.products.productsOperations();
    // await sdk.shoppingcarts.shoppingcartOperations();
    // await sdk.orders.orderOperations();
    // await sdk.order-items.orderItemsOperations();
    // await sdk.user-subscriptions.userSubscriptionOperations();
    // await sdk.user-wallets.userWalletsOperations();
    // await sdk.wallet-transactions.walletTransactionsOperations();
    // await sdk.delivery-slots.deliverySlotsOperations();
    // await sdk.order-delivery-slots.orderDeliverySlotsOperations();
    // await sdk.user-notifications.userNotificationOperations();
    // await sdk.payment-methods.paymentMethodsOperations();
    // await sdk.otp-verifications.otpVerificationOperations();
    // await sdk.order-histories.orderHistoryOperations();
    // await sdk.user-reviews.userReviewsOperations();
    // await sdk.subscription-plans.subscriptionPlanOperations();
    // await sdk.vendors.vendorsOperations();
    // await sdk.delivery-partners.deliveryPartnerOperations();
    // await sdk.product-variants.productVariantsOperations();
    // await sdk.delivery-charges.deliveryChargesOperations();
    // await sdk.inventories.inventoryOperations();
    // await sdk.discounts.discountsOperations();
    // await sdk.discount-usages.discountUsageOperations();

}

main().catch((error) => {
    console.error('An error occurred:', error);
});
