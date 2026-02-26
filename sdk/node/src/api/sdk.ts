
import AuthenticationService from './authentication';
import { UsersAddress } from '../api/users.address/users.address'
import { ProductCategories } from '../api/product.categories/product.categories'
import { Products } from '../api/products/products'
import { Shoppingcart } from '../api/shoppingcart/shoppingcart'
import { Order } from '../api/order/order'
import { OrderItems } from '../api/order.items/order.items'
import { UserSubscription } from '../api/user.subscription/user.subscription'
import { UserWallets } from '../api/user.wallets/user.wallets'
import { WalletTransactions } from '../api/wallet.transactions/wallet.transactions'
import { DeliverySlots } from '../api/delivery.slots/delivery.slots'
import { OrderDeliverySlots } from '../api/order.delivery.slots/order.delivery.slots'
import { UserNotification } from '../api/user.notification/user.notification'
import { PaymentMethods } from '../api/payment.methods/payment.methods'
import { OtpVerification } from '../api/otp.verification/otp.verification'
import { OrderHistory } from '../api/order.history/order.history'
import { UserReviews } from '../api/user.reviews/user.reviews'
import { SubscriptionPlan } from '../api/subscription.plan/subscription.plan'
import { Vendors } from '../api/vendors/vendors'
import { DeliveryPartner } from '../api/delivery.partner/delivery.partner'
import { ProductVariants } from '../api/product.variants/product.variants'
import { DeliveryCharges } from '../api/delivery.charges/delivery.charges'
import { Inventory } from '../api/inventory/inventory'
import { Discounts } from '../api/discounts/discounts'
import { DiscountUsage } from '../api/discount.usage/discount.usage'

import { APIClient } from './client';

export class SDK {
  public APIClient: APIClient;
  public auth: AuthenticationService;
public users_addresses: UsersAddress;
public product_categories: ProductCategories;
public products: Products;
public shoppingcarts: Shoppingcart;
public orders: Order;
public order_items: OrderItems;
public user_subscriptions: UserSubscription;
public user_wallets: UserWallets;
public wallet_transactions: WalletTransactions;
public delivery_slots: DeliverySlots;
public order_delivery_slots: OrderDeliverySlots;
public user_notifications: UserNotification;
public payment_methods: PaymentMethods;
public otp_verifications: OtpVerification;
public order_histories: OrderHistory;
public user_reviews: UserReviews;
public subscription_plans: SubscriptionPlan;
public vendors: Vendors;
public delivery_partners: DeliveryPartner;
public product_variants: ProductVariants;
public delivery_charges: DeliveryCharges;
public inventories: Inventory;
public discounts: Discounts;
public discount_usages: DiscountUsage;


  constructor() {
     this.APIClient = new APIClient();
     this.auth = new AuthenticationService(this.APIClient);
this.users_addresses = new UsersAddress(this.APIClient);
this.product_categories = new ProductCategories(this.APIClient);
this.products = new Products(this.APIClient);
this.shoppingcarts = new Shoppingcart(this.APIClient);
this.orders = new Order(this.APIClient);
this.order_items = new OrderItems(this.APIClient);
this.user_subscriptions = new UserSubscription(this.APIClient);
this.user_wallets = new UserWallets(this.APIClient);
this.wallet_transactions = new WalletTransactions(this.APIClient);
this.delivery_slots = new DeliverySlots(this.APIClient);
this.order_delivery_slots = new OrderDeliverySlots(this.APIClient);
this.user_notifications = new UserNotification(this.APIClient);
this.payment_methods = new PaymentMethods(this.APIClient);
this.otp_verifications = new OtpVerification(this.APIClient);
this.order_histories = new OrderHistory(this.APIClient);
this.user_reviews = new UserReviews(this.APIClient);
this.subscription_plans = new SubscriptionPlan(this.APIClient);
this.vendors = new Vendors(this.APIClient);
this.delivery_partners = new DeliveryPartner(this.APIClient);
this.product_variants = new ProductVariants(this.APIClient);
this.delivery_charges = new DeliveryCharges(this.APIClient);
this.inventories = new Inventory(this.APIClient);
this.discounts = new Discounts(this.APIClient);
this.discount_usages = new DiscountUsage(this.APIClient);

  }
}
