/structure-agile-req-spec

BESKRIVNING:
Strukturerar ostrukturerade krav till en specifikation
med
* UML-domänmodell
* Beteende beskrivet med 
  * Use Cases enligt OOSE (Ivar Jacobson et al)
  * _operation model_ enligt Fusion-metoden (Derek Coleman et al) 


Kommandot analyserar råtext med krav och skapar:
1. Beteende-modell för viktiga funktioner
2. En UML-domänklassmodell baserad på identifierade entiteter och relationer

ANVÄNDNING:
/structure-agile-req-spec [FLAGGOR] <FILSÖKVÄG>

FLAGGOR:
--output=<filsökväg>     Specificera utdatafil (standard: kravspec.md)
--format=<format>        Utdataformat: markdown/html/docx (standard: markdown)
--detail=<nivå>          Detaljnivå: high/medium/low (standard: medium)
--diagrams=<typ>         UML-diagramtyper: all/domain/usecase/sequence (standard: all)
--template=<mall>        Specificera mallfil (valfritt)

EXEMPEL:
/structure-agile-req-spec krav.txt
/structure-agile-req-spec --output=spec.md --format=markdown --detail=high --diagrams=all raw_requirements.txt
/structure-agile-req-spec --template=min_mall.md ostrukturerade_krav.txt

PROCESS:
1. Läser ostrukturerade krav från angiven fil
2. Analyserar texten för att identifiera:
    - Systembeskrivning och omfattning
    - Funktionella och icke-funktionella krav
    - Aktörer/användare och deras mål
    - Domänentiteter, attribut och relationer
3. Skapar Use Cases för identifierade funktioner
4. Skapar _operation model_ för identifierade funktioner
5. Genererar UML-domänklassmodell med PlantUML-syntax
6. Levererar en komplett kravspecifikation i önskat format

UTDATA:
En strukturerad kravspecifikation innehållande:
- Use Case-diagram och beskrivningar
- _operation model_-schemas och beskrivningar
- UML-domänklassmodell
- Spårbarhet mellan krav, use cases och klasser
