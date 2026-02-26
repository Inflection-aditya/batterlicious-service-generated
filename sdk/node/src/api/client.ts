import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import fs from 'fs';
import CacheUtils from '../common/cache_utils';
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


interface Config {
  API_KEY: string;
}

const config: Config = JSON.parse(fs.readFileSync('./src/config.json', 'utf-8'));
export const BASE_URL = 'http://localhost:1975/api/v1';

export class APIClient {
    private apiKey: string;
    private baseUrl: string = BASE_URL; 
    public accessToken: string | null = null;
    private axiosInstance: AxiosInstance;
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
    const cache = CacheUtils.loadCache();
    this.apiKey = cache.api_key || config.API_KEY; 
    this.accessToken = cache.access_token || null;

    this.axiosInstance = this.createAxiosInstance();
    this.initializeServices();
  }

  private createAxiosInstance(): AxiosInstance {
    const instance = axios.create({
      baseURL: this.baseUrl,
      headers: this.getHeaders(),
    });

    instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 403 && this.accessToken) {
          await this.refreshToken();
          const config = error.config;
          config.headers = this.getHeaders();
          return instance.request(config);
        }
        return Promise.reject(error);
      }
    );

    return instance;
  }

  private getHeaders(): Record<string, string> {
    return {
      Authorization: this.accessToken ? `Bearer ${this.accessToken}` : '',
      'x-api-key': this.apiKey, 
      'Content-Type': 'application/json',
    };
  }

  private initializeServices(): void {
this.users_addresses = new UsersAddress(this);
this.product_categories = new ProductCategories(this);
this.products = new Products(this);
this.shoppingcarts = new Shoppingcart(this);
this.orders = new Order(this);
this.order_items = new OrderItems(this);
this.user_subscriptions = new UserSubscription(this);
this.user_wallets = new UserWallets(this);
this.wallet_transactions = new WalletTransactions(this);
this.delivery_slots = new DeliverySlots(this);
this.order_delivery_slots = new OrderDeliverySlots(this);
this.user_notifications = new UserNotification(this);
this.payment_methods = new PaymentMethods(this);
this.otp_verifications = new OtpVerification(this);
this.order_histories = new OrderHistory(this);
this.user_reviews = new UserReviews(this);
this.subscription_plans = new SubscriptionPlan(this);
this.vendors = new Vendors(this);
this.delivery_partners = new DeliveryPartner(this);
this.product_variants = new ProductVariants(this);
this.delivery_charges = new DeliveryCharges(this);
this.inventories = new Inventory(this);
this.discounts = new Discounts(this);
this.discount_usages = new DiscountUsage(this);

  }

  async makeRequest<T>(method: string, endpoint: string, data?: any): Promise<T> {
    try {
        console.log(`Making API request: Method=${method}, Endpoint=${this.baseUrl}${endpoint}, Data=`, data);

        const config: AxiosRequestConfig = {
            method,
            url: endpoint,
            ...(method === 'GET' ? { params: data } : { data }),
            headers: this.getHeaders(),
        };

        const response = await this.axiosInstance.request(config);
        return response.data;
    } catch (error: any) {
        console.error(`Error in API request: ${error.config?.method} ${error.config?.url}`);
        console.error(`Response Data:`, error.response?.data);
        throw new Error(`API Request Failed: ${error.response?.status} - ${error.response?.statusText}`);
    }
  }

  async refreshToken(): Promise<void> {
    try {
      const response = await this.axiosInstance.post('/auth/refresh');
      this.setAccessToken(response.data.access_token);
    } catch (error) {
      this.accessToken = null;
      CacheUtils.clearCache();
      throw new Error('Token refresh failed');
    }
  }

  setAccessToken(token: string): void {
    this.accessToken = token;
    this.axiosInstance = this.createAxiosInstance();
    CacheUtils.saveCache(this.apiKey, this.accessToken);
  }
}
