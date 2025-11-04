/spec:fusionspec

BESKRIVNING:
Strukturerar ostrukturerade krav till en formell kravspecifikation enligt The Fusion Method,
kompletterad med UML-domänmodeller och säkerhetsavsnitt. Kommandot analyserar råtext med krav och skapar:
1. En strukturerad kravspecifikation med Fusion Method's Operation Model Schemas
2. UML-domänklassdiagram i PlantUML-format
3. Ett arkitekturdiagram enligt C4-modellen, vilken placerar den kravställda applikationen/delfunktionen i sitt sammanhang
3. Dedikerade säkerhetsavsnitt för dataskydd, autentisering och auktorisering

Alla former av diagram skall skrivas med PlantUML.

ANVÄNDNING:
/spec:fusionspec <INPUTFIL> <OUTPUTFIL>

EXEMPEL:
/spec:fusionspec krav.txt fusion-krav.md

PROCESS:
1. Läser ostrukturerade krav från angiven <INPUTFIL>>
2. Analyserar texten för att identifiera:
    - Systembeskrivning och omfattning
    - Operationer/händelser i systemet
    - Aktörer och externa enheter
    - Domänentiteter, attribut och relationer
    - Säkerhetskrav och sårbarheter
3. Strukturerar informationen enligt Fusion Method:
    - Objektmodell (Object Model) med entiteter och relationer
    - Operationsmodell (Operation Model) med schema för varje operation
    - Livscykelmodell (Lifecycle Model) för objekt (om applicerbart)
4. Genererar PlantUML-kod för domänklassdiagram
5. Skapar dedikerade säkerhetsavsnitt
6. Levererar en komplett kravspecifikation i önskat format i anigiven <OUPUTFIL>

UTDATA:
En strukturerad kravspecifikation innehållande:
- Systembeskrivning och omfattning
- Objektmodell med domänklasser och relationer (PlantUML)
- Operationsmodeller enligt Fusion Method med:
    * Operationsnamn och beskrivning
    * Deltagande objekt
    * Input/Output
    * Pre- och post-villkor
    * Felhantering
- Säkerhetsavsnitt med:
    * Dataklassificering
    * Autentiseringsmekanismer
    * Auktoriseringskrav
    * Säkerhetsrisker och motåtgärder
- Spårbarhet mellan operationer och domänobjekt
