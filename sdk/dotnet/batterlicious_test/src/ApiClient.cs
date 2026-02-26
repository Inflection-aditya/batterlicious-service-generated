
using System.Net.Http.Headers;
using System.Text;
using Common;
using Newtonsoft.Json;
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


public class APIClient
{
    private readonly string _baseUrl = "http://localhost:1975/api/v1";
    private static readonly HttpClient _httpClient = new HttpClient();
    public UsersAddress UsersAddress { get; }
public ProductCategories ProductCategories { get; }
public Products Products { get; }
public Shoppingcart Shoppingcart { get; }
public Order Order { get; }
public OrderItems OrderItems { get; }
public UserSubscription UserSubscription { get; }
public UserWallets UserWallets { get; }
public WalletTransactions WalletTransactions { get; }
public DeliverySlots DeliverySlots { get; }
public OrderDeliverySlots OrderDeliverySlots { get; }
public UserNotification UserNotification { get; }
public PaymentMethods PaymentMethods { get; }
public OtpVerification OtpVerification { get; }
public OrderHistory OrderHistory { get; }
public UserReviews UserReviews { get; }
public SubscriptionPlan SubscriptionPlan { get; }
public Vendors Vendors { get; }
public DeliveryPartner DeliveryPartner { get; }
public ProductVariants ProductVariants { get; }
public DeliveryCharges DeliveryCharges { get; }
public Inventory Inventory { get; }
public Discounts Discounts { get; }
public DiscountUsage DiscountUsage { get; }

    public APIClient(string baseUrl)
    {
        _baseUrl = baseUrl;

        _accessToken = CacheUtils.Get("accessToken");
        _refreshToken = CacheUtils.Get("refreshToken");

        UsersAddress = new UsersAddress(this);
ProductCategories = new ProductCategories(this);
Products = new Products(this);
Shoppingcart = new Shoppingcart(this);
Order = new Order(this);
OrderItems = new OrderItems(this);
UserSubscription = new UserSubscription(this);
UserWallets = new UserWallets(this);
WalletTransactions = new WalletTransactions(this);
DeliverySlots = new DeliverySlots(this);
OrderDeliverySlots = new OrderDeliverySlots(this);
UserNotification = new UserNotification(this);
PaymentMethods = new PaymentMethods(this);
OtpVerification = new OtpVerification(this);
OrderHistory = new OrderHistory(this);
UserReviews = new UserReviews(this);
SubscriptionPlan = new SubscriptionPlan(this);
Vendors = new Vendors(this);
DeliveryPartner = new DeliveryPartner(this);
ProductVariants = new ProductVariants(this);
DeliveryCharges = new DeliveryCharges(this);
Inventory = new Inventory(this);
Discounts = new Discounts(this);
DiscountUsage = new DiscountUsage(this);

    }

    private string? _accessToken;
    private string? _refreshToken;

    public void SetAccessToken(string accessToken)
    {
        _accessToken = accessToken;
        CacheUtils.SaveCache("accessToken", accessToken);
    }

    public void SetRefreshToken(string refreshToken)
    {
        _refreshToken = refreshToken;
        CacheUtils.SaveCache("refreshToken", refreshToken);
    }

    public async Task<string> AuthenticateUser(string username, string password)
    {
        var authService = new AuthService(_baseUrl);
        return await authService.AuthenticateUser(username, password);
    }

    public async Task<string> RefreshAccessToken()
    {
        if (_refreshToken == null)
        {
            throw new Exception("Refresh token is not available");
        }

        var authService = new AuthService(_baseUrl);
        return await authService.RefreshAccessToken(_refreshToken);
    }

    protected internal async Task<string> Request(string endpoint, HttpMethod method, object? data = null)
    {
        try
        {
            var url = $"{_baseUrl}{endpoint}";
            var requestMessage = new HttpRequestMessage(method, url);


            if (_accessToken != null)
            {
                requestMessage.Headers.Authorization = new AuthenticationHeaderValue("Bearer", _accessToken);
            }

            if (data != null)
            {
                requestMessage.Content = new StringContent(JsonConvert.SerializeObject(data), Encoding.UTF8, "application/json");
            }

            var response = await _httpClient.SendAsync(requestMessage);

            if (response.StatusCode == System.Net.HttpStatusCode.Unauthorized)
            {
                var responseData = await response.Content.ReadAsStringAsync();
                var jsonResponse = JsonConvert.DeserializeObject<dynamic>(responseData);

                if (jsonResponse?.message == "Token expired")
                {
                    await RefreshAccessToken();
                    return await Request(endpoint, method, data);
                }
            }

            response.EnsureSuccessStatusCode();
            var responseContent = await response.Content.ReadAsStringAsync();

            return responseContent;
        }

        catch (HttpRequestException ex)
        {
            throw new Exception("Request failed: " + ex.Message);
        }
    }
    public void ClearCachedTokens()
    {
        CacheUtils.ClearCache();
        Console.WriteLine("Cached tokens cleared.");
    }
}
