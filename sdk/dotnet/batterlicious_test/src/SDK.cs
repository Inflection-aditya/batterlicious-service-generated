
using batterlicious_test.src.api.users.address.users.addressservice;
using batterlicious_test.src.api.product.categories.product.categoriesservice;
using batterlicious_test.src.api.products.productsservice;
using batterlicious_test.src.api.shoppingcart.shoppingcartservice;
using batterlicious_test.src.api.order.orderservice;
using batterlicious_test.src.api.order.items.order.itemsservice;
using batterlicious_test.src.api.user.subscription.user.subscriptionservice;
using batterlicious_test.src.api.user.wallets.user.walletsservice;
using batterlicious_test.src.api.wallet.transactions.wallet.transactionsservice;
using batterlicious_test.src.api.delivery.slots.delivery.slotsservice;
using batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsservice;
using batterlicious_test.src.api.user.notification.user.notificationservice;
using batterlicious_test.src.api.payment.methods.payment.methodsservice;
using batterlicious_test.src.api.otp.verification.otp.verificationservice;
using batterlicious_test.src.api.order.history.order.historyservice;
using batterlicious_test.src.api.user.reviews.user.reviewsservice;
using batterlicious_test.src.api.subscription.plan.subscription.planservice;
using batterlicious_test.src.api.vendors.vendorsservice;
using batterlicious_test.src.api.delivery.partner.delivery.partnerservice;
using batterlicious_test.src.api.product.variants.product.variantsservice;
using batterlicious_test.src.api.delivery.charges.delivery.chargesservice;
using batterlicious_test.src.api.inventory.inventoryservice;
using batterlicious_test.src.api.discounts.discountsservice;
using batterlicious_test.src.api.discount.usage.discount.usageservice;


namespace batterlicious_test.SDK;
public class SDK
{
    public APIClient Client { get; set; }
    public UsersAddress UsersAddress { get; set; }
public ProductCategories ProductCategories { get; set; }
public Products Products { get; set; }
public Shoppingcart Shoppingcart { get; set; }
public Order Order { get; set; }
public OrderItems OrderItems { get; set; }
public UserSubscription UserSubscription { get; set; }
public UserWallets UserWallets { get; set; }
public WalletTransactions WalletTransactions { get; set; }
public DeliverySlots DeliverySlots { get; set; }
public OrderDeliverySlots OrderDeliverySlots { get; set; }
public UserNotification UserNotification { get; set; }
public PaymentMethods PaymentMethods { get; set; }
public OtpVerification OtpVerification { get; set; }
public OrderHistory OrderHistory { get; set; }
public UserReviews UserReviews { get; set; }
public SubscriptionPlan SubscriptionPlan { get; set; }
public Vendors Vendors { get; set; }
public DeliveryPartner DeliveryPartner { get; set; }
public ProductVariants ProductVariants { get; set; }
public DeliveryCharges DeliveryCharges { get; set; }
public Inventory Inventory { get; set; }
public Discounts Discounts { get; set; }
public DiscountUsage DiscountUsage { get; set; }

    public SDK(string baseUrl)
    {
        Client = new APIClient(baseUrl);
        UsersAddress = new UsersAddress(Client);
ProductCategories = new ProductCategories(Client);
Products = new Products(Client);
Shoppingcart = new Shoppingcart(Client);
Order = new Order(Client);
OrderItems = new OrderItems(Client);
UserSubscription = new UserSubscription(Client);
UserWallets = new UserWallets(Client);
WalletTransactions = new WalletTransactions(Client);
DeliverySlots = new DeliverySlots(Client);
OrderDeliverySlots = new OrderDeliverySlots(Client);
UserNotification = new UserNotification(Client);
PaymentMethods = new PaymentMethods(Client);
OtpVerification = new OtpVerification(Client);
OrderHistory = new OrderHistory(Client);
UserReviews = new UserReviews(Client);
SubscriptionPlan = new SubscriptionPlan(Client);
Vendors = new Vendors(Client);
DeliveryPartner = new DeliveryPartner(Client);
ProductVariants = new ProductVariants(Client);
DeliveryCharges = new DeliveryCharges(Client);
Inventory = new Inventory(Client);
Discounts = new Discounts(Client);
DiscountUsage = new DiscountUsage(Client);


    }
}
