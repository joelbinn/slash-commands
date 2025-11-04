/uxspec

BESKRIVNING:
Konverterar en kravspecifikation med funktionella krav till en omfattande UX-designspecifikation
med wireframes och skisser i PlantUML. Kommandot analyserar funktionella krav och skapar:
1. Användarkaraktärer (personas) baserat på målgruppsanalyser
2. Användarflöden och interaktionsdesign
3. Wireframes för alla viktiga gränssnittselement i PlantUML
4. Navigationshierarki och informationsarkitektur
5. Design guidelines och tillgänglighetsrekommendationer

ANVÄNDNING:
/uxspec [FLAGGOR] <FILSÖKVÄG_TILL_KRAVSPEC>

FLAGGOR:
--output=<filsökväg>        Specificera utdatafil (standard: ux_designspec.md)
--format=<format>           Utdataformat: markdown/html/docx (standard: markdown)
--personas=<antal>          Antal personas att generera (standard: 3)
--detail=<nivå>             Detaljnivå på wireframes: low/medium/high (standard: medium)
--accessibility=<nivå>      Tillgänglighetsöverväganden: basic/wcag-a/wcag-aa (standard: wcag-aa)
--platform=<plattform>      Målplattform: web/mobile/desktop/responsive (standard: responsive)
--colorscheme=<schema>      Färgschema: monochrome/color-coded (standard: monochrome)
--interactions=<bool>       Inkludera interaktionsdetaljer i wireframes (standard: true)

EXEMPEL:
/uxspec kravspec.md
/uxspec --output=ux_design.md --format=markdown --detail=high kravspec.txt
/uxspec --platform=mobile --personas=2 --detail=low funktionella_krav.md

PROCESS:
1. Analyserar den angivna kravspecifikationen och extraherar:
    - Funktionella krav för användargränssnittet
    - Målgruppsinformation
    - Användningsmönster och mål
    - Systembegränsningar
2. Genererar användarkaraktärer (personas) baserat på målgruppsanalysen
3. Utformar användarflöden för huvudsakliga användningsfall
4. Skapar informationsarkitektur och navigationsstruktur
5. Genererar wireframes i PlantUML (Salt-syntax) för alla viktiga vyer
6. Definierar designprinciper och riktlinjer
7. Dokumenterar tillgänglighetsrekommendationer
8. Sammanställer den kompletta UX-designspecifikationen

UTDATA:
En strukturerad UX-designspecifikation innehållande:
- Projektöversikt och designmål
- Användarkaraktärer med mål, behov och beteendemönster
- Användarflödesdiagram för huvudsakliga användningsfall
- Informationsarkitektur och navigationsmodell
- Wireframes i PlantUML för alla viktiga vyer:
    * Startsidor/dashboards
    * Formulär och inmatningsvyer
    * Listor och detaljvyer
    * Modala dialoger och meddelanden
- Interaktionsspecifikationer (hover, klick, navigering, etc.)
- Tillgänglighetsriktlinjer
- Design guidelines (typografi, avstånd, färger)
- Referenser till ursprungliga krav

PLANTUML-INFO:
Wireframes skapas med PlantUML Salt-syntax:
- @startsalt för wireframe-start
- Använder {T | = Title} för tabeller och rubriker
- [] för checkbox, () för radiobuttons, "" för textfält
- Knappar representeras med [Button]
- Dropdowns med ^dropdown^
- Komplexare komponenter med egna PlantUML-moduler
