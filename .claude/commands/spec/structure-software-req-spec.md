/structure-software-req-spec

BESKRIVNING:
Strukturerar ostrukturerade krav till en formell kravspecifikation enligt IEEE 830/29148
kombinerad med Use Cases och UML-domänmodeller. Kommandot analyserar råtext med krav och skapar:
1. En fullständig kravspecifikation enligt IEEE-standard
2. Use Case-modeller för viktiga funktioner
3. En UML-domänklassmodell baserad på identifierade entiteter och relationer

ANVÄNDNING:
/structure-software-req-spec [FLAGGOR] <FILSÖKVÄG>

FLAGGOR:
--output=<filsökväg>     Specificera utdatafil (standard: kravspec.md)
--format=<format>        Utdataformat: markdown/html/docx (standard: markdown)
--detail=<nivå>          Detaljnivå: high/medium/low (standard: medium)
--diagrams=<typ>         UML-diagramtyper: all/domain/usecase/sequence (standard: all)
--template=<mall>        Specificera mallfil (valfritt)

EXEMPEL:
/structure-software-req-spec krav.txt
/structure-software-req-spec --output=spec.md --format=markdown --detail=high --diagrams=all raw_requirements.txt
/structure-software-req-spec --template=min_mall.md ostrukturerade_krav.txt

PROCESS:
1. Läser ostrukturerade krav från angiven fil
2. Analyserar texten för att identifiera:
    - Systembeskrivning och omfattning
    - Funktionella och icke-funktionella krav
    - Aktörer/användare och deras mål
    - Domänentiteter, attribut och relationer
3. Strukturerar informationen enligt IEEE 830/29148
4. Skapar Use Cases för identifierade funktioner
5. Genererar UML-domänklassmodell med PlantUML-syntax
6. Levererar en komplett kravspecifikation i önskat format

UTDATA:
En strukturerad kravspecifikation innehållande:
- Formell IEEE 830/29148 dokumentstruktur
- Use Case-diagram och beskrivningar
- UML-domänklassmodell
- Spårbarhet mellan krav, use cases och klasser
