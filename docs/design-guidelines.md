# TMF630 Design Guidelines

**TMF630** (REST API Design Guidelines) is the "bible" for how TMF APIs should be structured. It ensures that regardless of whether you are looking at a Billing API or a Network API, the experience remains consistent.

## Core Principles

### 1. Standard Error Handling
TMF mandates a specific error object in the response body for all non-2xx status codes.

```json
{
  "code": "400",
  "reason": "Invalid parameter",
  "message": "The provided customerId is not a valid UUID",
  "status": "400",
  "referenceError": "https://example.com/errors/400"
}
```

### 2. Filtering and Attribute Selection
To save bandwidth and improve performance, TMF APIs support selective attribute fetching.

- **`?fields=id,name`**: Only return the `id` and `name` attributes.
- **`?limit=10&offset=0`**: Standard pagination.

### 3. Asynchronous Operations
If a request takes a long time to process (like a complex Order), the API should return a `202 Accepted` with a link to a `Monitor` or `Task` resource to track progress.

### 4. JSON Merge Patch
For updates, TMF prefers `PATCH` requests using the **RFC 7396 (JSON Merge Patch)** standard. This allows you to update only the fields you provide in the request.

## Consistency across the suite

By following TMF630, your organization ensures:
- **Developer Familiarity**: A developer who learns one TMF API can immediately understand another.
- **Client Predictability**: Automated clients can handle errors and pagination the same way for every service.
- **Regulatory Compliance**: Many telecom regulations now favor standardized API implementations.
