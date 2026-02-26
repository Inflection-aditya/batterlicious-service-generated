
import requests
from batterlicious_test.api.users_addresses.users_addresses import UsersAddress
from batterlicious_test.api.product_categories.product_categories import ProductCategories
from batterlicious_test.api.products.products import Products
from batterlicious_test.api.shoppingcarts.shoppingcarts import Shoppingcart
from batterlicious_test.api.orders.orders import Order
from batterlicious_test.api.order_items.order_items import OrderItems
from batterlicious_test.api.user_subscriptions.user_subscriptions import UserSubscription
from batterlicious_test.api.user_wallets.user_wallets import UserWallets
from batterlicious_test.api.wallet_transactions.wallet_transactions import WalletTransactions
from batterlicious_test.api.delivery_slots.delivery_slots import DeliverySlots
from batterlicious_test.api.order_delivery_slots.order_delivery_slots import OrderDeliverySlots
from batterlicious_test.api.user_notifications.user_notifications import UserNotification
from batterlicious_test.api.payment_methods.payment_methods import PaymentMethods
from batterlicious_test.api.otp_verifications.otp_verifications import OtpVerification
from batterlicious_test.api.order_histories.order_histories import OrderHistory
from batterlicious_test.api.user_reviews.user_reviews import UserReviews
from batterlicious_test.api.subscription_plans.subscription_plans import SubscriptionPlan
from batterlicious_test.api.vendors.vendors import Vendors
from batterlicious_test.api.delivery_partners.delivery_partners import DeliveryPartner
from batterlicious_test.api.product_variants.product_variants import ProductVariants
from batterlicious_test.api.delivery_charges.delivery_charges import DeliveryCharges
from batterlicious_test.api.inventories.inventories import Inventory
from batterlicious_test.api.discounts.discounts import Discounts
from batterlicious_test.api.discount_usages.discount_usages import DiscountUsage

from common.cache_utils import CacheUtils 

####################################################################
BASE_URL = "http://localhost:1975/api/v1"
####################################################################

class APIClient:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = BASE_URL
        self.access_token = None
                self.users_addresses = UsersAddress(self)
        self.product_categories = ProductCategories(self)
        self.products = Products(self)
        self.shoppingcarts = Shoppingcart(self)
        self.orders = Order(self)
        self.order_items = OrderItems(self)
        self.user_subscriptions = UserSubscription(self)
        self.user_wallets = UserWallets(self)
        self.wallet_transactions = WalletTransactions(self)
        self.delivery_slots = DeliverySlots(self)
        self.order_delivery_slots = OrderDeliverySlots(self)
        self.user_notifications = UserNotification(self)
        self.payment_methods = PaymentMethods(self)
        self.otp_verifications = OtpVerification(self)
        self.order_histories = OrderHistory(self)
        self.user_reviews = UserReviews(self)
        self.subscription_plans = SubscriptionPlan(self)
        self.vendors = Vendors(self)
        self.delivery_partners = DeliveryPartner(self)
        self.product_variants = ProductVariants(self)
        self.delivery_charges = DeliveryCharges(self)
        self.inventories = Inventory(self)
        self.discounts = Discounts(self)
        self.discount_usages = DiscountUsage(self)

        self.session = requests.Session()
        self.session.headers.update({
            'Authorization': f'Bearer {self.access_token}',
            'Content-Type': 'application/json'
        })

        self.load_cache()

    def load_cache(self):
        "Loads API key and access token from cache, if available."
        cached_values = CacheUtils.load_cache()
        if cached_values['api_key']:
            self.api_key = cached_values['api_key']
            print("Loaded API key from cache.")
        if cached_values['access_token']:
            self.access_token = cached_values['access_token']
            self.session.headers.update({'Authorization': f'Bearer {self.access_token}'})
            print("Loaded access token from cache.")

    def save_cache(self):
        "Saves the current API key and access token to the cache."
        CacheUtils.save_cache(self.api_key, self.access_token)

    def make_request(self, method, endpoint, data=None):
        url = f'{self.base_url}/{endpoint}'
        response = self.session.request(method, url, json=data)
        response.raise_for_status()
        return response.json()

    def set_access_token(self, token):
        "Sets a new access token, updates the header, and saves it to the cache."
        self.access_token = token
        self.session.headers.update({'Authorization': f'Bearer {self.access_token}'})
        self.save_cache()

    def clear_session(self):
        "Clears the session and cache."
        self.session.headers.clear()
        self.session.close()
        CacheUtils.clear_cache()
        print("Session and cache cleared.")
