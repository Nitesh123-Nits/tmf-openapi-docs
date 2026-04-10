# Common TMF APIs

The TM Forum ecosystem includes over 60 APIs. However, most telecom transformations start with a core set of "Essential" APIs.

## 1. TMF622 - Product Ordering
Used to manage the lifecycle of a product order, from creation and modification to completion.
- **Key Resources**: `ProductOrder`, `OrderMilestone`, `Note`.
- **Use Case**: Buying a new iPhone and a 5G plan.

## 2. TMF629 - Customer Management
Standardizes how customer data is captured and managed.
- **Key Resources**: `Customer`, `ContactMedium`.
- **Use Case**: Updating a customer's billing address or preferences.

## 3. TMF632 - Party Management
Manages information about individuals or organizations (Parties).
- **Key Resources**: `Individual`, `Organization`, `RelatedParty`.
- **Use Case**: Linking a "Customer" (a business role) to an "Individual" (the legal entity).

## 4. TMF620 - Product Catalog
Exposes the products and services that a service provider offers to the market.
- **Key Resources**: `ProductOffering`, `Category`, `Price`.
- **Use Case**: Browsing available internet plans on a telecom website.

## 5. TMF666 - Account Management
Manages billing accounts and financial information.
- **Key Resources**: `BillingAccount`, `FinancialAccount`.
- **Use Case**: Checking the balance or credit limit for a customer.
