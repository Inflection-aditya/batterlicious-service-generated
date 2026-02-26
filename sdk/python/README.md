
# Python SDK Package Creation and Installation Guide  

This guide walks you through creating, packaging, and installing a Python SDK.  

## Steps  

### 1. Create project directory structure  

Set up the project directory as shown below:  

```plaintext
sdk-latest/
│
├── src/
│   └── batterlicious_test/  # Folder name must match the package name
│       ├── api/
│       │   ├── user/
│       │   │   ├── __init__.py
│       │   │   ├── users.py       # All crud data
│       │   │   ├── user_model.py  # Parameters
│       │
│       ├── __init__.py
│       ├── authentication.py
│       ├── client.py
│
├── common/
│   ├── __init__.py
│   ├── cache_utils.py
│   ├── exceptions.py
│
├── tests/
│   ├── test_sdk.py
│
├── setup.py       # Setup file for package metadata
├── MANIFEST.in    # File for packaging instructions
├── README.md      # Project documentation

```

### 2. Create the common Folder
  Create a folder named common/ in the project root.
  Inside common/, add the following files:
```
  __init__.py
  cache_utils.py
  exceptions.py
```
3. Create the src Folder
- Create a folder named src/ in the project root.
- Inside src/, create a subfolder (e.g., batterlicious_test/) for the package.
- Add the following files inside src/batterlicious_test/:
  ```
  __init__.py
  authentication.py
  client.py
  users.py
  ```

4. Create the tests Folder
- Create a folder named tests/ in the project root.
- Inside tests/, add the file test_sdk.py for testing the package.

5. Set the PYTHONPATH Environment Variable
- Run the following command in your terminal:

  ```
  $env:PYTHONPATH="<your-package-source-directory>"
  ```

6. Run the Test Code
  - Run the test code using the following command:
    ```
    python src/tests/test_sdk.py
    ```

7. Create metadata files
- Add the following files to the project root.
  - `setup.py`: Contains metadata about the package.
  - `README.md`: Documentation for the package.
  - `MANIFEST.in`: Specifies additional files to include in the package.

8. Install required tools
- Install `setuptools` and wheel by running:

  ```
  pip install setuptools wheel
  ```

9. Build the Package
- Run the following command to generate the package:

  ```
  python setup.py sdist bdist_wheel
  ```

This will create the package files in the dist/ directory.

- Test the package in a new project
- Create a New Project Folder

- Create a new folder for testing the package.
- Set Up a Virtual Environment

- Run the following commands:

  ```
  python -m venv env
  
  env\Scripts\activate
  ```

- If above cmd not works then follow below steps 
  ```
  Get-ExecutionPolicy

  Set-ExecutionPolicy Unrestricted -Scope Process

  env\Scripts\activate
  ```

- Install the Package

- Install the generated .whl file:

  ```
  pip install D:\Work Projects\deft-source-new\deft-source\deft-source-api\deft.source.api\~\code\generated\Batterlicious service\26-02-26-15-32-22-0239\sdk\python\dist\batterlicious_test-0.1.0-py3-none-any.whl
  ```

- Install faker:

  ```
  pip install faker
  ```

- Add a Test File

- Create a file named tests.py in the new project folder.
- Run the Test File

- Execute the tests using:

  ```
  python tests.py
  ```

11. Uninstall the Package
- If you need to remove the package, run:

  ```
  pip uninstall batterlicious_test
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
