
from batterlicious_test.authentication import AuthenticationService
from batterlicious_test.client import APIClient
from batterlicious_test.api.users_addresses import UsersAddress
from batterlicious_test.api.product_categories import ProductCategories
from batterlicious_test.api.products import Products
from batterlicious_test.api.shoppingcarts import Shoppingcart
from batterlicious_test.api.orders import Order
from batterlicious_test.api.order_items import OrderItems
from batterlicious_test.api.user_subscriptions import UserSubscription
from batterlicious_test.api.user_wallets import UserWallets
from batterlicious_test.api.wallet_transactions import WalletTransactions
from batterlicious_test.api.delivery_slots import DeliverySlots
from batterlicious_test.api.order_delivery_slots import OrderDeliverySlots
from batterlicious_test.api.user_notifications import UserNotification
from batterlicious_test.api.payment_methods import PaymentMethods
from batterlicious_test.api.otp_verifications import OtpVerification
from batterlicious_test.api.order_histories import OrderHistory
from batterlicious_test.api.user_reviews import UserReviews
from batterlicious_test.api.subscription_plans import SubscriptionPlan
from batterlicious_test.api.vendors import Vendors
from batterlicious_test.api.delivery_partners import DeliveryPartner
from batterlicious_test.api.product_variants import ProductVariants
from batterlicious_test.api.delivery_charges import DeliveryCharges
from batterlicious_test.api.inventories import Inventory
from batterlicious_test.api.discounts import Discounts
from batterlicious_test.api.discount_usages import DiscountUsage


class SDK:
    def __init__(self, api_key, base_url=None):
        self.client = APIClient(api_key)
        self.auth = AuthenticationService(self.client)
        self.users_addresses = UsersAddress(self.client)
        self.product_categories = ProductCategories(self.client)
        self.products = Products(self.client)
        self.shoppingcarts = Shoppingcart(self.client)
        self.orders = Order(self.client)
        self.order_items = OrderItems(self.client)
        self.user_subscriptions = UserSubscription(self.client)
        self.user_wallets = UserWallets(self.client)
        self.wallet_transactions = WalletTransactions(self.client)
        self.delivery_slots = DeliverySlots(self.client)
        self.order_delivery_slots = OrderDeliverySlots(self.client)
        self.user_notifications = UserNotification(self.client)
        self.payment_methods = PaymentMethods(self.client)
        self.otp_verifications = OtpVerification(self.client)
        self.order_histories = OrderHistory(self.client)
        self.user_reviews = UserReviews(self.client)
        self.subscription_plans = SubscriptionPlan(self.client)
        self.vendors = Vendors(self.client)
        self.delivery_partners = DeliveryPartner(self.client)
        self.product_variants = ProductVariants(self.client)
        self.delivery_charges = DeliveryCharges(self.client)
        self.inventories = Inventory(self.client)
        self.discounts = Discounts(self.client)
        self.discount_usages = DiscountUsage(self.client)

