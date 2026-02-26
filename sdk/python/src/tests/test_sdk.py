
import sys
import os
import asyncio
import json

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'src')))

from batterlicious_test import SDK, UsersAddress, ProductCategories, Products, Shoppingcart, Order, OrderItems, UserSubscription, UserWallets, WalletTransactions, DeliverySlots, OrderDeliverySlots, UserNotification, PaymentMethods, OtpVerification, OrderHistory, UserReviews, SubscriptionPlan, Vendors, DeliveryPartner, ProductVariants, DeliveryCharges, Inventory, Discounts, DiscountUsage
from batterlicious_test.client import BASE_URL 

def load_config():
    config_file = os.path.join(os.path.dirname(__file__), '..', 'config.json')  
    print(f"Looking for config file at: {os.path.abspath(config_file)}") 
    if os.path.exists(config_file):
        try:
            with open(config_file, 'r', encoding='utf-8-sig') as file:
                content = file.read().strip()
                if not content:
                    print(f"Config file is empty: {config_file}")
                    return {}
                config_data = json.loads(content)
                return config_data
        except json.JSONDecodeError as e:
            print(f"JSON decode error in {config_file}: {e}")
            print(f"File content: {repr(content)}")
            return {}
        except Exception as e:
            print(f"Error reading config file {config_file}: {e}")
            return {}
    else:
        print(f"Config file not found: {config_file}")
        return {}

def needs_api_key(): 
    return True

async def main():
    config = load_config()
    api_key = config.get('API_KEY')

    if not BASE_URL:
        print("BASE_URL is not defined in client.py.")
        return

    if needs_api_key() and not api_key:
        print("API_KEY is required for this operation, but it is missing.")
        return

    if api_key:
        print("API_KEY found, initializing SDK...")
        sdk = SDK(api_key=api_key, base_url=BASE_URL)
    else:
        print("No API_KEY found, initializing SDK without API_KEY...")
        sdk = SDK(api_key=None, base_url=BASE_URL)

    # Perform operations with the SDK
        # await UsersAddress.execute_users_addresses_operations(sdk.client)
    # await ProductCategories.execute_product_categories_operations(sdk.client)
    # await Products.execute_products_operations(sdk.client)
    # await Shoppingcart.execute_shoppingcarts_operations(sdk.client)
    # await Order.execute_orders_operations(sdk.client)
    # await OrderItems.execute_order_items_operations(sdk.client)
    # await UserSubscription.execute_user_subscriptions_operations(sdk.client)
    # await UserWallets.execute_user_wallets_operations(sdk.client)
    # await WalletTransactions.execute_wallet_transactions_operations(sdk.client)
    # await DeliverySlots.execute_delivery_slots_operations(sdk.client)
    # await OrderDeliverySlots.execute_order_delivery_slots_operations(sdk.client)
    # await UserNotification.execute_user_notifications_operations(sdk.client)
    # await PaymentMethods.execute_payment_methods_operations(sdk.client)
    # await OtpVerification.execute_otp_verifications_operations(sdk.client)
    # await OrderHistory.execute_order_histories_operations(sdk.client)
    # await UserReviews.execute_user_reviews_operations(sdk.client)
    # await SubscriptionPlan.execute_subscription_plans_operations(sdk.client)
    # await Vendors.execute_vendors_operations(sdk.client)
    # await DeliveryPartner.execute_delivery_partners_operations(sdk.client)
    # await ProductVariants.execute_product_variants_operations(sdk.client)
    # await DeliveryCharges.execute_delivery_charges_operations(sdk.client)
    # await Inventory.execute_inventories_operations(sdk.client)
    # await Discounts.execute_discounts_operations(sdk.client)
    # await DiscountUsage.execute_discount_usages_operations(sdk.client)

    # await ActionPlans.execute_action_plan_operations(sdk.client)

if __name__ == "__main__":
    asyncio.run(main())

