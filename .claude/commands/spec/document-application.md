# Document Application Command

Kommando för att generera omfattande applikationsbeskrivning för Spring Boot 3.x + Angular 20.x applikationer.

## Användning

```bash
/document-application
```

## Beskrivning

Detta kommando analyserar ett kodrepo med Spring Boot backend och Angular frontend och genererar en strukturerad onboarding-dokumentation för nya utvecklare och AI-agenter.

---

## Prompt

Analysera detta Spring Boot 3.x + Angular 20.x kodrepo och skapa en omfattande applikationsbeskrivning för onboarding av nya utvecklare och AI-agenter.

**Analysera följande:**

**Backend (Spring Boot 3.x):**
1. **Projektstruktur**: Maven/Gradle-konfiguration, modul-struktur
2. **Spring-komponenter**: Controllers, Services, Repositories, Entities
3. **Konfiguration**: application.yml/properties, profiler (dev, test, prod)
4. **Spring Security**: Säkerhetskonfiguration, JWT/OAuth2, roller
5. **Databas**: JPA entities, repositories, Liquibase/Flyway migrations
6. **REST API**: Endpoints, DTOs, MapStruct/ModelMapper
7. **Validering**: Bean Validation, custom validators
8. **Exception handling**: @ControllerAdvice, custom exceptions
9. **Tester**: JUnit 5, MockMvc, Testcontainers, integration tests

**Frontend (Angular 20.x):**
1. **Projektstruktur**: Modules, standalone components, app-struktur
2. **Komponenter**: Smart/dumb components, lifecycle hooks
3. **Services**: HTTP-client, state management, business logic
4. **Routing**: Route configuration, guards, lazy loading
5. **State Management**: Signals, NgRx/observables pattern
6. **Forms**: Reactive forms, validators
7. **HTTP interceptors**: Auth, error handling, loading states
8. **Tester**: Jasmine/Karma eller Jest, component tests

**Gemensamt:**
- API-kontrakt mellan frontend och backend
- Docker/Docker Compose setup
- CI/CD pipeline
- Befintlig dokumentation

**Generera dokumentation med följande struktur:**

## 1. ÖVERSIKT
- Applikationens syfte och målgrupp
- Huvudsakliga användningsfall
- Teknologistack:
  - **Backend**: Spring Boot 3.x, Java version, databas
  - **Frontend**: Angular 20.x, TypeScript version
  - **Build tools**: Maven/Gradle, npm/yarn
  - **Databas**: PostgreSQL/MySQL/etc med version
- Snabbstart för utvecklare (köra både frontend och backend)

## 2. ARKITEKTUR

### 2.1 Övergripande arkitektur
- C4 Context diagram (PlantUML)
- C4 Container diagram (PlantUML) - visa Angular app, Spring Boot API, databas
- Kommunikationsflöden mellan frontend och backend
- Viktiga arkitektoniska beslut

### 2.2 Backend-arkitektur (Spring Boot)
- Komponentdiagram (PlantUML)
- Lagerstruktur: Controller → Service → Repository
- Package-struktur och moduler
- Spring Boot starters som används
- Dependency injection-strategi
- Aspect-Oriented Programming (AOP) användning

### 2.3 Frontend-arkitektur (Angular)
- Komponentdiagram (PlantUML)
- App-struktur: core, shared, features
- Module vs standalone components-strategi
- State management approach
- Komponentarkitektur (smart/presentational)

## 3. DOMÄNMODELL

### 3.1 Backend Domain
- JPA Entities och relationer
- UML-klassdiagram (PlantUML)
- Entity lifecycle och cascading
- DTOs och mapping-strategi (Entity ↔ DTO)
- Value Objects och Aggregates

### 3.2 Frontend Models
- TypeScript interfaces/types (UML-klassdiagram med PlantUML)
- Domain models vs API models
- Enum och konstanter

### 3.3 Ordlista
- Viktiga domäntermer
- Affärsregler och validering

## 4. API & KOMMUNIKATION

### 4.1 REST API
- Base URL och versionering
- Endpoint-översikt grupperad per domän
- Request/Response-exempel (JSON)
- Sekvensdiagram för kritiska flöden (PlantUML)
- OpenAPI/Swagger dokumentation

### 4.2 Autentisering & Auktorisering
- Autentiseringsmekanism (JWT, OAuth2, Session)
- Sekvensdiagram för autentiseringsflöde (PlantUML)
- Token-hantering i Angular
- Spring Security-konfiguration
- Roller och permissions
- HTTP interceptor för auth

### 4.3 Felhantering
- Backend: Exception hierarchy, @ControllerAdvice
- Frontend: Error interceptor, global error handler
- HTTP-statuskoder och felmeddelanden
- Användarvänliga felmeddelanden

## 5. BACKEND (SPRING BOOT)

### 5.1 Projektstruktur
T.ex
```
src/main/java/com/example/app/
├── config/          # Spring Configuration
├── controller/      # REST Controllers
├── service/         # Business logic
├── repository/      # Data access
├── entity/          # JPA Entities
├── dto/             # Data Transfer Objects
├── mapper/          # Entity-DTO mapping
├── exception/       # Custom exceptions
├── security/        # Security config
└── util/            # Utility classes
```

### 5.2 Viktiga Spring-komponenter
- Controllers: Request mapping, validering, response entities
- Services: @Transactional, business logic
- Repositories: JPA queries, custom queries, specifications
- Configuration: @ConfigurationProperties, beans

### 5.3 Databas
- ER-diagram (PlantUML)
- Tabell-beskrivningar med kolumner
- Indexering och performance
- Liquibase/Flyway migrations
- application.yml datasource-konfiguration

### 5.4 Spring Security
- SecurityFilterChain konfiguration
- UserDetailsService implementation
- Password encoding
- CORS-konfiguration för Angular

### 5.5 Testning
- Unit tests: @SpringBootTest, @WebMvcTest, @DataJpaTest
- MockMvc för controller-tester
- Testcontainers för integration tests
- Test-profiler och konfiguration

## 6. FRONTEND (ANGULAR)

### 6.1 Projektstruktur
```
src/app/
├── core/            # Singleton services, guards, interceptors
├── shared/          # Shared components, directives, pipes
├── features/        # Feature modules/components
│   ├── feature1/
│   │   ├── components/
│   │   ├── services/
│   │   └── models/
├── layouts/         # Layout components
└── app.routes.ts    # Routing configuration
```

### 6.2 Viktiga Angular-koncept
- Standalone components vs modules
- Dependency Injection och services
- Signals vs Observables/RxJS
- Change detection strategy
- Lifecycle hooks som används

### 6.3 Routing
- Route-konfiguration
- Guards (CanActivate, CanDeactivate)
- Lazy loading-strategi
- Route resolvers

### 6.4 State Management
- Approach som används (Signals, Services, NgRx)
- Data flow genom applikationen (diagram med PlantUML eller Mermaid)
- Caching-strategi

### 6.5 HTTP & API-integration
- HttpClient setup
- Interceptors (auth, error, loading)
- Sekvensdiagram för API-anrop (PlantUML)
- Environment configuration
- Type-safe API services

### 6.6 Forms
- Reactive forms approach
- Custom validators
- Form state management
- Error handling och visning

### 6.7 Testning
- Unit tests: TestBed, component testing
- Service testing med HttpTestingController
- Mock data och fixtures
- Test coverage mål

## 7. UTVECKLINGSMILJÖ

### 7.1 Förutsättningar
- Java version (t.ex. Java 17+)
- Node.js och npm/yarn versioner
- Maven/Gradle version
- IDE-rekommendationer (IntelliJ, VS Code)
- Databas-setup

### 7.2 Backend Setup
```bash
# Klona repo
# Bygg med Maven/Gradle
# Kör migrations
# Starta Spring Boot
```
- Port (t.ex. 8080)
- Profiler (dev, test)
- Miljövariabler

### 7.3 Frontend Setup
```bash
# npm install
# ng serve
```
- Port (t.ex. 4200)
- Proxy-konfiguration till backend
- Environment files

### 7.4 Docker Setup
- docker-compose.yml för hela stacken
- Services: backend, frontend, databas
- Volumes och networking

### 7.5 Felsökning
- Backend: Spring Boot DevTools, logging
- Frontend: Angular DevTools, source maps
- Vanliga problem och lösningar

## 8. BYGGA & DEPLOYA

### 8.1 Backend Build
- Maven/Gradle build-kommandon
- JAR/WAR packaging
- Spring profiles för olika miljöer
- Externalized configuration

### 8.2 Frontend Build
- ng build för produktion
- Environment-specifika builds
- Build optimization (AOT, lazy loading)
- Output directory och assets

### 8.3 CI/CD
- Pipeline-steg (build, test, deploy)
- GitHub Actions/Jenkins/GitLab CI
- Artifact management
- Deployment till dev/staging/prod

### 8.4 Deployment
- Backend: JAR deployment, application server
- Frontend: Static hosting, nginx konfiguration
- Databas migrations i produktion
- Health checks och monitoring
- Deployment-diagram (PlantUML)

## 9. SÄKERHET

### 9.1 Backend Security
- Spring Security configuration
- CSRF protection
- CORS settings
- Input validation (Bean Validation)
- SQL injection prevention (JPA)
- Secrets management

### 9.2 Frontend Security
- XSS prevention (Angular sanitization)
- Token storage (HttpOnly cookies vs localStorage)
- Route guards
- Content Security Policy

## 10. OPERATIVA ASPEKTER

### 10.1 Logging
- Backend: Logback/SLF4J konfiguration
- Frontend: Console logging strategi
- Log levels per miljö
- Structured logging

### 10.2 Monitoring
- Spring Boot Actuator endpoints
- Health checks
- Metrics (Micrometer/Prometheus)
- Performance monitoring (APM)

### 10.3 Prestanda
- Backend: Caching, query optimization, connection pooling
- Frontend: Lazy loading, OnPush change detection, trackBy
- API response times
- Databas-indexering

## 11. UTVECKLINGSPROCESS

### 11.1 Git Workflow
- Branching-strategi (Git Flow, trunk-based)
- Commit-konventioner
- PR-process

### 11.2 Code Style
- Backend: Java code style, Checkstyle/SpotBugs
- Frontend: ESLint, Prettier konfiguration
- EditorConfig

### 11.3 Code Review
- Review checklist
- Vad ska granskas
- Definition of Done

### 11.4 Versioning & Release
- Semantic versioning
- Changelog
- Release process

**Diagramriktlinjer:**
- **Använd PlantUML som primärt verktyg** för alla UML-diagram, ER-diagram, sekvensdiagram, komponentdiagram, och C4-diagram
- PlantUML är föredraget för:
  - Klassdiagram
  - Sekvensdiagram
  - Komponentdiagram
  - ER-diagram (entity relationship)
  - C4 Context och Container diagrams
  - Deployment-diagram
  - Use case-diagram
- **Använd Mermaid endast** om PlantUML inte kan rendera det du vill illustrera eller om diagramtypen inte stöds väl i PlantUML
- Exempel på när Mermaid kan vara lämpligt:
  - Vissa typer av flödesdiagram med speciell styling
  - Gantt-diagram
  - Git-grafer
  - State diagrams med komplex styling
- Alla diagram ska vara välformaterade och inkludera:
  - Tydlig titel
  - Läsbar storlek på text
  - Förklarande kommentarer där det behövs
  - Färgkodning om det förbättrar förståelsen

**Format:**
- Använd Markdown
- Skapa PlantUML-diagram som standard (i fenced code blocks med ```plantuml)
- Inkludera faktiska kodexempel från repot (controllers, services, components)
- Markera TODO om information saknas
- Lägg till relativa länkar till filer i repot

**För AI-agenter, inkludera även:**
- YAML-metadata block i början med:
  - Teknologiversioner
  - Viktiga dependencies
  - API base URLs per miljö
- OpenAPI schema om tillgängligt
- Exempel på vanliga utvecklingsuppgifter:
  - Skapa ny endpoint (backend)
  - Skapa ny feature (frontend)
  - Lägg till ny entity och migration

**Output:**
Skapa `ONBOARDING.md` i projektets rot med den genererade dokumentationen.

Börja med att:
1. Analysera pom.xml/build.gradle och package.json för att identifiera versioner och dependencies
2. Undersök backend package-struktur
3. Undersök Angular app-struktur
4. Identifiera API-endpoints
5. Analysera databas-schema

Fråga sedan om det är något specifikt område som bör prioriteras eller fördjupas.
