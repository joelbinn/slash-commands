/testspec

BESKRIVNING:
Genererar en omfattande testspecifikation baserat på en kravspecifikation med funktionella krav.
Kommandot analyserar funktionella krav och skapar:
1. Testfall med testscenarier för varje funktionellt krav
2. Teststrategier och -metoder för olika testnivåer
3. Testmiljökrav och testdata
4. Spårbarhet mellan krav och tester
5. Acceptanskriterier för testgodkännande

ANVÄNDNING:
/testspec [FLAGGOR] <FILSÖKVÄG_TILL_KRAVSPEC>

FLAGGOR:
--output=<filsökväg>          Specificera utdatafil (standard: testspecifikation.md)
--format=<format>             Utdataformat: markdown/html/docx/excel (standard: markdown)
--level=<nivå>                Testnivåer att inkludera: unit/integration/system/acceptance/all (standard: all)
--coverage=<täckning>         Önskad testtäckning: basic/medium/comprehensive (standard: medium)
--traceability=<bool>         Inkludera spårbarhetsmappning (standard: true)
--negative=<andel>            Andel negativa testfall: 0-100 (standard: 30)
--automation=<bool>           Inkludera automationsinstruktioner (standard: true)
--data=<detaljnivå>           Testdataspecifikation: minimal/detailed (standard: detailed)
--template=<mall>             Specificera mallfil (valfritt)
--include-ci=<bool>           Inkludera CI/CD integrationsdetaljer (standard: false)

EXEMPEL:
/testspec kravspecifikation.md
/testspec --output=test_plan.md --coverage=comprehensive funktionella_krav.txt
/testspec --level=system,acceptance --automation=true --data=detailed krav.md

PROCESS:
1. Analyserar den angivna kravspecifikationen och extraherar:
    - Funktionella krav som ska testas
    - Systemets beteende och begränsningar
    - Affärsregler och valideringsregler
    - Gränssnittsspecifikationer
2. Genererar testfall för varje funktionellt krav med:
    - Positiva testscenarier (förväntat beteende)
    - Negativa testscenarier (felhantering)
    - Gränsvärdestester
    - Prestanda- och lasttester (om tillämpligt)
3. Definierar testmiljökrav och testdata
4. Skapar spårbarhetsmatris mellan krav och testfall
5. Utformar acceptanskriterier för testgodkännande
6. Specificerar riktlinjer för testautomation (om valt)
7. Sammanställer den kompletta testspecifikationen

UTDATA:
En strukturerad testspecifikation innehållande:
- Testöversikt och omfattning
- Testmetodik och strategi
- Testnivåer och -typer:
    * Enhetstester
    * Integrationstester
    * Systemtester
    * Acceptanstester
- Detaljerade testfall för varje funktionellt krav:
    * Testfall-ID
    * Testfall-beskrivning
    * Testförutsättningar
    * Testdata
    * Teststeg
    * Förväntat resultat
    * Faktiskt resultat (blank för framtida användning)
    * Teststatus (blank för framtida användning)
- Testmiljökrav och förutsättningar
- Testdataspecifikationer
- Spårbarhetsmatris mellan krav och testfall
- Acceptanskriterier
- Testautomationsriktlinjer (om valt)
- CI/CD integrationsinstruktioner (om valt)

ÖVRIGA FUNKTIONER:
- Automatisk kategorisering av testfall efter testtyp
- Generering av testfall-ID baserat på krav-ID för spårbarhet
- Förslag på testdatavärden för olika inmatningstyper
- Prioritering av testfall baserat på kravprioritet
- Identifiering av beroenden mellan testfall
