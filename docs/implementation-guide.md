# Implementation Guide (Spring Boot)

Building TMF-compliant microservices in Java/Spring Boot is highly efficient when using a **Multi-Module Maven Architecture**.

## Recommended Architecture

A typical TMF project should be split into a parent project with several sub-modules:

1. **`tmf-common-core`**: Contains shared logic like TMF630 error handling, security filters, and pagination utilities.
2. **`tmf-common-models`**: Contains the POJOs (Plain Old Java Objects) for resources like `RelatedParty`, `Amount`, etc.
3. **`tmf-api-specific`**: The actual service implementation (e.g., `tmf-api-customer`).

## Layering & Scaffolding

To maintain a sustainable architecture, follow a strict layering pattern within each module:

### 1. DTO Layer (`tmf-common-models`)
This layer should be **pure POJOs** with no dependencies on internal database entities. These are your "standardized" models that will be shared with external consumers.

### 2. Service Layer
Contains the core business logic. This layer maps your internal domain objects to the TMF DTOs using tools like **MapStruct**.

### 3. Controller Layer
Handles the REST interface, ensuring that the API paths (e.g., `/customerManagement/v4/customer`) match the TMF specification exactly.

## Example: Injecting a Shared Service

In your Spring Boot application module, you can inject a service from your library module just by adding it as a dependency in your `pom.xml`.

```xml
<dependency>
    <groupId>com.company.tmf</groupId>
    <artifactId>tmf-common-models</artifactId>
    <version>${project.version}</version>
</dependency>
```

Then, you can use those shared models in your controller:

```java
@RestController
@RequestMapping("/customerManagement/v4/customer")
public class CustomerController {

    @GetMapping("/{id}")
    public Customer getCustomer(@PathVariable String id) {
        // 'Customer' is imported from your shared library module
        return customerService.findById(id);
    }
}
```

## Project Scaffolding with Maven Archetypes

Instead of creating every microservice from scratch, use a **Maven Archetype** to generate a pre-configured TMF project structure.

1.  **Standard POM**: Pre-configured with Spring Boot parent and TMF dependencies.
2.  **Base Classes**: Default `TmfError` and `GlobalExceptionHandler`.
3.  **CI/CD Pipeline**: Pre-built `.github/workflows/deploy.yml`.

> [!TIP]
> Standardizing your scaffolding ensures that every microservice in your organization looks and behaves the same, drastically reducing onboarding time for new developers.

## Best Practices

1.  **API-First Development**: Always start by generating your Java code from the official TMF Swagger/OpenAPI specifications.
2.  **Strict Compliance**: Use the **TMF Conformance Test Kit (CTK)** during your CI/CD process to ensure your API remains compliant.
3.  **Internal vs Standard Models**: Keep your internal database entities separate from your TMF DTOs. Use a tool like **MapStruct** to map between them.
