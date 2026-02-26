
# SDK Demo: Creating and testing .NET SDK package

This guide walks you through the steps to create a .NET SDK, build it, package it as a NuGet `.nupkg` file, and test it locally.

## Project structure

plaintext
```
batterlicious_test/
│
├── src/
│   ├── api/
│   │   ├── user/
│   │   │   ├── UserService.cs
│   │   │   ├── UserModel.cs
│   │   │   └── UserModelValidation.cs
|   |   ├──ApiClient.cs
|   |   ├──AuthentiationService.cs
|   |   ├──SDK.cs
├── common/
│   │   │   ├── CacheUtils.cs
│   │   │   ├── Exceptions.cs
│   │   │   └── ValidationHelper.cs
├── appsettings.json
├── Program.cs
├── batterlicious_test.csproj   
│   
├── batterlicious_test.sln    # Solution file
└── README.md       # Documentation
```

### Step 01: Create the project directory structure
```
batterlicious_test/
│
├── src/
│   ├── api/
│   ├── common/
├── appsettings.json
├── Program.cs
├── batterlicious_test.csproj
├── batterlicious_test.sln
└── README.md
```

### Step 02: Create a new class library
- Syntax
	```
	dotnet new classlib -n <ProjectName>
	cd <ProjectName>
	```

- Command
	```
	dotnet new classlib -n batterlicious_test
	cd batterlicious_test
	```

### Step 03: Add code to your SDK

- `ActionPlanService.cs` — Contains logic for handling action plans.
- `AnimationService.cs` — Logic for managing animations.
- `UserService.cs` — Logic for user management.

### Step 04: Update the csproj file
```
<PropertyGroup>
	<OutputType>Exe</OutputType>
	<TargetFramework>net8.0</TargetFramework>
	<ImplicitUsings>enable</ImplicitUsings>
	<Nullable>enable</Nullable>
	<RootNamespace>batterlicious_test</RootNamespace>
	<GeneratePackageOnBuild>true</GeneratePackageOnBuild>
	<PackageId>batterlicious_test</PackageId>
	<Version>1.0.0</Version>
	<Authors>Your Name</Authors>
	<Description>A demo SDK package for testing</Description>
	<PackageLicenseExpression>MIT</PackageLicenseExpression>
	<RepositoryUrl>https://github.com/yourrepo</RepositoryUrl>
</PropertyGroup>
```

### Step 05: Build and test the SDK
```	
cd batterlicious_test

dotnet build

dotnet run
```	

### Generate the sln <!-- If sln not generated -->
```
cd ..
dotnet new sln
dotnet sln add path/to/your/project.csproj

dotnet sln add D:\Work Projects\deft-source-new\deft-source\deft-source-api\deft.source.api\~\code\generated\Batterlicious service\26-02-26-15-32-22-0239\sdk\dotnet\batterlicious_test\batterlicious_test.csproj
```

### Step 06: Pack the SDK into a nuGet package
```
cd batterlicious_test
dotnet build --configuration Release   
dotnet pack --configuration Release --output ./Package
```

### Step 07: Test the package locally
```
dotnet nuget list source
dotnet nuget add source ./Package --name LocalPackage
```

### Step 08: Create a new project to test the package:

- Syntax
	```
	dotnet new console -n <ProjectName>
	cd <ProjectName>
	```
- Command
	```
	dotnet new console -n test.sdk.package
	cd test.sdk.package
	```

- Syntax add package
	```
	dotnet add package <package-name> --version <version> --source <source-path>
	```

- Command
- dotnet add package batterlicious_test --version 1.0.0 --source ../Package OR
- dotnet add package batterlicious_test --version 1.0.0 --source "D:\Work Projects\deft-source-new\deft-source\deft-source-api\deft.source.api\~\code\generated\Batterlicious service\26-02-26-15-32-22-0239\sdk\dotnet\batterlicious_test\Package" OR
- dotnet add package batterlicious_test --version 1.0.0 --source LocalPackage

- write test package code in -> program.cs file
- dotnet build
- dotnet run

### Step 09: Uninstall the package
- syntax
	```
	dotnet remove package <package-name>
	```
- command
	```
	dotnet remove package batterlicious_test
	```

### Step 10: Clear NuGet cache

- If there are any issues with the package, you can clear the NuGet cache
	```
	dotnet nuget locals all --clear
	```	

### Install required NuGet packages -> use in -step 3
- dotnet add package Microsoft.Extensions.Configuration
- dotnet add package Microsoft.Extensions.Configuration.UserSecrets
- dotnet add package Microsoft.Extensions.DependencyInjection
- dotnet add package Bogus
- dotnet add package FluentValidation
- dotnet add package Newtonsoft.Json
	
### Remove local package source (Optional)
```
dotnet nuget remove source LocalPackage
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
