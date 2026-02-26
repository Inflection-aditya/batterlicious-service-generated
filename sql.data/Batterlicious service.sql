CREATE DATABASE IF NOT EXISTS batterlicious_test;
USE batterlicious_test;

-- Model: UsersAddress
-- Description: 

CREATE TABLE IF NOT EXISTS users_addresses (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    AddressType VARCHAR(255) NOT NULL,              -- 
    AddressLine1 TEXT NOT NULL,                     -- 
    City CHAR(64) NOT NULL,                         -- 
    PostalCode CHAR(64) NOT NULL,                   -- 
    IsDefault BOOLEAN NOT NULL,                     -- 
    AddressLine2 TEXT NOT NULL,                     -- 
    State CHAR(64) NOT NULL                         -- 
);

-- Model: ProductCategories
-- Description: 

CREATE TABLE IF NOT EXISTS product_categories (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    CategoryName TEXT NOT NULL,                     -- 
    CategoryImage TEXT NULL,                        -- 
    IsActive BOOLEAN NOT NULL                       -- 
);

-- Model: UserWallets
-- Description: 

CREATE TABLE IF NOT EXISTS user_wallets (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    Balance FLOAT NOT NULL                          -- 
);

-- Model: DeliverySlots
-- Description: 

CREATE TABLE IF NOT EXISTS delivery_slots (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    SlotDate DATETIME NOT NULL,                     -- 
    StartTime DATETIME NOT NULL,                    -- 
    EndTime DATETIME NOT NULL,                      -- 
    MaxOrders INT NOT NULL,                         -- 
    CurrentOrders INT NOT NULL,                     -- 
    IsAvailable BOOLEAN NOT NULL,                   -- 
    SlotName CHAR(64) NOT NULL                      -- 
);


-- Model: UserNotification
-- Description: 

CREATE TABLE IF NOT EXISTS user_notifications (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    NotificationType VARCHAR(255) NOT NULL,         -- 
    Title CHAR(64) NOT NULL,                        -- 
    Message CHAR(64) NOT NULL,                      -- 
    IsRead BOOLEAN NOT NULL,                        -- 
    IsPushSent BOOLEAN NOT NULL                     -- 
);

-- Model: PaymentMethods
-- Description: 

CREATE TABLE IF NOT EXISTS payment_methods (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    MethodType VARCHAR(255) NOT NULL,               -- 
    MethodName CHAR(64) NOT NULL,                   -- 
    IsDefualt BOOLEAN NOT NULL,                     -- 
    IsActive BOOLEAN NOT NULL                       -- 
);

-- Model: OtpVerification
-- Description: 

CREATE TABLE IF NOT EXISTS otp_verifications (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    Phone CHAR(64) NOT NULL,                        -- 
    Otp CHAR(64) NOT NULL,                          -- 
    Purpose VARCHAR(255) NOT NULL,                  -- 
    IsVerified BOOLEAN NOT NULL,                    -- 
    Attempts INT NOT NULL,                          -- 
    ExpiresAt DATETIME NOT NULL,                    -- 
    VerifiedAt DATETIME NOT NULL                    -- 
);

-- Model: SubscriptionPlan
-- Description: 

CREATE TABLE IF NOT EXISTS subscription_plans (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    PlanName CHAR(64) NOT NULL,                     -- 
    Description CHAR(64) NOT NULL,                  -- 
    Duration INT NOT NULL,                          -- 
    PricePerDay FLOAT NOT NULL,                     -- 
    TotalPrice FLOAT NOT NULL                       -- 
);

-- Model: DeliveryPartner
-- Description: 

CREATE TABLE IF NOT EXISTS delivery_partners (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    PartnerName CHAR(64) NOT NULL,                  -- 
    PartnerType CHAR(64) NOT NULL,                  -- 
    Phone CHAR(64) NOT NULL,                        -- 
    Email CHAR(64) NOT NULL,                        -- 
    VehicleType CHAR(64) NOT NULL,                  -- 
    VehicleNo CHAR(64) NOT NULL,                    -- 
    LicenseNo CHAR(64) NOT NULL,                    -- 
    CoverageAreas CHAR(64) NOT NULL,                -- 
    Rating INT NOT NULL                             -- 
);

-- Model: DeliveryCharges
-- Description: 

CREATE TABLE IF NOT EXISTS delivery_charges (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    ServiceType CHAR(64) NOT NULL,                  -- 
    MinDistance INT NOT NULL,                       -- 
    MaxDistance INT NOT NULL,                       -- 
    BaseCharge FLOAT NOT NULL,                      -- 
    PerKmCharge FLOAT NOT NULL                      -- 
);

-- Model: Vendors
-- Description: 

CREATE TABLE IF NOT EXISTS vendors (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    BusinessName CHAR(64) NOT NULL,                 -- 
    BusinessType CHAR(64) NOT NULL,                 -- 
    Description CHAR(64) NOT NULL,                  -- 
    Logo CHAR(64) NOT NULL,                         -- 
    ContactPhone CHAR(64) NOT NULL,                 -- 
    ContactEmail CHAR(64) NOT NULL,                 -- 
    OpeningHours CHAR(64) NOT NULL,                 -- 
    Rating INT NOT NULL,                             -- 
    UsersAddressId CHAR(36) NOT NULL,
    FOREIGN KEY (UsersAddressId) REFERENCES users_addresses(id)
);

-- Model: OrderDeliverySlots
-- Description: 

CREATE TABLE IF NOT EXISTS order_delivery_slots (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    BookedAt DATETIME NOT NULL,                      -- 
    DeliverySlotsId CHAR(36) NOT NULL,
    FOREIGN KEY (DeliverySlotsId) REFERENCES delivery_slots(id)
);

-- Model: UserSubscription
-- Description: 

CREATE TABLE IF NOT EXISTS user_subscriptions (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    DeliveryTime DATETIME NOT NULL,                 -- 
    Status VARCHAR(255) NOT NULL,                   -- 
    StartDate DATETIME NOT NULL,                    -- 
    EndDate CHAR(64) NOT NULL,                      -- 
    SubscriptionName CHAR(64) NOT NULL,             -- 
    TotalAmount FLOAT NOT NULL,                      -- 
    UsersAddressId CHAR(36) NOT NULL,
    FOREIGN KEY (UsersAddressId) REFERENCES users_addresses(id),
    SubscriptionPlanId CHAR(36) NOT NULL,
    FOREIGN KEY (SubscriptionPlanId) REFERENCES subscription_plans(id)
);

-- Model: Products
-- Description: 

CREATE TABLE IF NOT EXISTS products (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    ProductName CHAR(64) NOT NULL,                  -- 
    ProductDescription CHAR(64) NULL,               -- 
    ProductImage TEXT NULL,                         -- 
    Price FLOAT NOT NULL,                           -- 
    IsAvailable BOOLEAN NOT NULL,                   -- 
    ProductType CHAR(64) NOT NULL,                  -- 
    Quantity INT NOT NULL,                          -- 
    Weight FLOAT NOT NULL,                          -- 
    FinalPrice FLOAT NOT NULL,                       -- 
    ProductcategoriesId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductcategoriesId) REFERENCES product_categories(id),
    VendorsId CHAR(36) NOT NULL,
    FOREIGN KEY (VendorsId) REFERENCES vendors(id)
);

-- Model: ProductVariants
-- Description: 

CREATE TABLE IF NOT EXISTS product_variants (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    VariantName CHAR(64) NOT NULL,                  -- 
    VariantType CHAR(64) NOT NULL,                  -- 
    PriceAdjustments CHAR(64) NOT NULL,             -- 
    StockQuantity INT NOT NULL,                      -- 
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id)
);

-- Model: Discounts
-- Description: 

CREATE TABLE IF NOT EXISTS discounts (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    DiscountName CHAR(64) NOT NULL,                 -- 
    DiscountType VARCHAR(255) NOT NULL,             -- 
    DiscountValue INT NOT NULL,                     -- 
    MaxDiscountAmount FLOAT NOT NULL,               -- 
    MinPurchaseAmount FLOAT NOT NULL,               -- 
    ApplicableTo CHAR(64) NOT NULL,                 -- 
    CounponCode CHAR(64) NOT NULL,                  -- 
    UsageLimit INT NOT NULL,                        -- 
    ValidFrom DATETIME NOT NULL,                    -- 
    ValidTo CHAR(64) NOT NULL,                       -- 
    ProductCategoriesId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductCategoriesId) REFERENCES product_categories(id),
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id),
    VendorsId CHAR(36) NOT NULL,
    FOREIGN KEY (VendorsId) REFERENCES vendors(id)
);

-- Model: Shoppingcart
-- Description: 

CREATE TABLE IF NOT EXISTS shopping_carts (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    Quantity INT NOT NULL,                          -- 
    UnitPrice FLOAT NOT NULL,                       -- 
    SpecialInstructions CHAR(64) NULL,              -- 
    AddedAt DATETIME NOT NULL,                       -- 
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id),
    VendorsId CHAR(36) NOT NULL,
    FOREIGN KEY (VendorsId) REFERENCES vendors(id),
    ProductVariantsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductVariantsId) REFERENCES product_variants(id)
);

-- Model: Inventory
-- Description: 

CREATE TABLE IF NOT EXISTS inventories (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    ChangeType VARCHAR(255) NOT NULL,               -- 
    QuantityChange INT NOT NULL,                    -- 
    QuantityBefore INT NOT NULL,                    -- 
    QuantityAfter INT NOT NULL,                     -- 
    ReferenceType VARCHAR(255) NOT NULL,            -- 
    Notes CHAR(64) NOT NULL,                         -- 
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id),
    ProductVariantsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductVariantsId) REFERENCES product_variants(id)
);

-- Model: Order
-- Description: 

CREATE TABLE IF NOT EXISTS orders (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    OrderNumber CHAR(64) NOT NULL,                  -- 
    DeliveryAddressId CHAR(36) NOT NULL,            -- 
    OrderStatus VARCHAR(255) NOT NULL,              -- 
    PaymentMethod VARCHAR(255) NOT NULL,            -- 
    DeliveryCharges FLOAT NOT NULL,                 -- 
    TotalAmount FLOAT NOT NULL,                     -- 
    PaymentStatus VARCHAR(255) NOT NULL,            -- 
    TaxAmount FLOAT NOT NULL,                       -- 
    DiscountAmount FLOAT NOT NULL,                  -- 
    SubTotal FLOAT NOT NULL,                        -- 
    EstimateddeliveryTime DATETIME NOT NULL,        -- 
    ActualDeliveryTime DATETIME NOT NULL,           -- 
    CancellationReason CHAR(64) NOT NULL,            -- 
    VendorsId CHAR(36) NOT NULL,
    FOREIGN KEY (VendorsId) REFERENCES vendors(id),
    DeliveryPartnerId CHAR(36) NOT NULL,
    FOREIGN KEY (DeliveryPartnerId) REFERENCES delivery_partners(id),
    DiscountsId CHAR(36) NOT NULL,
    FOREIGN KEY (DiscountsId) REFERENCES discounts(id)
);

-- AssociationTableName: Order_Delivery slots
-- Description: 

CREATE TABLE IF NOT EXISTS Order_Delivery slots (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    OrderId CHAR(36) NOT NULL,
    DeliverySlotsId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id),
    FOREIGN KEY (DeliverySlotsId) REFERENCES delivery_slots(id)
);


-- Model: OrderItems
-- Description: 

CREATE TABLE IF NOT EXISTS order_items (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    Quantity INT NOT NULL,                          -- 
    UnitPrice FLOAT NOT NULL,                       -- 
    TotalPrice FLOAT NOT NULL,                      -- 
    ItemName CHAR(64) NOT NULL,                      -- 
    OrderId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id),
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id),
    ProductVariantsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductVariantsId) REFERENCES product_variants(id)
);

-- Model: WalletTransactions
-- Description: 

CREATE TABLE IF NOT EXISTS wallet_transactions (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    TransactionType VARCHAR(255) NOT NULL,          -- 
    Amount FLOAT NOT NULL,                          -- 
    Description TEXT NOT NULL,                      -- 
    ReferenceOrderId CHAR(64) NOT NULL,             -- 
    PaymentMethod VARCHAR(255) NOT NULL,            -- 
    TransactionStatus VARCHAR(255) NOT NULL,         -- 
    UserWalletsId CHAR(36) NOT NULL,
    FOREIGN KEY (UserWalletsId) REFERENCES user_wallets(id),
    OrderId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id)
);

-- Model: OrderHistory
-- Description: 

CREATE TABLE IF NOT EXISTS order_histories (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    Status CHAR(64) NOT NULL,                       -- 
    PreviousStatus CHAR(64) NOT NULL,               -- 
    StatusNote CHAR(64) NOT NULL,                   -- 
    UpdatedBy CHAR(64) NOT NULL,                     -- 
    OrderId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id)
);

-- Model: UserReviews
-- Description: 

CREATE TABLE IF NOT EXISTS user_reviews (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    UserId CHAR(36) NOT NULL,                       -- 
    ReviewType CHAR(64) NOT NULL,                   -- 
    OverallRating INT NOT NULL,                     -- 
    FoodQualityRating INT NOT NULL,                 -- 
    PackagingRating INT NOT NULL,                   -- 
    ValueRating INT NOT NULL,                       -- 
    ServiceRating INT NOT NULL,                     -- 
    ReviewTitle CHAR(64) NOT NULL,                  -- 
    ReviewText TEXT NOT NULL,                        -- 
    VendorsId CHAR(36) NOT NULL,
    FOREIGN KEY (VendorsId) REFERENCES vendors(id),
    DeliveryPartnerId CHAR(36) NOT NULL,
    FOREIGN KEY (DeliveryPartnerId) REFERENCES delivery_partners(id),
    ProductsId CHAR(36) NOT NULL,
    FOREIGN KEY (ProductsId) REFERENCES products(id),
    OrderId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id)
);

-- Model: DiscountUsage
-- Description: 

CREATE TABLE IF NOT EXISTS discount_usages (
    id CHAR(36) PRIMARY KEY NOT NULL,               -- Primary key column
    DiscountAmount FLOAT NOT NULL,                  -- 
    UsedAt DATETIME NOT NULL,                        -- 
    DiscountsId CHAR(36) NOT NULL,
    FOREIGN KEY (DiscountsId) REFERENCES discounts(id),
    OrderId CHAR(36) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES orders(id)
);

