# Module Management & Distribution

To truly achieve a "One-Stop" solution, you must be able to share your standardized TMF modules across multiple applications and websites. This guide covers how to build, version, and distribute your libraries.

## 1. Local Development (The Developer Loop)

When you are working on a shared library (like `tmf-common-models`) and want to see the changes in your website project immediately, you use the local Maven repository.

### Build and Install Locally
Run this command in your library module:

```bash
mvn clean install
```

This command:
1.  **Compiles** your code.
2.  **Packages** it into a JAR.
3.  **Copies** it to your `~/.m2/repository` directory.

Any other project on your machine can now use this library by adding the dependency to its `pom.xml`.

## 2. Remote Distribution (Enterprise Setup)

For production and team sharing, you should deploy your JARs to a remote repository manager like **Sonatype Nexus**, **JFrog Artifactory**, or **GitHub Packages**.

### Configure `pom.xml`
In your parent `pom.xml`, add the distribution management section:

```xml
<distributionManagement>
    <repository>
        <id>internal-repo</id>
        <name>Internal Releases</name>
        <url>https://nexus.company.com/repository/maven-releases/</url>
    </repository>
    <snapshotRepository>
        <id>internal-snapshots</id>
        <name>Internal Snapshots</name>
        <url>https://nexus.company.com/repository/maven-snapshots/</url>
    </snapshotRepository>
</distributionManagement>
```

### Deploy to Remote
Run this command to push your library to the team:

```bash
mvn clean deploy
```

## 3. Importing into Your Website

Once your module is deployed, importing it into your website's backend is straightforward.

### Adding the Dependency
In the `pom.xml` of your website application:

```xml
<dependency>
    <groupId>com.tmf.portal</groupId>
    <artifactId>tmf-common-models</artifactId>
    <version>1.0.0</version>
</dependency>
```

### Best Practice: The BOM (Bill of Materials)
To ensure all your microservices use the same version of TMF libraries, create a **TMF BOM** project.

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>com.tmf.portal</groupId>
            <artifactId>tmf-common-models</artifactId>
            <version>${tmf.version}</version>
        </dependency>
        <!-- Add other modules here -->
    </dependencies>
</dependencyManagement>
```

Your website simply needs to import the BOM once to manage all TMF-related versions centrally.

## 4. Versioning Strategy
- **Snapshots (`-SNAPSHOT`)**: For active development. Changes are updated frequently.
- **Releases**: Immutable versions (e.g., `1.0.0`). Once published, they should never change.

> [!TIP]
> Always increment your version number after a release to avoid conflicts and ensure that your website consumers know they are getting the latest standardized features.
