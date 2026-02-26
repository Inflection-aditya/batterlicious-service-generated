# Batterlicious service API Documentation

Welcome to the comprehensive API documentation for the Batterlicious service application.

<a id="documentation-structure"></a>
## 📚 Documentation Structure

This documentation is organized by modules, with each module containing detailed information about its functionality, endpoints, and database schema.

<a id="available-modules"></a>
## 🗂️ Available Modules

- **[UsersAddress Module](./usersaddress.md)** - UsersAddress management
- **[ProductCategories Module](./productcategories.md)** - ProductCategories management
- **[Products Module](./products.md)** - Products management
- **[Shoppingcart Module](./shoppingcart.md)** - Shoppingcart management
- **[Order Module](./order.md)** - Order management
- **[OrderItems Module](./orderitems.md)** - OrderItems management
- **[UserSubscription Module](./usersubscription.md)** - UserSubscription management
- **[UserWallets Module](./userwallets.md)** - UserWallets management
- **[WalletTransactions Module](./wallettransactions.md)** - WalletTransactions management
- **[DeliverySlots Module](./deliveryslots.md)** - DeliverySlots management
- **[OrderDeliverySlots Module](./orderdeliveryslots.md)** - OrderDeliverySlots management
- **[UserNotification Module](./usernotification.md)** - UserNotification management
- **[PaymentMethods Module](./paymentmethods.md)** - PaymentMethods management
- **[OtpVerification Module](./otpverification.md)** - OtpVerification management
- **[OrderHistory Module](./orderhistory.md)** - OrderHistory management
- **[UserReviews Module](./userreviews.md)** - UserReviews management
- **[SubscriptionPlan Module](./subscriptionplan.md)** - SubscriptionPlan management
- **[Vendors Module](./vendors.md)** - Vendors management
- **[DeliveryPartner Module](./deliverypartner.md)** - DeliveryPartner management
- **[ProductVariants Module](./productvariants.md)** - ProductVariants management
- **[DeliveryCharges Module](./deliverycharges.md)** - DeliveryCharges management
- **[Inventory Module](./inventory.md)** - Inventory management
- **[Discounts Module](./discounts.md)** - Discounts management
- **[DiscountUsage Module](./discountusage.md)** - DiscountUsage management

<a id="technology-stack"></a>
## 🛠️ Technology Stack

- **Framework**: Express
- **Database**: batterlicious_test with TypeORM
- **Authentication**: Password, PhoneOtp, EmailOtp, SocialLogin
- **Validation**: None
- **Response Handling**: Custom ResponseHandler

<a id="api-versioning"></a>
## 📋 API Versioning

All endpoints are versioned using the `v1` prefix: 
```
/v1/{module}/{endpoint}
```

<a id="response-format"></a>
## 🔄 Response Format

All API responses follow a standardized format:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  },
  "timestamp": "2026-02-26T15:33:22.985Z"
}
```

<a id="error-handling"></a>
## ❌ Error Handling

Errors are handled consistently across all endpoints:

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": 400,
    "details": "Additional error details"
  },
  "timestamp": "2026-02-26T15:33:22.985Z"
}
```

---

<a id="how-to-use-this-documentation"></a>
## 📖 How to Use This Documentation

1. **Module Overview**: Each module documentation starts with a description of its purpose
2. **Controller Information**: Links to the controller file and its routes
3. **Database Schema**: Links to the entity/model files and database structure
4. **Domain Types**: Information about data models used for requests and responses
5. **Endpoints Table**: Complete list of all available endpoints with HTTP methods, URLs, and parameters
6. **Response Examples**: Sample JSON responses for successful operations and errors

---

<a id="getting-started"></a>
## 🚀 Getting Started

To use this API:

1. **Install Dependencies**: `Install project dependencies`
2. **Setup Database**: Configure your batterlicious_test database and update the connection string
3. **Run Migrations**: `Run database migrations`
4. **Start Server**: `Start the server`

---
