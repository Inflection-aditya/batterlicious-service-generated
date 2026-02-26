
# NODE SDK Package Creation and Installation Guide 

This guide walks you through creating, packaging, and installing a Node SDK.  

## Steps 

### Create project directory structure
```
sdk/node/
|-- docs/
|   |-- api_endpoint_1.md
|   |-- api_endpoint_2.md
|   
|-- src/
|   |-- api/
|   |   |-- api_endpoint_1/
|   |   |   |-- api_endpoint_1.model.ts
|   |   |   |-- api_endpoint_1.ts
|   |   |-- api_endpoint_2/
|   |   |   |-- api_endpoint_2.model.ts
|   |   |   |-- api_endpoint_2.ts
|   |   |-- authentication.ts
|   |   |-- client.ts
|   |   |-- sdk.ts
|   |-- common/
|   |   |-- cache_utils.ts
|   |   |-- exceptions.ts
|   |
|   |-- config.json
|   |-- index.ts
|
|-- package.json
|-- tsconfig.json
|-- README.md
```

Set up the project directory as shown below: 
### 1. Initialize Project
```
npm install
```
Create tsconfig.json with recommended settings
```
{
  "compilerOptions": {
    "target": "es2018",
    "module": "commonjs",
    "declaration": true,
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

### 2. Create the common Folder
  Create a folder named common/ in the project root.
  Inside common/, add the following files:
```
  cache_utils.ts
  exceptions.ts
 ```
 ### 3. Create the src Folder
 - Create a folder named Batterlicious service/src/ in the project root path (e.g. ).
 - Inside Batterlicious service/src/, create a subfolder (eg., api/) for the package.
 - Add the following files inside Batterlicious service/src/api/:
 ```
  api.client.ts
  authentication.service.ts
  sdk.ts
```

### 4. Create the tests Folder
- Create a folder named tests/ in the project root.
- Inside tests/, add the file sdk.test.ts for testing the package.

### 5. Update to path in Terminal
```
  /path/to/code/cd sdk
  /path/to/code/sdk cd node 
```

### 6. Compile TypeScript Code to JavaScript Code
- Run code using the following command:
```
  npm run build 
```
### 7. Create metadata files
- Add the following files to the project root.
    - `package.json`: Defines project metadata
    - `README.md`: Documentation for the package.
    - `tsconfig.json`: TypeScript compiler settings

### 8. Build the Package
- Run the following command to generate the package:
```
npm pack 
```
This will create the package files in the root folder

- Test the package in a new project
- Create a New Project Folder
- Create a new folder for testing the package.
- Install the Package
- Run the following commands:
```
 npm init -y
 npm install /path/to/Batterlicious service-0.1.0.tgz
```
```
 npm install Batterlicious service\Batterlicious service-0.1.0.tgz
```

### 9. Usage
-  Import the SDK
``` 
import { SDK } from "Batterlicious service"; 

or

import { SDK } from "Batterlicious service"/src/api/sdk
```

### 10. Uninstallation & Cleanup
-  Uninstall the SDK from a Project
```
npm uninstall Batterlicious service
```

## API Documentation
- [delivery_charges](docs/delivery_charges.md)
- [delivery_partners](docs/delivery_partners.md)
- [delivery_slots](docs/delivery_slots.md)
- [discounts](docs/discounts.md)
- [discount_usages](docs/discount_usages.md)
- [inventories](docs/inventories.md)
- [orders](docs/orders.md)
- [order_delivery_slots](docs/order_delivery_slots.md)
- [order_histories](docs/order_histories.md)
- [order_items](docs/order_items.md)
- [otp_verifications](docs/otp_verifications.md)
- [payment_methods](docs/payment_methods.md)
- [products](docs/products.md)
- [product_categories](docs/product_categories.md)
- [product_variants](docs/product_variants.md)
- [shoppingcarts](docs/shoppingcarts.md)
- [subscription_plans](docs/subscription_plans.md)
- [users_addresses](docs/users_addresses.md)
- [user_notifications](docs/user_notifications.md)
- [user_reviews](docs/user_reviews.md)
- [user_subscriptions](docs/user_subscriptions.md)
- [user_wallets](docs/user_wallets.md)
- [vendors](docs/vendors.md)
- [wallet_transactions](docs/wallet_transactions.md)
