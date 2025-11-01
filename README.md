# Task Monitor Application

En Node.js TypeScript-applikation som övervakar filändringar i task-kataloger och automatiskt exekverar Gemini-kommandon när `*.last-executed` filer ändras.

## Funktioner

- Scannar `./tasks/{taskID}/` kataloger rekursivt
- Grupperar filer per task-ID
- Jämför modifieringstider mot `*.last-executed` filer
- **Exekverar automatiskt Gemini-kommandon** när `*.last-executed` filer ändrats
- Kör automatiskt var 60:e sekund (konfigurerbart)
- Omfattande loggning av alla operationer

## Arkitektur

Projektet följer **Hexagonal Architecture (Ports & Adapters)** och **Domain-Driven Design (DDD)**:

```
src/
├── domain/              # Domänlogik (TaskGroup value object)
├── application/         # Use cases (Services och Scheduler)
├── infrastructure/      # Adapters (FileSystem, Logger)
└── index.ts            # Huvudapplikation med DI
```

## Installation

```bash
npm install
```

## Konfiguration

Kopiera `.env.example` till `.env` och anpassa vid behov:

```bash
cp .env.example .env
```

Tillgängliga miljövariabler:
- `TASKS_PATH`: Sökväg till tasks-katalog (default: `./tasks`)
- `SCAN_INTERVAL_MS`: Scanningsintervall i millisekunder (default: `60000`)

## Användning

### Development mode
```bash
npm run dev
```

### Bygg och kör
```bash
npm run build
npm start
```

### Kör tester
```bash
npm test
```

### Kodtäckning
```bash
npm run test:coverage
```

## Filstruktur för Tasks

Skapa tasks enligt följande struktur:

```
tasks/
├── 00001/
│   ├── requirements.md
│   ├── design-ux.last-executed
│   └── implement.last-executed
└── 00002/
    ├── spec.yaml
    └── test.last-executed
```

- Varje task har sin egen katalog under `./tasks/` (t.ex. `00001`, `task-xyz`)
- `*.last-executed` filer används som triggers för kommandoexekvering
- Filnamnet före `.last-executed` blir action-namnet (t.ex. `design-ux`, `implement`, `test`)
- När en `*.last-executed` fil modifieras exekveras motsvarande Gemini-kommando

## Kommandoexekvering

När systemet detekterar att en `*.last-executed` fil har ändrats, byggs och exekveras ett kommando:

### Kommandomall
```bash
gemini --model gemini-2.5-flash -y /auto-agent:{action} {description}
```

### Exempel

För filen `tasks/00001/design-ux.last-executed`:
```bash
gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design
```

### Fördefinierade Actions

- `design-ux` → "ta fram UX-design"
- `implement` → "implementera funktionalitet"
- `test` → "skapa tester"
- `deploy` → "deploya applikation"
- `review` → "granska kod"

För custom actions genereras beskrivningen automatiskt från action-namnet.

## Exempel på output

```
[INFO] 2025-01-01T12:00:00.000Z - Starting Task Monitor Application
[INFO] 2025-01-01T12:00:00.001Z - Monitoring directory: ./tasks
[INFO] 2025-01-01T12:00:00.002Z - Scan interval: 60000ms (60s)
[INFO] 2025-01-01T12:00:00.010Z - Task Monitor Application started successfully
[INFO] 2025-01-01T12:00:00.015Z - Scanning 2 tasks for changes
[INFO] 2025-01-01T12:00:00.020Z - [task-1] Modified file: ./tasks/task-1/data.json
[INFO] 2025-01-01T12:00:00.021Z - [task-1] Modified file: ./tasks/task-1/script.js
```

## Design Patterns

### Domain-Driven Design
- **Value Object**: `TaskGroup` - Immutable representation av task med filer
- **Application Service**: `TaskScannerService`, `ChangeDetectorService` - Orkestrerar use cases
- **Domain Service**: Logik för filgruppering och ändringsdetektering

### Hexagonal Architecture
- **Ports**: `IFileSystemPort`, `ILoggerPort` - Abstraktioner för externa system
- **Adapters**: `NodeFileSystemAdapter`, `ConsoleLoggerAdapter` - Konkreta implementationer

### SOLID Principles
- **Single Responsibility**: Varje klass har ett tydligt ansvar
- **Open/Closed**: Öppen för extension via ports/adapters
- **Liskov Substitution**: Adapters kan bytas ut transparent
- **Interface Segregation**: Små, fokuserade interfaces
- **Dependency Inversion**: Beroenden pekar mot abstraktioner

### Funktionell Programmering
- Immutable data structures (ReadonlyArray, ReadonlyMap)
- Pure functions där möjligt
- Funktionell komposition
- Minimala side effects (isolerade till logger och scheduler)

## Kodkvalitet

- TypeScript strict mode aktiverat
- 100% testtäckning för business logic
- Cyklomatisk komplexitet < 10
- TDD (Test-Driven Development) approach
- ESLint & Prettier konfiguration

## Licens

ISC
