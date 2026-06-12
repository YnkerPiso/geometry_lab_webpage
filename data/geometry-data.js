window.GEOMETRY_LAB_DATA = {
  topics: [
    {
      id: 'triangles',
      title: 'Եռանկյուններ',
      symbol: '△',
      description: 'Կողմեր, անկյուններ, բարձրություն, միջնագիծ, կիսորդ, մակերես, նմանություն, ուղղանկյուն եռանկյուն։',
      tags: ['plane geometry', 'area', 'angles', 'similarity'],
      examSources: ['Group A short Բաժին 6', 'Group B short Բաժին 5', 'bundle geometry sections']
    },
    {
      id: 'quadrilaterals',
      title: 'Քառանկյուններ',
      symbol: '▱',
      description: 'Քառակուսի, ուղղանկյուն, զուգահեռագիծ, շեղանկյուն, սեղան, մակերեսներ և անկյուններ։',
      tags: ['square', 'rectangle', 'rhombus', 'trapezoid'],
      examSources: ['MCQ plane geometry sections', 'short plane geometry sections']
    },
    {
      id: 'circle',
      title: 'Շրջան և շրջանագիծ',
      symbol: '○',
      description: 'Շառավիղ, տրամագիծ, լար, աղեղ, սեկտոր, ներգծյալ և կենտրոնական անկյուններ։',
      tags: ['radius', 'diameter', 'arc', 'sector'],
      examSources: ['plane geometry sections']
    },
    {
      id: 'area-perimeter',
      title: 'Մակերես և պարագիծ',
      symbol: 'S',
      description: 'Ամենաշատ օգտագործվող S և P բանաձևերը՝ պատկերների հետ միասին։',
      tags: ['S', 'P', 'formula memory'],
      examSources: ['all plane geometry sections']
    },
    {
      id: 'solid',
      title: 'Տարածաչափություն',
      symbol: '◇',
      description: 'Խորանարդ, ուղղանկյունանիստ, պրիզմա, բուրգ, գլան, կոն, գունդ․ ծավալ և մակերևույթ։',
      tags: ['volume', 'surface area', '3D'],
      examSources: ['MCQ Բաժին 9', 'short solid sections', 'bundle solid sections']
    },
    {
      id: 'coordinate',
      title: 'Կոորդինատային երկրաչափություն',
      symbol: 'xy',
      description: 'Կետեր, հեռավորություն, միջնակետ, ուղղի հավասարում, շրջանագծի հավասարում։',
      tags: ['coordinates', 'distance', 'line', 'circle equation'],
      examSources: ['MCQ Բաժին 10', 'short coordinate sections']
    },
    {
      id: 'vectors',
      title: 'Վեկտորներ',
      symbol: '→',
      description: 'Վեկտորի կոորդինատներ, երկարություն, գումարում, սկալյար արտադրյալ, անկյուն երկու վեկտորների միջև։',
      tags: ['vectors', 'dot product', 'angle'],
      examSources: ['coordinate/vector sections']
    },
    {
      id: 'mixed-exam',
      title: 'Խառը քննության խնդիրներ',
      symbol: '?',
      description: 'Այստեղ հետո կմտնեն քո CSV-ներից եկած խառը երկրաչափական հարցերը՝ ֆիլտրերով և լուծումներով։',
      tags: ['exam', 'csv', 'practice'],
      examSources: ['all candidate geometry rows']
    }
  ],

  formulas: [
    {
      id: 'triangle-angle-sum', topic: 'triangles', title: 'Եռանկյան անկյունների գումար', formula: 'A + B + C = 180°',
      use: 'Երբ տրված են երկու անկյուններ կամ պետք է գտնել երրորդը։',
      meaning: ['A, B, C — եռանկյան ներքին անկյուններ'],
      comesFrom: 'Եռանկյան կողմին զուգահեռ ուղիղ տանելով՝ երեք անկյունները կազմում են փռված անկյուն՝ 180°։',
      example: 'Եթե A = 40°, B = 65°, ապա C = 180° − 40° − 65° = 75°։',
      tags: ['angles', 'triangle']
    },
    {
      id: 'triangle-area-height', topic: 'triangles', title: 'Եռանկյան մակերես՝ հիմքով և բարձրությամբ', formula: 'S = a·hₐ / 2',
      use: 'Ամենահաճախ օգտագործվող եռանկյան մակերեսի բանաձևը։',
      meaning: ['a — հիմք', 'hₐ — այդ հիմքին տարված բարձրություն'],
      comesFrom: 'Եռանկյունը նույն հիմքով և բարձրությամբ զուգահեռագծի կեսն է․ զուգահեռագծի մակերեսը a·h է, ուրեմն եռանկյանը՝ a·h/2։',
      example: 'a = 10, hₐ = 6 → S = 10·6/2 = 30։',
      tags: ['area', 'height']
    },
    {
      id: 'triangle-area-two-sides', topic: 'triangles', title: 'Մակերես՝ երկու կողմով և նրանց անկյունով', formula: 'S = ab·sinC / 2',
      use: 'Երբ տրված են երկու կողմ և դրանց միջև ընկած անկյունը։',
      meaning: ['a, b — կողմեր', 'C — այդ կողմերի միջև ընկած անկյուն'],
      comesFrom: 'Եթե b կողմից իջեցված բարձրությունը h = b·sinC է, ապա S = a·h/2 = a·b·sinC/2։',
      example: 'a = 8, b = 5, C = 30° → S = 8·5·1/2 / 2 = 10։',
      tags: ['area', 'sin']
    },
    {
      id: 'heron', topic: 'triangles', title: 'Հերոնի բանաձև', formula: 'S = √(p(p−a)(p−b)(p−c))',
      use: 'Երբ հայտնի են եռանկյան երեք կողմերը։',
      meaning: ['a, b, c — կողմեր', 'p = (a+b+c)/2 — կիսապարագիծ'],
      comesFrom: 'Ստացվում է եռանկյան մակերեսի բանաձևերից և կոսինուսների թեորեմից․ օգտագործվում է առանց բարձրություն գտնելու։',
      example: '3,4,5 եռանկյան համար p=6, S=√(6·3·2·1)=6։',
      tags: ['area', 'three sides']
    },
    {
      id: 'triangle-perimeter', topic: 'triangles', title: 'Եռանկյան պարագիծ', formula: 'P = a + b + c',
      use: 'Երբ պետք է գտնել կողմերի գումարը։',
      meaning: ['a, b, c — եռանկյան կողմեր'],
      comesFrom: 'Պարագիծը փակ գծի ամբողջ երկարությունն է, այսինքն՝ բոլոր կողմերի գումարը։',
      example: 'a=5, b=7, c=8 → P=20։',
      tags: ['perimeter']
    },
    {
      id: 'pythagorean', topic: 'triangles', title: 'Պյութագորասի թեորեմ', formula: 'c² = a² + b²',
      use: 'Միայն ուղղանկյուն եռանկյան համար։',
      meaning: ['a, b — էջեր', 'c — ներքնաձիգ'],
      comesFrom: 'Ուղղանկյուն եռանկյան կողմերի վրա կառուցված քառակուսիների մակերեսների կապից։',
      example: 'a=6, b=8 → c=√(36+64)=10։',
      tags: ['right triangle', 'distance']
    },
    {
      id: 'right-triangle-area', topic: 'triangles', title: 'Ուղղանկյուն եռանկյան մակերես', formula: 'S = ab / 2',
      use: 'Երբ երկու էջերը հայտնի են։',
      meaning: ['a, b — ուղղանկյուն եռանկյան էջեր'],
      comesFrom: 'Սա S = a·h/2 բանաձևի հատուկ դեպքն է, որովհետև մեկ էջը մյուսի բարձրությունն է։',
      example: 'a=9, b=4 → S=18։',
      tags: ['right triangle', 'area']
    },
    {
      id: 'equilateral-height', topic: 'triangles', title: 'Հավասարակողմ եռանկյան բարձրություն', formula: 'h = a√3 / 2',
      use: 'Հավասարակողմ եռանկյան բարձրություն արագ գտնելու համար։',
      meaning: ['a — հավասարակողմ եռանկյան կողմ'],
      comesFrom: 'Բարձրությունը կիսում է հիմքը և ստեղծում 30°-60°-90° ուղղանկյուն եռանկյուն, որտեղ h² = a² − (a/2)²։',
      example: 'a=10 → h=5√3։',
      tags: ['equilateral', 'height']
    },
    {
      id: 'equilateral-area', topic: 'triangles', title: 'Հավասարակողմ եռանկյան մակերես', formula: 'S = a²√3 / 4',
      use: 'Հավասարակողմ եռանկյան մակերես առանց բարձրությունը առանձին հաշվելու։',
      meaning: ['a — կողմ'],
      comesFrom: 'S=a·h/2 և h=a√3/2, ուրեմն S=a·a√3/2/2=a²√3/4։',
      example: 'a=6 → S=36√3/4=9√3։',
      tags: ['equilateral', 'area']
    },
    {
      id: 'triangle-median-apollonius', topic: 'triangles', title: 'Միջնագծի բանաձև', formula: 'mₐ = 1/2√(2b² + 2c² − a²)',
      use: 'Երբ խնդրում են կողմերից գտնել միջնագիծը։',
      meaning: ['mₐ — a կողմին տարված միջնագիծ', 'a, b, c — կողմեր'],
      comesFrom: 'Ապոլոնիոսի թեորեմից․ b²+c²=2(mₐ²+(a/2)²)։',
      example: 'Հաճախ գալիս է կողմերի թվային տվյալներով MCQ/short հարցերում։',
      tags: ['median']
    },
    {
      id: 'similar-triangles', topic: 'triangles', title: 'Նման եռանկյունների կողմերի հարաբերություն', formula: 'a₁/a₂ = b₁/b₂ = c₁/c₂ = k',
      use: 'Երբ եռանկյունները նման են և պետք է գտնել անհայտ կողմ։',
      meaning: ['k — նմանության գործակից'],
      comesFrom: 'Նման եռանկյուններում համապատասխան անկյունները հավասար են, իսկ համապատասխան կողմերը համեմատական են։',
      example: 'Եթե k=3 և փոքր կողմը 4 է, մեծ համապատասխան կողմը 12 է։',
      tags: ['similarity', 'ratio']
    },
    {
      id: 'similar-areas', topic: 'triangles', title: 'Նման պատկերների մակերեսների հարաբերություն', formula: 'S₁/S₂ = k²',
      use: 'Նման եռանկյունների/պատկերների մակերեսների խնդիրներում։',
      meaning: ['k — կողմերի նմանության գործակից'],
      comesFrom: 'Մակերեսը կախված է երկու չափերից, դրա համար եթե երկարությունները մեծանում են k անգամ, մակերեսը մեծանում է k² անգամ։',
      example: 'Եթե կողմերը հարաբերում են 2:3, ապա մակերեսները՝ 4:9։',
      tags: ['similarity', 'area']
    },

    {
      id: 'square-area', topic: 'quadrilaterals', title: 'Քառակուսու մակերես', formula: 'S = a²',
      use: 'Քառակուսու կողմով մակերես գտնելու համար։',
      meaning: ['a — քառակուսու կողմ'],
      comesFrom: 'Քառակուսին ուղղանկյուն է, որտեղ երկու կողմերն էլ a են․ S=a·a=a²։',
      example: 'a=7 → S=49։',
      tags: ['square', 'area']
    },
    {
      id: 'square-perimeter', topic: 'quadrilaterals', title: 'Քառակուսու պարագիծ', formula: 'P = 4a',
      use: 'Քառակուսու չորս հավասար կողմերի գումարը։',
      meaning: ['a — կողմ'],
      comesFrom: 'Պարագիծը բոլոր կողմերի գումարն է՝ a+a+a+a=4a։',
      example: 'a=5 → P=20։',
      tags: ['square', 'perimeter']
    },
    {
      id: 'square-diagonal', topic: 'quadrilaterals', title: 'Քառակուսու անկյունագիծ', formula: 'd = a√2',
      use: 'Քառակուսու անկյունագիծ գտնելու համար։',
      meaning: ['a — կողմ', 'd — անկյունագիծ'],
      comesFrom: 'Անկյունագիծը ստեղծում է ուղղանկյուն հավասարասրուն եռանկյուն․ d²=a²+a²=2a²։',
      example: 'a=6 → d=6√2։',
      tags: ['square', 'diagonal', 'pythagorean']
    },
    {
      id: 'rectangle-area', topic: 'quadrilaterals', title: 'Ուղղանկյան մակերես', formula: 'S = ab',
      use: 'Երբ հայտնի են ուղղանկյան երկարությունը և լայնությունը։',
      meaning: ['a, b — ուղղանկյան կողմեր'],
      comesFrom: 'Ուղղանկյան մակերեսը միավոր քառակուսիների քանակն է՝ a շարքով և b սյունով։',
      example: 'a=12, b=5 → S=60։',
      tags: ['rectangle', 'area']
    },
    {
      id: 'rectangle-perimeter', topic: 'quadrilaterals', title: 'Ուղղանկյան պարագիծ', formula: 'P = 2(a + b)',
      use: 'Երբ հայտնի են ուղղանկյան երկու հարևան կողմերը։',
      meaning: ['a, b — հարևան կողմեր'],
      comesFrom: 'Պարագիծը a+b+a+b = 2(a+b)։',
      example: 'a=8, b=3 → P=22։',
      tags: ['rectangle', 'perimeter']
    },
    {
      id: 'rectangle-diagonal', topic: 'quadrilaterals', title: 'Ուղղանկյան անկյունագիծ', formula: 'd² = a² + b²',
      use: 'Ուղղանկյան անկյունագիծը գտնելու համար։',
      meaning: ['a, b — կողմեր', 'd — անկյունագիծ'],
      comesFrom: 'Անկյունագիծը ուղղանկյուն եռանկյան ներքնաձիգն է, ուստի Պյութագորասի թեորեմից։',
      example: 'a=6, b=8 → d=10։',
      tags: ['rectangle', 'diagonal']
    },
    {
      id: 'parallelogram-area-height', topic: 'quadrilaterals', title: 'Զուգահեռագծի մակերես', formula: 'S = ah',
      use: 'Երբ հայտնի է հիմքը և բարձրությունը։',
      meaning: ['a — հիմք', 'h — բարձրություն'],
      comesFrom: 'Զուգահեռագիծը կարելի է կտրել և տեղափոխել՝ ստանալով նույն հիմքով և բարձրությամբ ուղղանկյուն։',
      example: 'a=9, h=4 → S=36։',
      tags: ['parallelogram', 'area']
    },
    {
      id: 'parallelogram-area-sin', topic: 'quadrilaterals', title: 'Զուգահեռագծի մակերես՝ անկյունով', formula: 'S = ab·sinα',
      use: 'Երբ տրված են երկու կողմ և նրանց միջև ընկած անկյունը։',
      meaning: ['a, b — հարևան կողմեր', 'α — նրանց միջև անկյուն'],
      comesFrom: 'Բարձրությունը h=b·sinα է, իսկ S=a·h։',
      example: 'a=10, b=6, α=30° → S=30։',
      tags: ['parallelogram', 'sin']
    },
    {
      id: 'rhombus-area-diagonals', topic: 'quadrilaterals', title: 'Շեղանկյան մակերես անկյունագծերով', formula: 'S = d₁d₂ / 2',
      use: 'Երբ հայտնի են շեղանկյան անկյունագծերը։',
      meaning: ['d₁, d₂ — անկյունագծեր'],
      comesFrom: 'Շեղանկյան անկյունագծերը բաժանում են այն 4 ուղղանկյուն եռանկյունների, որոնց ընդհանուր մակերեսը d₁d₂/2 է։',
      example: 'd₁=10, d₂=8 → S=40։',
      tags: ['rhombus', 'diagonal', 'area']
    },
    {
      id: 'rhombus-area-sin', topic: 'quadrilaterals', title: 'Շեղանկյան մակերես՝ կողմով և անկյունով', formula: 'S = a²sinα',
      use: 'Երբ շեղանկյան կողմը և անկյունը հայտնի են։',
      meaning: ['a — կողմ', 'α — անկյուն'],
      comesFrom: 'Շեղանկյունը զուգահեռագիծ է, որտեղ a=b, հետևաբար S=ab sinα = a²sinα։',
      example: 'a=6, α=30° → S=36·1/2=18։',
      tags: ['rhombus', 'area']
    },
    {
      id: 'trapezoid-area', topic: 'quadrilaterals', title: 'Սեղանի մակերես', formula: 'S = (a + b)h / 2',
      use: 'Երբ հայտնի են հիմքերը և բարձրությունը։',
      meaning: ['a, b — սեղանի հիմքեր', 'h — բարձրություն'],
      comesFrom: 'Սեղանի միջին գիծը m=(a+b)/2 է, իսկ մակերեսը միջին գիծ × բարձրություն։',
      example: 'a=12, b=8, h=5 → S=50։',
      tags: ['trapezoid', 'area']
    },
    {
      id: 'trapezoid-midline', topic: 'quadrilaterals', title: 'Սեղանի միջին գիծ', formula: 'm = (a + b) / 2',
      use: 'Սեղանի միջին գիծ գտնելու համար։',
      meaning: ['a, b — հիմքեր', 'm — միջին գիծ'],
      comesFrom: 'Սեղանի միջին գիծը զուգահեռ է հիմքերին և հավասար է դրանց կիսագումարին։',
      example: 'a=14, b=6 → m=10։',
      tags: ['trapezoid', 'midline']
    },

    {
      id: 'circle-diameter', topic: 'circle', title: 'Տրամագիծ և շառավիղ', formula: 'd = 2r',
      use: 'Շառավղից տրամագիծ կամ հակառակը գտնելու համար։',
      meaning: ['r — շառավիղ', 'd — տրամագիծ'],
      comesFrom: 'Տրամագիծը կենտրոնով անցնող լարն է և կազմված է երկու շառավղից։',
      example: 'r=7 → d=14։',
      tags: ['radius', 'diameter']
    },
    {
      id: 'circumference', topic: 'circle', title: 'Շրջանագծի երկարություն', formula: 'C = 2πr = πd',
      use: 'Շրջանագծի ամբողջ երկարությունը գտնելու համար։',
      meaning: ['r — շառավիղ', 'd — տրամագիծ'],
      comesFrom: 'π-ն շրջանագծի երկարության և տրամագծի հարաբերությունն է՝ C/d=π։',
      example: 'r=5 → C=10π։',
      tags: ['circumference']
    },
    {
      id: 'circle-area', topic: 'circle', title: 'Շրջանի մակերես', formula: 'S = πr²',
      use: 'Շրջանի ներսի մակերեսը գտնելու համար։',
      meaning: ['r — շառավիղ'],
      comesFrom: 'Շրջանը կարելի է պատկերացնել շատ փոքր սեկտորներից կազմված, որոնք մոտավորապես տալիս են ուղղանկյուն՝ հիմքով πr և բարձրությամբ r։',
      example: 'r=4 → S=16π։',
      tags: ['circle', 'area']
    },
    {
      id: 'arc-length-degree', topic: 'circle', title: 'Աղեղի երկարություն աստիճաններով', formula: 'l = 2πr · α/360°',
      use: 'Երբ տրված է կենտրոնական անկյունը աստիճաններով։',
      meaning: ['α — կենտրոնական անկյուն', 'r — շառավիղ'],
      comesFrom: 'Աղեղը ամբողջ շրջանագծի α/360 մասն է։',
      example: 'r=6, α=60° → l=12π·1/6=2π։',
      tags: ['arc', 'sector']
    },
    {
      id: 'sector-area-degree', topic: 'circle', title: 'Սեկտորի մակերես աստիճաններով', formula: 'Sₛ = πr² · α/360°',
      use: 'Սեկտորի մակերես գտնելու համար։',
      meaning: ['α — կենտրոնական անկյուն', 'r — շառավիղ'],
      comesFrom: 'Սեկտորը ամբողջ շրջանի α/360 մասն է։',
      example: 'r=6, α=90° → Sₛ=36π/4=9π։',
      tags: ['sector', 'area']
    },
    {
      id: 'inscribed-angle', topic: 'circle', title: 'Ներգծյալ անկյուն', formula: '∠ABC = 1/2 · arcAC',
      use: 'Շրջանագծում անկյուններ գտնելու համար։',
      meaning: ['∠ABC — ներգծյալ անկյուն', 'arcAC — նրան հենված աղեղ'],
      comesFrom: 'Ներգծյալ անկյունը հավասար է նույն աղեղին հենված կենտրոնական անկյան կեսին։',
      example: 'Եթե աղեղը 100° է, ապա ներգծյալ անկյունը 50° է։',
      tags: ['angle', 'circle']
    },
    {
      id: 'central-angle', topic: 'circle', title: 'Կենտրոնական անկյուն և աղեղ', formula: '∠AOB = arcAB',
      use: 'Կենտրոնական անկյունը հավասար է իր հենված աղեղի աստիճանային չափին։',
      meaning: ['O — կենտրոն', 'A,B — շրջանագծի կետեր'],
      comesFrom: 'Աղեղի աստիճանային չափը սահմանվում է համապատասխան կենտրոնական անկյան չափով։',
      example: 'Եթե ∠AOB=70°, ապա arcAB=70°։',
      tags: ['central angle', 'arc']
    },
    {
      id: 'tangent-radius', topic: 'circle', title: 'Շոշափող և շառավիղ', formula: '∠(r, tangent) = 90°',
      use: 'Շոշափողի խնդիրներում ուղղանկյուն եռանկյուն ստանալու համար։',
      meaning: ['r — շոշափման կետին տարված շառավիղ'],
      comesFrom: 'Շոշափողը շրջանագծին ունի մեկ ընդհանուր կետ, իսկ այդ կետին տարված շառավիղը ուղղահայաց է շոշափողին։',
      example: 'Շատ խնդիրներում սա տալիս է 90° անկյուն և Պյութագորասի օգտագործում։',
      tags: ['tangent', 'radius']
    },

    {
      id: 'cube-volume', topic: 'solid', title: 'Խորանարդի ծավալ', formula: 'V = a³',
      use: 'Խորանարդի ծավալ կողմով։',
      meaning: ['a — խորանարդի կող'],
      comesFrom: 'Խորանարդը ունի երեք հավասար չափ՝ a·a·a։',
      example: 'a=4 → V=64։',
      tags: ['cube', 'volume']
    },
    {
      id: 'cube-surface', topic: 'solid', title: 'Խորանարդի լրիվ մակերևույթ', formula: 'S = 6a²',
      use: 'Խորանարդի 6 հավասար քառակուսի նիստերի մակերեսների գումարը։',
      meaning: ['a — կող'],
      comesFrom: 'Յուրաքանչյուր նիստի մակերեսը a² է, կա 6 նիստ։',
      example: 'a=5 → S=150։',
      tags: ['cube', 'surface']
    },
    {
      id: 'cuboid-volume', topic: 'solid', title: 'Ուղղանկյունանիստի ծավալ', formula: 'V = abc',
      use: 'Երբ տրված են երկարություն, լայնություն, բարձրություն։',
      meaning: ['a,b,c — երեք չափերը'],
      comesFrom: 'Ծավալը հիմքի մակերեսն է բազմապատկած բարձրությամբ՝ ab·c։',
      example: 'a=3,b=4,c=5 → V=60։',
      tags: ['cuboid', 'volume']
    },
    {
      id: 'cuboid-diagonal', topic: 'solid', title: 'Ուղղանկյունանիստի տարածական անկյունագիծ', formula: 'd² = a² + b² + c²',
      use: '3D անկյունագիծ գտնելու համար։',
      meaning: ['a,b,c — կողեր', 'd — տարածական անկյունագիծ'],
      comesFrom: 'Երկու անգամ Պյութագորաս․ նախ հիմքի անկյունագիծը, հետո տարածականը։',
      example: '3,4,12 → d=13։',
      tags: ['cuboid', 'diagonal']
    },
    {
      id: 'prism-volume', topic: 'solid', title: 'Պրիզմայի ծավալ', formula: 'V = Sₕ·H',
      use: 'Ցանկացած պրիզմայի ծավալ։',
      meaning: ['Sₕ — հիմքի մակերես', 'H — պրիզմայի բարձրություն'],
      comesFrom: 'Պրիզման նույն հիմքի մակերեսով շերտերի կույտ է, ծավալը հիմք × բարձրություն։',
      example: 'Sₕ=20, H=7 → V=140։',
      tags: ['prism', 'volume']
    },
    {
      id: 'pyramid-volume', topic: 'solid', title: 'Բուրգի ծավալ', formula: 'V = Sₕ·H / 3',
      use: 'Ցանկացած բուրգի ծավալ։',
      meaning: ['Sₕ — հիմքի մակերես', 'H — բուրգի բարձրություն'],
      comesFrom: 'Նույն հիմքով և բարձրությամբ բուրգի ծավալը համապատասխան պրիզմայի ծավալի 1/3-ն է։',
      example: 'Sₕ=30, H=9 → V=90։',
      tags: ['pyramid', 'volume']
    },
    {
      id: 'cylinder-volume', topic: 'solid', title: 'Գլանի ծավալ', formula: 'V = πr²h',
      use: 'Գլանի ծավալ շառավղով և բարձրությամբ։',
      meaning: ['r — հիմքի շառավիղ', 'h — բարձրություն'],
      comesFrom: 'Գլանը պրիզմայի նման է․ հիմքի մակերեսը πr², ծավալը՝ հիմք × բարձրություն։',
      example: 'r=3,h=5 → V=45π։',
      tags: ['cylinder', 'volume']
    },
    {
      id: 'cylinder-surface', topic: 'solid', title: 'Գլանի լրիվ մակերևույթ', formula: 'S = 2πr(r + h)',
      use: 'Երկու հիմք + կողային մակերևույթ։',
      meaning: ['r — շառավիղ', 'h — բարձրություն'],
      comesFrom: 'S_side=2πrh, երկու հիմքերը՝ 2πr², գումարը՝ 2πrh+2πr²=2πr(r+h)։',
      example: 'r=2,h=7 → S=36π։',
      tags: ['cylinder', 'surface']
    },
    {
      id: 'cone-volume', topic: 'solid', title: 'Կոնի ծավալ', formula: 'V = πr²h / 3',
      use: 'Կոնի ծավալ գտնելու համար։',
      meaning: ['r — հիմքի շառավիղ', 'h — բարձրություն'],
      comesFrom: 'Կոնը նույն հիմքով և բարձրությամբ գլանի 1/3-ն է։',
      example: 'r=3,h=6 → V=18π։',
      tags: ['cone', 'volume']
    },
    {
      id: 'cone-surface', topic: 'solid', title: 'Կոնի լրիվ մակերևույթ', formula: 'S = πr² + πrl',
      use: 'Կոնի հիմք + կողային մակերևույթ։',
      meaning: ['r — շառավիղ', 'l — ծնորդ'],
      comesFrom: 'Կոնի կողային մակերևույթի բացվածքը սեկտոր է, որի մակերեսը πrl է, իսկ հիմքը՝ πr²։',
      example: 'r=4,l=9 → S=16π+36π=52π։',
      tags: ['cone', 'surface']
    },
    {
      id: 'sphere-volume', topic: 'solid', title: 'Գնդի ծավալ', formula: 'V = 4πr³ / 3',
      use: 'Գնդի ծավալ։',
      meaning: ['r — շառավիղ'],
      comesFrom: 'Ստանդարտ տարածաչափական բանաձև, կապված է գնդի հատույթների մակերեսների ինտեգրման/դասական ապացույցների հետ։',
      example: 'r=3 → V=36π։',
      tags: ['sphere', 'volume']
    },
    {
      id: 'sphere-surface', topic: 'solid', title: 'Գնդի մակերևույթ', formula: 'S = 4πr²',
      use: 'Գնդի մակերևույթի մակերես։',
      meaning: ['r — շառավիղ'],
      comesFrom: 'Գնդի մակերևույթը հավասար է նույն շառավղով մեծ շրջանի մակերեսի 4-ապատիկին։',
      example: 'r=5 → S=100π։',
      tags: ['sphere', 'surface']
    },

    {
      id: 'distance', topic: 'coordinate', title: 'Երկու կետերի հեռավորություն', formula: 'AB = √((x₂−x₁)² + (y₂−y₁)²)',
      use: 'Կոորդինատային հարթությունում հատվածի երկարությունը գտնելու համար։',
      meaning: ['A(x₁,y₁), B(x₂,y₂) — կետեր'],
      comesFrom: 'Կետերի տարբերությունները կազմում են ուղղանկյուն եռանկյան էջեր, ուստի բանաձևը Պյութագորասից է։',
      example: 'A(1,2), B(4,6) → AB=√(3²+4²)=5։',
      tags: ['coordinates', 'pythagorean']
    },
    {
      id: 'midpoint', topic: 'coordinate', title: 'Հատվածի միջնակետ', formula: 'M = ((x₁+x₂)/2 ; (y₁+y₂)/2)',
      use: 'Երկու կետերի միջնակետ գտնելու համար։',
      meaning: ['A(x₁,y₁), B(x₂,y₂) — հատվածի ծայրակետեր'],
      comesFrom: 'Միջնակետի կոորդինատները ծայրակետերի համապատասխան կոորդինատների միջին թվաբանականն են։',
      example: 'A(2,5), B(8,1) → M(5,3)։',
      tags: ['coordinates', 'midpoint']
    },
    {
      id: 'slope', topic: 'coordinate', title: 'Ուղղի թեքության գործակից', formula: 'k = (y₂−y₁)/(x₂−x₁)',
      use: 'Ուղղի հավասարում կազմելու և զուգահեռ/ուղղահայաց կապերը ստուգելու համար։',
      meaning: ['k — թեքության գործակից'],
      comesFrom: 'k-ն ցույց է տալիս y-ի փոփոխությունը բաժանած x-ի փոփոխությանը։',
      example: 'A(1,2), B(4,8) → k=6/3=2։',
      tags: ['line', 'slope']
    },
    {
      id: 'line-slope-intercept', topic: 'coordinate', title: 'Ուղղի հավասարում', formula: 'y = kx + b',
      use: 'Ուղիղը կոորդինատային հարթությունում նկարագրելու համար։',
      meaning: ['k — թեքության գործակից', 'b — y առանցքի հետ հատման կետ'],
      comesFrom: 'Ուղղի վրա y-ը x-ից կախված է գծային ձևով, իսկ k-ն նույնն է բոլոր կետերի համար։',
      example: 'k=2, b=−1 → y=2x−1։',
      tags: ['line equation']
    },
    {
      id: 'parallel-lines', topic: 'coordinate', title: 'Զուգահեռ ուղիղներ', formula: 'k₁ = k₂',
      use: 'Ուղիղների զուգահեռությունը ստուգելու համար։',
      meaning: ['k₁, k₂ — երկու ուղղների թեքության գործակիցներ'],
      comesFrom: 'Զուգահեռ ուղղները նույն թեքությունն ունեն։',
      example: 'y=3x+1 և y=3x−5 զուգահեռ են։',
      tags: ['parallel', 'line']
    },
    {
      id: 'perpendicular-lines', topic: 'coordinate', title: 'Ուղղահայաց ուղիղներ', formula: 'k₁·k₂ = −1',
      use: 'Ուղիղների ուղղահայացությունը ստուգելու համար։',
      meaning: ['k₁, k₂ — թեքության գործակիցներ'],
      comesFrom: 'Ուղղահայաց ուղղների թեքությունները փոխադարձ հակադիր են։',
      example: 'k₁=2, k₂=−1/2 → ուղղահայաց են։',
      tags: ['perpendicular', 'line']
    },
    {
      id: 'circle-equation-center', topic: 'coordinate', title: 'Շրջանագծի հավասարում', formula: '(x−a)² + (y−b)² = r²',
      use: 'Կենտրոնով և շառավղով շրջանագիծ նկարագրելու համար։',
      meaning: ['O(a,b) — կենտրոն', 'r — շառավիղ'],
      comesFrom: 'Շրջանագծի բոլոր կետերի հեռավորությունը կենտրոնից r է, ուստի հեռավորության բանաձևը քառակուսիացված է։',
      example: 'O(2,−1), r=3 → (x−2)²+(y+1)²=9։',
      tags: ['circle equation', 'coordinates']
    },

    {
      id: 'vector-coordinates', topic: 'vectors', title: 'Վեկտորի կոորդինատներ', formula: 'AB⃗ = (x₂−x₁ ; y₂−y₁)',
      use: 'Երկու կետով տրված վեկտորի կոորդինատները գտնելու համար։',
      meaning: ['A(x₁,y₁), B(x₂,y₂)'],
      comesFrom: 'Վեկտորը ցույց է տալիս A-ից B տեղափոխությունը, այսինքն՝ վերջնակետի կոորդինատներից հանում ենք սկզբնակետինը։',
      example: 'A(1,4), B(6,2) → AB⃗=(5,−2)։',
      tags: ['vector', 'coordinates']
    },
    {
      id: 'vector-length', topic: 'vectors', title: 'Վեկտորի երկարություն', formula: '|a⃗| = √(x² + y²)',
      use: 'Վեկտորի մոդուլը գտնելու համար։',
      meaning: ['a⃗=(x,y)'],
      comesFrom: 'Վեկտորի x և y բաղադրիչները ուղղանկյուն եռանկյան էջեր են, ուստի Պյութագորասից։',
      example: 'a⃗=(3,4) → |a⃗|=5։',
      tags: ['vector', 'length']
    },
    {
      id: 'vector-addition', topic: 'vectors', title: 'Վեկտորների գումարում', formula: 'a⃗ + b⃗ = (x₁+x₂ ; y₁+y₂)',
      use: 'Երկու վեկտորի գումարը կոորդինատներով գտնելու համար։',
      meaning: ['a⃗=(x₁,y₁), b⃗=(x₂,y₂)'],
      comesFrom: 'Վեկտորները գումարվում են ըստ նույն ուղղությունների տեղափոխությունների գումարման։',
      example: '(2,−1)+(5,3)=(7,2)։',
      tags: ['vector', 'addition']
    },
    {
      id: 'vector-subtraction', topic: 'vectors', title: 'Վեկտորների տարբերություն', formula: 'a⃗ − b⃗ = (x₁−x₂ ; y₁−y₂)',
      use: 'Վեկտորների տարբերությունը կոորդինատներով գտնելու համար։',
      meaning: ['a⃗=(x₁,y₁), b⃗=(x₂,y₂)'],
      comesFrom: 'Տարբերությունը գումարում է հակադիր վեկտորը՝ a⃗ + (−b⃗)։',
      example: '(7,2)−(5,3)=(2,−1)։',
      tags: ['vector', 'subtraction']
    },
    {
      id: 'dot-product-coordinates', topic: 'vectors', title: 'Սկալյար արտադրյալ կոորդինատներով', formula: 'a⃗·b⃗ = x₁x₂ + y₁y₂',
      use: 'Վեկտորների անկյունը, ուղղահայացությունը և արտադրյալը գտնելու համար։',
      meaning: ['a⃗=(x₁,y₁), b⃗=(x₂,y₂)'],
      comesFrom: 'Սկալյար արտադրյալը չափում է մեկ վեկտորի պրոյեկցիան մյուսի ուղղությամբ։',
      example: '(2,3)·(4,−1)=8−3=5։',
      tags: ['dot product']
    },
    {
      id: 'dot-product-angle', topic: 'vectors', title: 'Սկալյար արտադրյալ անկյունով', formula: 'a⃗·b⃗ = |a⃗||b⃗|cosφ',
      use: 'Երկու վեկտորների միջև անկյուն գտնելու համար։',
      meaning: ['φ — վեկտորների միջև անկյուն'],
      comesFrom: 'Կապում է սկալյար արտադրյալը վեկտորների երկարությունների և նրանց միջև անկյան հետ։',
      example: 'cosφ = (a⃗·b⃗)/(|a⃗||b⃗|)։',
      tags: ['dot product', 'angle']
    },
    {
      id: 'vectors-perpendicular', topic: 'vectors', title: 'Ուղղահայաց վեկտորներ', formula: 'a⃗·b⃗ = 0',
      use: 'Վեկտորների ուղղահայացությունը ստուգելու համար։',
      meaning: ['a⃗,b⃗ — ոչ զրոյական վեկտորներ'],
      comesFrom: 'Եթե φ=90°, ապա cos90°=0, հետևաբար a⃗·b⃗=|a⃗||b⃗|·0=0։',
      example: '(1,2) և (2,−1)՝ 1·2+2·(−1)=0։',
      tags: ['perpendicular', 'dot product']
    }
  ],

  figureItems: [
    {
      id: 'triangle-height', topic: 'triangles', visual: 'triangle-height',
      title: 'Ինչ է ցույց տրված եռանկյան մեջ', question: 'Կապույտ ուղղահայաց հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Բարձրություն', options: ['Բարձրություն', 'Միջնագիծ', 'Կիսորդ', 'Կողմ'],
      hint: 'Բարձրությունը գագաթից իջեցվում է հակադիր կողմին կամ նրա շարունակությանը և կազմում է 90°։'
    },
    {
      id: 'triangle-median', topic: 'triangles', visual: 'triangle-median',
      title: 'Եռանկյան հատուկ գիծ', question: 'Գագաթից դեպի հակադիր կողմի միջնակետ տարված հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Միջնագիծ', options: ['Բարձրություն', 'Միջնագիծ', 'Կիսորդ', 'Շառավիղ'],
      hint: 'Միջնագիծը կողմը բաժանում է երկու հավասար մասի։'
    },
    {
      id: 'triangle-bisector', topic: 'triangles', visual: 'triangle-bisector',
      title: 'Եռանկյան անկյան բաժանում', question: 'Եթե հատվածը անկյունը բաժանում է երկու հավասար մասի, այն ինչպե՞ս է կոչվում։',
      correct: 'Կիսորդ', options: ['Միջնագիծ', 'Կիսորդ', 'Բարձրություն', 'Անկյունագիծ'],
      hint: 'Կիսորդը բաժանում է անկյունը երկու հավասար անկյունների։'
    },
    {
      id: 'right-angle', topic: 'triangles', visual: 'right-angle',
      title: 'Ուղղանկյուն եռանկյուն', question: 'Նշված փոքր քառակուսին ի՞նչ է ցույց տալիս։',
      correct: 'Ուղիղ անկյուն', options: ['Սուր անկյուն', 'Բութ անկյուն', 'Ուղիղ անկյուն', 'Լրիվ անկյուն'],
      hint: 'Փոքր քառակուսի նշանը նշանակում է 90°։'
    },
    {
      id: 'square-diagonal-figure', topic: 'quadrilaterals', visual: 'square-diagonal',
      title: 'Քառակուսի', question: 'Քառակուսու երկու ոչ հարևան գագաթները միացնող հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Անկյունագիծ', options: ['Կողմ', 'Բարձրություն', 'Անկյունագիծ', 'Միջին գիծ'],
      hint: 'Անկյունագիծը միացնում է ոչ հարևան գագաթները։ Քառակուսու դեպքում d = a√2։'
    },
    {
      id: 'trapezoid-midline', topic: 'quadrilaterals', visual: 'trapezoid-midline',
      title: 'Սեղան', question: 'Կապույտ հատվածը, որը միացնում է սրունքների միջնակետերը, ինչպե՞ս է կոչվում։',
      correct: 'Սեղանի միջին գիծ', options: ['Բարձրություն', 'Սեղանի միջին գիծ', 'Անկյունագիծ', 'Հիմք'],
      hint: 'Սեղանի միջին գիծը զուգահեռ է հիմքերին և հավասար է (a+b)/2։'
    },
    {
      id: 'circle-radius', topic: 'circle', visual: 'circle-radius',
      title: 'Շրջանագիծ', question: 'Կենտրոնից շրջանագծի կետ տարված հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Շառավիղ', options: ['Շառավիղ', 'Տրամագիծ', 'Լար', 'Աղեղ'],
      hint: 'Շառավիղը կենտրոնից դեպի շրջանագծի ցանկացած կետն է։'
    },
    {
      id: 'circle-diameter', topic: 'circle', visual: 'circle-diameter',
      title: 'Շրջանագիծ', question: 'Կենտրոնով անցնող և շրջանագծի երկու կետերը միացնող հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Տրամագիծ', options: ['Լար', 'Շառավիղ', 'Տրամագիծ', 'Սեկտոր'],
      hint: 'Տրամագիծը ամենաերկար լարն է և հավասար է 2r։'
    },
    {
      id: 'circle-chord', topic: 'circle', visual: 'circle-chord',
      title: 'Շրջանագիծ', question: 'Շրջանագծի երկու կետերը միացնող հատվածը ինչպե՞ս է կոչվում։',
      correct: 'Լար', options: ['Լար', 'Շառավիղ', 'Տրամագիծ', 'Բարձրություն'],
      hint: 'Լարը պարտադիր չէ անցնի կենտրոնով։ Եթե անցնում է կենտրոնով, դառնում է տրամագիծ։'
    },
    {
      id: 'circle-sector', topic: 'circle', visual: 'circle-sector',
      title: 'Շրջանի մաս', question: 'Երկու շառավիղներով և աղեղով սահմանափակված գունավորված մասը ինչպե՞ս է կոչվում։',
      correct: 'Սեկտոր', options: ['Սեկտոր', 'Լար', 'Տրամագիծ', 'Միջնագիծ'],
      hint: 'Սեկտորի մակերեսը հաշվում ենք ամբողջ շրջանի համապատասխան մասով՝ S = πr²·α/360°։'
    },
    {
      id: 'central-angle', topic: 'circle', visual: 'central-angle',
      title: 'Կենտրոնական անկյուն', question: 'Եթե անկյան գագաթը շրջանագծի կենտրոնում է, անկյունը ինչպե՞ս է կոչվում։',
      correct: 'Կենտրոնական անկյուն', options: ['Ներգծյալ անկյուն', 'Կենտրոնական անկյուն', 'Սուր անկյուն', 'Կիսորդ'],
      hint: 'Կենտրոնական անկյան գագաթը հենց կենտրոնն է։'
    },
    {
      id: 'inscribed-angle', topic: 'circle', visual: 'inscribed-angle',
      title: 'Ներգծյալ անկյուն', question: 'Եթե անկյան գագաթը շրջանագծի վրա է, իսկ կողմերը լարեր են, անկյունը ինչպե՞ս է կոչվում։',
      correct: 'Ներգծյալ անկյուն', options: ['Կենտրոնական անկյուն', 'Ներգծյալ անկյուն', 'Ուղիղ անկյուն', 'Արտաքին անկյուն'],
      hint: 'Ներգծյալ անկյունը հենվում է աղեղի վրա և հավասար է այդ աղեղի կենտրոնական անկյան կեսին։'
    },
    {
      id: 'solid-height', topic: 'solid', visual: 'solid-height',
      title: 'Տարածաչափություն', question: 'Մարմնի հիմքերի միջև ուղղահայաց հեռավորությունը ինչպե՞ս է կոչվում։',
      correct: 'Բարձրություն', options: ['Շառավիղ', 'Բարձրություն', 'Ծնորդ', 'Անկյունագիծ'],
      hint: 'Ծավալների շատ բանաձևերում H կամ h-ը մարմնի բարձրությունն է։'
    },
    {
      id: 'coordinate-midpoint', topic: 'coordinate', visual: 'coordinate-midpoint',
      title: 'Կոորդինատային հարթություն', question: 'AB հատվածի մեջտեղում նշված կետը ինչպե՞ս է կոչվում։',
      correct: 'Միջնակետ', options: ['Միջնակետ', 'Թեքություն', 'Շառավիղ', 'Վեկտոր'],
      hint: 'Միջնակետը ունի կոորդինատներ M((x₁+x₂)/2 ; (y₁+y₂)/2)։'
    },
    {
      id: 'coordinate-distance', topic: 'coordinate', visual: 'coordinate-distance',
      title: 'Կոորդինատային հարթություն', question: 'A և B կետերը միացնող հատվածի երկարությունը գտնելու համար ինչ բանաձև է պետք։',
      correct: 'Հեռավորության բանաձև', options: ['Միջնակետի բանաձև', 'Հեռավորության բանաձև', 'Ուղղի հավասարում', 'Շրջանի մակերես'],
      hint: 'AB = √((x₂−x₁)² + (y₂−y₁)²)՝ Պյութագորասի թեորեմից։'
    },
    {
      id: 'vector-angle-figure', topic: 'vectors', visual: 'vector-angle',
      title: 'Վեկտորներ', question: 'Երկու վեկտորների միջև գունավոր նշված մասը ինչպե՞ս է կոչվում։',
      correct: 'Վեկտորների միջև անկյուն', options: ['Վեկտորների գումար', 'Վեկտորների միջև անկյուն', 'Միջնակետ', 'Լար'],
      hint: 'Անկյունը գտնելու համար հաճախ օգտագործվում է a·b = |a||b|cosφ։'
    }
  ],

  gameModes: [
    {
      id: 'formula-memory',
      title: 'Բանաձևերի հիշելու խաղ',
      description: 'Քարտը ցույց կտա բանաձևի մի մասը, իսկ աշակերտը կգրի բացակայող մասը։'
    },
    {
      id: 'figure-recognition',
      title: 'Պատկեր ճանաչելու խաղ',
      description: 'Պետք է ճանաչել՝ ինչն է բարձրություն, միջնագիծ, շառավիղ, լար, սեկտոր և այլն։'
    },
    {
      id: 'exam-practice',
      title: 'Քննության մարզում',
      description: 'Օգտագործելու է քո app-ի երկրաչափական հարցերը՝ թեմայով ընտրությամբ։'
    }
  ],
  examGroups: [
    { title: 'Plane geometry', description: 'MCQ Բաժին 8, short Բաժին 6/5, bundle plane geometry։' },
    { title: 'Solid geometry', description: 'MCQ Բաժին 9, short Բաժին 7/6, bundle solid geometry։' },
    { title: 'Coordinate geometry / vectors', description: 'MCQ Բաժին 10, short coordinate/vector sections։' }
  ]
};
