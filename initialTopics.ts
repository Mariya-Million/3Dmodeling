import type { Criterion, InteractiveGame, StudentGrade, Topic } from '../types/course';

export function createDefaultCriteria(): Criterion[] {
  return [
    {
      id: 'c-1',
      name: 'Геометрия және өлшем дәлдігі',
      desc: 'Нысан пропорциясы мен 1:1 масштабының сақталуы',
      points: 40,
    },
    {
      id: 'c-2',
      name: 'Топология және модификаторлар',
      desc: 'Таза квад-тор (Quad Mesh) және дұрыс реттелген модификаторлар',
      points: 35,
    },
    {
      id: 'c-3',
      name: 'Безендіру және файл тәртібі',
      desc: 'Outliner атаулары, жарық/рендер және .blend форматы',
      points: 25,
    },
  ];
}

export function createDefaultGrades(
  topicCode: string,
  defaultScores: [number, number, number] = [95, 88, 96]
): StudentGrade[] {
  const slug = topicCode.toLowerCase().replace(/[^a-z0-9]/gi, '');
  return [
    {
      id: 'st-1',
      name: 'Айдана Серікқызы',
      fileName: `task_${slug || 't01'}_aidana.blend`,
      score: defaultScores[0],
    },
    {
      id: 'st-2',
      name: 'Нұрсұлтан Бекжан',
      fileName: `nursultan_${slug || 't01'}_3d.blend`,
      score: defaultScores[1],
    },
    {
      id: 'st-3',
      name: 'Диана Маратқызы',
      fileName: `diana_${slug || 't01'}_model.blend`,
      score: defaultScores[2],
    },
  ];
}

interface RawTopicSeed {
  id: number;
  code: string;
  hours: number;
  title: string;
  status: string;
  statusType: 'success' | 'warning' | 'neutral';
  shortcuts: string;
  theoryFile: string;
  practicalFile: string;
  theory: string;
  practical: string;
  scores?: [number, number, number];
  criteria: Array<{ name: string; desc: string; points: number }>;
}

const rawTopics: RawTopicSeed[] = [
  {
    id: 1,
    code: 'Т-01',
    hours: 2,
    title: 'Blender бағдарламасының интерфейсі және 3D кеңістіктегі навигация',
    status: '95 / 100 балл',
    statusType: 'success',
    shortcuts: 'MMB · Shift+MMB · Numpad 1/3/7 · G / R / S',
    theoryFile: 'T01_Lekciya.pdf',
    practicalFile: 'T01_Starter.blend',
    theory:
      'Blender 4.2 бағдарламасының негізгі жұмыс аймағы төрт басты панельден тұрады: 3D Viewport (модельдеу кеңістігі), Outliner (сахнадағы нысандар иерархиясы), Properties (қасиеттер мен модификаторлар) және Timeline. Тышқанның ортаңғы батырмасы арқылы көріністі айналдыру, Shift + ортаңғы батырма арқылы жылжыту және Numpad 1/3/7 пернелерімен ортогональ проекцияларға өту орындалады.',
    practical:
      'Shift + A мәзірі арқылы Cube, Cylinder және Cone примитивтерін қосып, G (жылжыту), R (бұру) және S (масштабтау) пернелерін қолдана отырып қарапайым геометриялық мұнара композициясын құрастырыңыз. Барлық нысандарды Outliner панелінде дұрыс атап, .blend файлын тапсырыңыз.',
    scores: [95, 88, 96],
    criteria: [
      { name: '3D навигация және проекциялар', desc: 'Ортогональ көріністерде (1/3/7) нысандардың дәл орналасуы', points: 35 },
      { name: 'Примитивтер композициясы', desc: 'Cube, Cylinder, Cone элементтерінен үйлесімді мұнара құру', points: 40 },
      { name: 'Outliner тәртібі және сақтау', desc: 'Нысандарға түсінікті атау беру және .blend форматында тапсыру', points: 25 },
    ],
  },
  {
    id: 2,
    code: 'Т-02',
    hours: 2,
    title: 'Примитив объекттер және трансформациялар',
    status: '90 / 100',
    statusType: 'success',
    shortcuts: 'G · R · S · X/Y/Z · Ctrl+A',
    theoryFile: 'T02_Lekciya.pdf',
    practicalFile: 'T02_Primitives.blend',
    theory:
      '3D кеңістіктегі X (қызыл), Y (жасыл) және Z (көк) осьтері бойынша дәл сандық трансформация жасау әдістері. Жергілікті (Local) және жаһандық (Global) координаттар жүйесінің айырмашылығы, сондай-ақ N панеліндегі Transform өлшемдері және Scale-ді бекіту (Ctrl + A -> Scale) ережелері қарастырылады.',
    practical:
      'Берілген сызба өлшемдері бойынша 5 түрлі примитивтен үстел мен орындықтың базалық сұлбасын жинаңыз. Осьтік шектеулерді (G+Z, S+X) қолданып, барлық бөлшектердің Scale мәнін (1, 1, 1) күйіне келтіріңіз.',
    scores: [90, 85, 92],
    criteria: [
      { name: 'Осьтер бойынша дәл трансформация', desc: 'X, Y, Z осьтері мен сандық мәндерді дұрыс қолдану', points: 40 },
      { name: 'Пропорция және симметрия', desc: 'Үстел мен орындық өлшемдерінің нақты масштабқа сәйкестігі', points: 35 },
      { name: 'Apply Scale (Ctrl+A)', desc: 'Барлық примитивтердің масштаб параметрлерін нөлге келтіру', points: 25 },
    ],
  },
  {
    id: 3,
    code: 'Т-03',
    hours: 2,
    title: 'Edit Mode: Төбелер, қырлар және беттер',
    status: '88 / 100',
    statusType: 'success',
    shortcuts: 'Tab · 1/2/3 · E · I',
    theoryFile: 'T03_Lekciya.pdf',
    practicalFile: 'T03_EditMode.blend',
    theory:
      'Объект режимінен (Object Mode) өңдеу режиміне (Edit Mode) Tab пернесімен өту. Vertex (1), Edge (2) және Face (3) элементтерін таңдау тәсілдері. Extrude (E) арқылы жаңа геометрия созу, Inset (I) арқылы ішкі контур салу және Fill (F) көмегімен беттерді жабу технологиясы.',
    practical:
      'Бір текшеден бастап Extrude (E) және Inset (I) құралдарын қолданып, қарапайым механикалық қорап корпусы мен ойық қақпағын модельдеңіз. Ішкі қуыстар мен қабырға қалыңдығы біркелкі болуы тиіс.',
    scores: [88, 84, 91],
    criteria: [
      { name: 'Extrude және Inset қолданылуы', desc: 'Қабырғалар мен ойықтардың таза геометриямен шығарылуы', points: 45 },
      { name: 'Қос төбелердің (Double Vertices) болмауы', desc: 'Артық созылған беттер мен ішкі қабаттасулардың жоқтығы', points: 30 },
      { name: 'Қорап пішінінің аяқталуы', desc: 'Қақпақ пен бекіту жиектерінің дұрыс үйлесуі', points: 25 },
    ],
  },
  {
    id: 4,
    code: 'Т-04',
    hours: 2,
    title: 'Loop Cut, Bevel және жиектерді өңдеу',
    status: 'Тексерілуде',
    statusType: 'warning',
    shortcuts: 'Ctrl+R · Ctrl+B · K',
    theoryFile: 'T04_Lekciya.pdf',
    practicalFile: 'T04_Bevel.blend',
    theory:
      'Полигоналды торға қосымша қима сақиналарын (Loop Cut — Ctrl + R) енгізу, тінтуір дөңгелегімен кесінді санын реттеу. Knife (K) құралымен еркін кесу және Bevel (Ctrl + B) арқылы бөлшек жиектеріне фаска мен сегменттер жасау принциптері.',
    practical:
      'Техникалық кронштейн немесе корпус бөлшегін жасап, барлық өткір жиектеріне 3 сегментті Bevel беріңіз. Loop Cut көмегімен бекіту ойықтарының орнын белгілеп, тегіс жарық шағылысын алыңыз.',
    scores: [82, 79, 86],
    criteria: [
      { name: 'Loop Cut сақиналарының дұрыстығы', desc: 'Бөлу сызықтарының тор бойымен үзілмей өтуі', points: 35 },
      { name: 'Bevel фаскасы және сегмент саны', desc: 'Үш сегментті тегіс фаска, бұрыштарда қиылысу жоқтығы', points: 40 },
      { name: 'Knife құралының тазалығы', desc: 'Қосымша кесінділерде артық N-gon туындамауы', points: 25 },
    ],
  },
  {
    id: 5,
    code: 'Т-05',
    hours: 2,
    title: 'Топология негіздері және таза тор (Quad Mesh)',
    status: 'Белсенді',
    statusType: 'neutral',
    shortcuts: 'F · M · J · Alt+Click',
    theoryFile: 'T05_Lekciya.pdf',
    practicalFile: 'T05_Topology.blend',
    theory:
      'Төртбұрышты (Quad) полигондардың 3D модельдеудегі шешуші маңызы. N-gon (4-тен көп төбелі) және үшбұрышты полигондардан туындайтын шейдинг ақауларын болдырмау. Merge by Distance (M) және Connect Vertex Path (J) арқылы торды оңтайландыру.',
    practical:
      'Үлгі файлдағы ақаулы 3D торды талдап, барлық N-gon бөліктерін таза квад-топологияға (Quad Mesh) келтіріңіз. Артық төбелерді Merge (M) арқылы біріктіріп, таза полигон ағынын қалыптастырыңыз.',
    criteria: [
      { name: '100% Quad топология', desc: 'Торда N-gon мен ақаулы үшбұрыштардың толық жойылуы', points: 45 },
      { name: 'Edge Flow (Қыр ағыны)', desc: 'Loop таңдау (Alt+Click) үздіксіз жұмыс істеуі', points: 35 },
      { name: 'Торды оңтайландыру', desc: 'Артық төбелерсіз таза геометрия сақтау', points: 20 },
    ],
  },
  {
    id: 6,
    code: 'Т-06',
    hours: 2,
    title: 'Mirror және Array модификаторлары',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+A · Alt+D · Mirror · Array',
    theoryFile: 'T06_Lekciya.pdf',
    practicalFile: 'T06_Modifiers1.blend',
    theory:
      'Симметриялы бөлшектерді Mirror модификаторы арқылы жасау, орталық осьті бекіту (Clipping) және Origin нүктесінің рөлі. Array модификаторы арқылы сызықтық және Empty нысанына байланған (Object Offset) шеңберлі массивтер құру.',
    practical:
      'Mirror және Array (Object Offset) модификаторларының көмегімен дәл 12 тісті механикалық шестерня моделін құрастырыңыз. Модификаторлар стекінің ретін сақтаңыз.',
    criteria: [
      { name: 'Mirror симметриясы және Clipping', desc: 'Орталық тігісте саңылау не қабаттасу болмауы', points: 35 },
      { name: 'Array радиалды массиві', desc: '12 тістің Empty арқылы дәл 30° бұрышпен орналасуы', points: 40 },
      { name: 'Модификаторлар стекі', desc: 'Дұрыс кезектілік және Origin нүктесінің ортада тұруы', points: 25 },
    ],
  },
  {
    id: 7,
    code: 'Т-07',
    hours: 2,
    title: 'Subdivision Surface және Shade Smooth',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+1/2/3 · Shift+E',
    theoryFile: 'T07_Lekciya.pdf',
    practicalFile: 'T07_Subdiv.blend',
    theory:
      'Catmull-Clark Subdivision Surface тегістеу алгоритмінің жұмыс принципі. Қатты жиектерді сақтау үшін тірек қырларын (Supporting Loops) қосу және Mean Crease (Shift + E) параметрін басқару. Shade Smooth және Auto Smooth ерекшеліктері.',
    practical:
      'Төмен полигоналды базадан Subdivision Surface (Level 2) модификаторы мен тірек қырларын қолданып, тегіс формалы өнеркәсіптік шәйнек немесе прибор корпусын модельдеңіз.',
    criteria: [
      { name: 'Тірек қырлары (Supporting Loops)', desc: 'Тегістеу кезінде бұрыштардың пішінін жоғалтпауы', points: 40 },
      { name: 'Шейдинг тазалығы', desc: 'Беттерде толқынды артефактілер мен созылулардың болмауы', points: 35 },
      { name: 'Оңтайлы полигон тығыздығы', desc: 'Base mesh жеңіл, Viewport/Render деңгейі теңестірілген', points: 25 },
    ],
  },
  {
    id: 8,
    code: 'Т-08',
    hours: 2,
    title: 'Boolean операциялары және Hard-Surface',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+Shift+B · Exact/Fast',
    theoryFile: 'T08_Lekciya.pdf',
    practicalFile: 'T08_Boolean.blend',
    theory:
      'Hard-Surface модельдеуде Difference, Union және Intersect Boolean операцияларын қолдану. Кесуші нысандарды Wireframe күйіне ауыстыру, Exact және Fast шешушілерінің айырмашылығы, Boolean операциясынан кейінгі торды тазалау.',
    practical:
      'Өнеркәсіптік фланец пен қақпақ бөлшегінде 6 бекіту тесігін және орталық ойықты Boolean модификаторымен орындаңыз. Шеткі шейдингті Weighted Normal арқылы түзетіңіз.',
    criteria: [
      { name: 'Boolean операциясының дәлдігі', desc: 'Тесіктер мен ойықтардың ашық геометриясыз орындалуы', points: 40 },
      { name: 'Hard-Surface шейдингі', desc: 'Тегіс беттерде артық қара дақтардың болмауы', points: 35 },
      { name: 'Кесуші нысандар тәртібі', desc: 'Cutter коллекциясының рендерден жасырылуы', points: 25 },
    ],
  },
  {
    id: 9,
    code: 'Т-09',
    hours: 2,
    title: 'Bezier қисықтарымен модельдеу',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'V · Alt+C · E · Extrude',
    theoryFile: 'T09_Lekciya.pdf',
    practicalFile: 'T09_Bezier.blend',
    theory:
      'Bezier Curve түйін түрлері (Automatic, Vector, Aligned, Free) және V пернесімен түйін типін ауыстыру. Curve Properties ішіндегі Geometry -> Bevel Depth, Resolution және Taper объекттері арқылы құбырлар мен кабельдер құру.',
    practical:
      'Өнеркәсіптік құбыр торабы мен иілгіш кабель трассасын Bezier қисықтарымен модельдеңіз. Құбыр қосқыштары мен бекіту хомуттарын Mesh-ке айналдырып біріктіріңіз.',
    criteria: [
      { name: 'Қисық сызықтардың иілу сапасы', desc: 'Түйіндер мен тұтқалардың сынусыз тегіс орналасуы', points: 40 },
      { name: 'Bevel Depth және профиль', desc: 'Құбыр диаметрі мен Resolution параметрінің оңтайлылығы', points: 35 },
      { name: 'Қисықты Mesh-ке түрлендіру', desc: 'Convert to Mesh соңынан таза тор алынуы', points: 25 },
    ],
  },
  {
    id: 10,
    code: 'Т-10',
    hours: 2,
    title: 'NURBS беттері және Screw модификаторы',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Shift+A · Screw · Merge',
    theoryFile: 'T10_Lekciya.pdf',
    practicalFile: 'T10_NURBS.blend',
    theory:
      'Айналу денелерін (Lathe/Revolve) профиль контуры арқылы Screw модификаторымен жасау. Бұранда қадамы (Screw), бұрылыс (Angle), қадам саны (Steps) және Merge параметрлері. NURBS қисықтары мен беттерін инженерлік пішіндерде қолдану.',
    practical:
      'Профиль сызығы мен Screw модификаторын қолдана отырып, бұрандалы болт пен сәндік ваза моделін құрастырыңыз. Орталық осьтегі төбелерді Merge арқылы біріктіріңіз.',
    criteria: [
      { name: 'Профиль контурының дұрыстығы', desc: 'Осьтен ауытқымайтын таза қима сызығы', points: 35 },
      { name: 'Screw параметрі мен бұранда', desc: 'Бұранда қадамы мен бұрылыс геометриясының дәлдігі', points: 40 },
      { name: 'Орталық төбелер және Normals', desc: 'Ішкі нормальдардың сыртқа қарауы (Shift+N)', points: 25 },
    ],
  },
  {
    id: 11,
    code: 'Т-11',
    hours: 2,
    title: 'Сызба (Reference) бойынша модельдеу',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Shift+A -> Image · Alt+Z',
    theoryFile: 'T11_Lekciya.pdf',
    practicalFile: 'T11_Reference.blend',
    theory:
      'Алдыңғы (Front), бүйір (Right) және үстіңгі (Top) ортогональ проекцияларға техникалық сызба суреттерін (Reference Image) орналастыру. Мөлдірлікті (Opacity) баптау, сызба масштабын сәйкестендіру және X-Ray (Alt + Z) режимінде модельдеу.',
    practical:
      'Үлгі файлда берілген екі проекциялық сызба (алдыңғы және бүйір көрініс) бойынша механикалық кронштейн бөлшегін дәл контурда модельдеңіз.',
    criteria: [
      { name: 'Проекциялардың сәйкестігі', desc: 'Алдыңғы және бүйір сызбалардың 1:1 теңестірілуі', points: 35 },
      { name: 'Контур және өлшем дәлдігі', desc: 'Модель силуэтінің сызбаға толық сәйкес келуі', points: 45 },
      { name: 'Көмекші элементтер тәртібі', desc: 'Reference суреттерінің бөлек коллекцияда бекітілуі', points: 20 },
    ],
  },
  {
    id: 12,
    code: 'Т-12',
    hours: 2,
    title: 'Пропорционалды өңдеу (Proportional Editing)',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'O · Mouse Wheel · Falloff',
    theoryFile: 'T12_Lekciya.pdf',
    practicalFile: 'T12_Proportional.blend',
    theory:
      'Органикалық, табиғи және толқынды беттерді O пернесі арқылы радиустық әсер ету өрісімен деформациялау. Falloff қисықтары (Smooth, Sphere, Root, Sharp, Random) және тышқан дөңгелегі арқылы ықпал ету радиусын басқару.',
    practical:
      'Тығыз бөлінген жазықтықтан (Grid) Proportional Editing құралының әртүрлі Falloff режимдерін қолданып, таулы жер бедері (ландшафт) мен толқынды сәулеттік шатыр моделін жасаңыз.',
    criteria: [
      { name: 'Falloff қисықтарын қолдану', desc: 'Smooth, Random, Sharp режимдерінің орынды үйлесімі', points: 40 },
      { name: 'Беттің табиғи плавтығы', desc: 'Күрт сынықтарсыз үйлесімді рельеф қалыптастыру', points: 35 },
      { name: 'Тор тығыздығы мен композиция', desc: 'Шеткі жиектер мен негізгі пішіннің үйлесуі', points: 25 },
    ],
  },
  {
    id: 13,
    code: 'Т-13',
    hours: 2,
    title: 'Аралық бақылау: Күрделі бөлшекті жинау',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+J · Ctrl+P · M (Collection)',
    theoryFile: 'T13_Lekciya.pdf',
    practicalFile: 'T13_Midterm.blend',
    theory:
      'Бірнеше бөлшектен тұратын күрделі жинақ бірлігін (Assembly) логикалық коллекцияларға бөлу. Join (Ctrl + J) және Parent-Child (Ctrl + P) байланыстарының айырмашылығы, Pivot/Origin нүктелерін дәл реттеу.',
    practical:
      '1–12 тақырыптарда меңгерілген барлық модельдеу әдістерін біріктіріп, көп бөлшекті редуктор немесе станок торабының 3D моделін жинақтап тапсырыңыз.',
    criteria: [
      { name: 'Бөлшектердің өзара үйлесімділігі', desc: 'Корпус, білік, шестерня және бекітпелердің дәл қиысуы', points: 40 },
      { name: 'Модельдеу техникаларының кешені', desc: 'Edit Mode, Mirror/Array, Boolean, Bevel дұрыс қолданылуы', points: 35 },
      { name: 'Иерархия және коллекциялар', desc: 'Outliner-де Parent байланысы мен атаулар тәртібі', points: 25 },
    ],
  },
  {
    id: 14,
    code: 'Т-14',
    hours: 2,
    title: 'Цифрлық мүсіндеу (Sculpting) негіздері',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+Tab -> Sculpt · R · Shift+R',
    theoryFile: 'T14_Lekciya.pdf',
    practicalFile: 'T14_Sculpt.blend',
    theory:
      'Sculpt Mode интерфейсі, Dyntopo (динамикалық топология) және Voxel Remesh (Shift + R / Ctrl + R) тәсілдері. Негізгі қылқаламдар: Grab (G), Clay Strips, Draw Sharp, Smooth (Shift) және Crease. Симметрия осін (X) басқару.',
    practical:
      'Voxel Remesh және негізгі мүсіндеу қылқаламдарын қолдана отырып, табиғи жартас тасы немесе сәндік бедерлі барельеф панелінің High-Poly моделін мүсіндеңіз.',
    criteria: [
      { name: 'Бастапқы силуэт және форма', desc: 'Grab және Clay Strips арқылы негізгі көлемді шығару', points: 40 },
      { name: 'Детализация және өткір жиектер', desc: 'Crease және Draw Sharp қылқаламдарымен бедер салу', points: 35 },
      { name: 'Remesh тығыздығы', desc: 'Бөлшекке сай бірыңғай воксель торын сақтау', points: 25 },
    ],
  },
  {
    id: 15,
    code: 'Т-15',
    hours: 2,
    title: 'Ретопология және Shrinkwrap',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Snap: Face · Shrinkwrap · F2',
    theoryFile: 'T15_Lekciya.pdf',
    practicalFile: 'T15_Retopo.blend',
    theory:
      'Жоғары полигоналды (High-Poly) мүсін бетіне жеңіл, анимация мен ойын қозғалтқышына жарамды торды (Low-Poly) түсіру. Snap to Face Project режимі, Shrinkwrap модификаторы және Poly Build / F2 құралдарымен тор салу.',
    practical:
      'Алдыңғы тақырыпта жасалған High-Poly мүсін үстіне Shrinkwrap және Mirror модификаторларын қолданып, таза Low-Poly квад-тор (ретопология) орындаңыз.',
    criteria: [
      { name: 'Бетке тығыз жабысу (Shrinkwrap)', desc: 'Low-Poly тордың High-Poly пішінін дәл қайталауы', points: 40 },
      { name: 'Полигон үнемділігі және Quad ағыны', desc: 'Минималды полигон санымен таза петлялар құру', points: 40 },
      { name: 'Шеткі сақиналар мен саңылаулар', desc: 'Ашық қалған төбелер мен қиылысулардың болмауы', points: 20 },
    ],
  },
  {
    id: 16,
    code: 'Т-16',
    hours: 2,
    title: 'UV-жайма (UV Unwrapping) және тігістер',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'U · Mark Seam · UV Editor',
    theoryFile: 'T16_Lekciya.pdf',
    practicalFile: 'T16_UV.blend',
    theory:
      '3D модель бетін 2D текстура жазықтығына жаю (UV Unwrapping) ережелері. Mark Seam арқылы тігістерді көрінбейтін жиектерге орналастыру, Pack Islands (Margin баптауы) және Checker Texture арқылы созылуды тексеру (Texel Density).',
    practical:
      'Техникалық жәшік немесе аспап корпусына дұрыс тігістер (Seam) қойып, UV-жаймасын жасаңыз. UV Grid текстурасын қосып, барлық шаршылардың тең әрі бұрмаланусыз екенін дәлелдеңіз.',
    criteria: [
      { name: 'Тігістердің (Seams) орналасуы', desc: 'Тігістердің қисынды жиектерде болуы, артық аралшалар жоқтығы', points: 35 },
      { name: 'Созылусыз UV (No Stretching)', desc: 'Checker текстура шаршыларының біркелкі сақталуы', points: 40 },
      { name: 'UV кеңістігін тиімді пайдалану', desc: 'Аралшалардың 0–1 квадратында Margin-мен тығыз орналасуы', points: 25 },
    ],
  },
  {
    id: 17,
    code: 'Т-17',
    hours: 2,
    title: 'Материалдар: Principled BSDF шейдері',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Shader Editor · Shift+A · PBR',
    theoryFile: 'T17_Lekciya.pdf',
    practicalFile: 'T17_Materials.blend',
    theory:
      'Blender 4.2 Principled BSDF шейдерінің физикалық негіздері: Base Color, Metallic (0 немесе 1 ережесі), Roughness, IOR (сыну көрсеткіші), Transmission (мөлдірлік) және Coat (лак қабаты). Материал слоттарын бір нысан ішінде бөлу.',
    practical:
      'Бір сахнада 4 үлгі шар (Shader Ball) орналастырып, әрқайсысына бөлек физикалық материал баптаңыз: сырылған металл, айналы хром, күңгірт пластик және мөлдір шыны.',
    criteria: [
      { name: 'Металл және диэлектрик физикасы', desc: 'Metallic пен Roughness мәндерінің физикалық дұрыстығы', points: 40 },
      { name: 'Шыны және IOR баптауы', desc: 'Transmission, IOR (~1.5) және жарық өткізгіштіктің шынайылығы', points: 35 },
      { name: 'Материал слоттары мен атаулары', desc: 'Барлық материалдардың жүйелі аталуы', points: 25 },
    ],
  },
  {
    id: 18,
    code: 'Т-18',
    hours: 2,
    title: 'Түйінді шейдерлер (Procedural Nodes)',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Noise · ColorRamp · Bump',
    theoryFile: 'T18_Lekciya.pdf',
    practicalFile: 'T18_Nodes.blend',
    theory:
      'Сыртқы растрлық суреттерсіз процедуралық текстуралар құру. Texture Coordinate (Object/Generated) және Mapping түйіндері. Noise, Voronoi, Wave текстураларын ColorRamp арқылы басқарып, Roughness пен Bump каналдарына жалғау.',
    practical:
      'Тек Shader Editor түйіндерін қолдана отырып, екі процедуралық материал жасаңыз: 1) тот басқан ескі металл; 2) сақиналары мен талшықтары көрінетін ағаш беті.',
    criteria: [
      { name: 'Процедуралық түйін логикасы', desc: 'Noise/Wave, ColorRamp және Bump түйіндерінің дұрыс байланысы', points: 45 },
      { name: 'Беттік рельеф және кедір-бұдыр', desc: 'Roughness вариациясы мен Bump биіктігінің шынайы теңгерімі', points: 35 },
      { name: 'Түйіндер графигінің тазалығы', desc: 'Frame және Reroute қолданып ретті сызба құру', points: 20 },
    ],
  },
  {
    id: 19,
    code: 'Т-19',
    hours: 2,
    title: 'PBR текстура карталарын қосу',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Ctrl+Shift+T (Node Wrangler)',
    theoryFile: 'T19_Lekciya.pdf',
    practicalFile: 'T19_PBR.blend',
    theory:
      'Дайын PBR текстура жинағымен жұмыс: Base Color (sRGB), Roughness (Non-Color), Metallic (Non-Color) және Normal Map (Non-Color + Normal Map түйіні). Node Wrangler қосымшасының Ctrl + Shift + T автоматты байланыс тәсілі.',
    practical:
      'Т-16 тақырыбында жасалған UV-жаймасы бар техникалық жәшік моделіне толық PBR текстура карталарын қосып, Color Space параметрлерін дұрыс күйге келтіріңіз.',
    criteria: [
      { name: 'Color Space ережесі', desc: 'Albedo — sRGB, ал Roughness/Metallic/Normal — Non-Color болуы', points: 40 },
      { name: 'Normal Map және Bump байланысы', desc: 'Normal Map түйіні арқылы дұрыс рельеф шығару', points: 35 },
      { name: 'Текстура масштабы және UV', desc: 'Текстураның модель бетінде анық әрі сәйкес жатуы', points: 25 },
    ],
  },
  {
    id: 20,
    code: 'Т-20',
    hours: 2,
    title: 'Текстуралық пісіру (Texture Baking)',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Cycles -> Bake · Cage/Ray',
    theoryFile: 'T20_Lekciya.pdf',
    practicalFile: 'T20_Baking.blend',
    theory:
      'High-Poly модельдің майда детализациясын (Normal, Ambient Occlusion, Diffuse) Low-Poly модельдің UV картасына көшіру (Baking). Selected to Active опциясы, Ray Distance және Cage параметрлері арқылы жиектегі ақауларды жою.',
    practical:
      'Берілген High-Poly және Low-Poly бөлшек жұбынан Cycles қозғалтқышында 2048×2048 өлшемді Normal Map және AO картасын пісіріп, Low-Poly модельге қолданыңыз.',
    criteria: [
      { name: 'Normal Map тазалығы', desc: 'Жасыл/сары бұрмалану дақтарсыз (Ray Distance дұрыс) пісіру', points: 45 },
      { name: 'Low-Poly модельдегі нәтиже', desc: 'Пісірілген картаны қосқанда High-Poly детализациясының көрінуі', points: 35 },
      { name: 'Суретті сақтау және орау', desc: 'Жаңа текстураның сыртқы PNG файл ретінде сақталуы', points: 20 },
    ],
  },
  {
    id: 21,
    code: 'Т-21',
    hours: 2,
    title: 'Студиялық жарықтандыру және HDRI',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Area Light · World HDRI',
    theoryFile: 'T21_Lekciya.pdf',
    practicalFile: 'T21_Lighting.blend',
    theory:
      'Классикалық үш нүктелі жарықтандыру схемасы: Key Light (негізгі), Fill Light (толтырушы) және Rim Light (контурлық). Area Light өлшемі мен көлеңке жұмсақтығы, түс температурасы (жылы/суық контраст) және World HDRI ортасы.',
    practical:
      'Өнеркәсіптік бөлшекті қара немесе бейтарап студиялық фонға (Cyclorama) қойып, 3 нүктелі Area Light және әлсіз HDRI арқылы айқын силуэт пен көлем шығарыңыз.',
    criteria: [
      { name: 'Үш нүктелі жарық теңгерімі', desc: 'Key, Fill және Rim шамдарының қуаты мен бұрышының үйлесуі', points: 40 },
      { name: 'Жарық пен көлеңке контрасты', desc: 'Тым күйіп кеткен ақ дақтарсыз айқын көлем оқылуы', points: 35 },
      { name: 'Түс температурасы және орта', desc: 'Жылы-суық екпіндер және дұрыс бапталған HDRI фоны', points: 25 },
    ],
  },
  {
    id: 22,
    code: 'Т-22',
    hours: 2,
    title: 'Камера баптаулары және композиция',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Numpad 0 · Ctrl+Alt+0 · DOF',
    theoryFile: 'T22_Lekciya.pdf',
    practicalFile: 'T22_Camera.blend',
    theory:
      'Фокустық қашықтық (Focal Length: 35мм, 50мм, 85мм) және перспективалық бұрмалануға әсері. Depth of Field (DOF) арқылы фокус нысаны мен F-Stop бұлыңғырлығын баптау. Кадрдағы үштен бір ережесі (Rule of Thirds) және Composition Guides.',
    practical:
      'Дайын 3D модельге 50мм жалпы жоспар және 85мм жақын деталь ракурсымен 2 камера орнатыңыз. Жақын ракурста Empty нысаны арқылы Depth of Field фокусын баптаңыз.',
    criteria: [
      { name: 'Композиция және кадр шекарасы', desc: 'Үштен бір торы бойынша теңгерімді ракурс, кесілмеген нысан', points: 40 },
      { name: 'Фокустық қашықтық және DOF', desc: '50мм/85мм линза және F-Stop бұлыңғырлығының табиғилығы', points: 35 },
      { name: 'Камераларды басқару', desc: 'Екі камераның дұрыс аталуы және ауыстырылуы', points: 25 },
    ],
  },
  {
    id: 23,
    code: 'Т-23',
    hours: 2,
    title: 'Cycles және Eevee рендер қозғалтқыштары',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'F12 · Denoise · AgX',
    theoryFile: 'T23_Lekciya.pdf',
    practicalFile: 'T23_Render.blend',
    theory:
      'Cycles (Path Tracing) пен Eevee Next (Real-time) рендер қозғалтқыштарының айырмашылығы. Samples саны, OpenImageDenoise шу басу алгоритмі, Color Management -> AgX көрініс профилі және Compositor-да Glare/Color Balance өңдеуі.',
    practical:
      'Cycles қозғалтқышында AgX профилін, 128–256 Samples және Denoise қосып, 1920×1080 өлшемінде шусыз финалдық PNG рендер алыңыз. Compositor арқылы жеңіл жарық екпінін қосыңыз.',
    criteria: [
      { name: 'Рендер тазалығы (Noise-free)', desc: 'Көлеңке мен шағылыстарда шу мен түйіршіктердің болмауы', points: 40 },
      { name: 'Түс басқару (AgX) және экспозиция', desc: 'Дұрыс динамикалық диапазон және контраст', points: 35 },
      { name: 'Шығыс форматы және өлшемі', desc: '1920×1080 Full HD PNG форматы мен Compositor баптауы', points: 25 },
    ],
  },
  {
    id: 24,
    code: 'Т-24',
    hours: 2,
    title: 'Қорытынды жобаны қорғау және презентация',
    status: 'Жоспарланған',
    statusType: 'neutral',
    shortcuts: 'Turntable · Pack Resources',
    theoryFile: 'T24_Lekciya.pdf',
    practicalFile: 'T24_FinalProject.blend',
    theory:
      'Жоба файлдарын тасымалдауға дайындау (File -> External Data -> Pack Resources), сахнаны тазарту (Purge Unused Data). 360° айналмалы презентация (Turntable) және Wireframe / Clay / Final Render слайдтарын рәсімдеу талаптары.',
    practical:
      'Барлық текстуралары ішіне жинақталған (Packed) толық 3D жоба .blend файлын, 3 ракурстағы финалдық рендерді және 1 Wireframe тор көрінісін қорытынды қорғауға тапсырыңыз.',
    criteria: [
      { name: 'Толық 3D модель және текстура сапасы', desc: 'Геометрия, UV, PBR материалдар мен жарықтың біртұтас сапасы', points: 45 },
      { name: 'Презентация рендерлері (3+1)', desc: '3 финалдық ракурс және 1 Wireframe/Clay рендері', points: 30 },
      { name: 'Pack Resources және қорғау', desc: 'Жоғалған текстурасыз .blend файлы және ауызша қорғау', points: 25 },
    ],
  },
];

export const INITIAL_TOPICS: Topic[] = rawTopics.map((item) => ({
  id: item.id,
  code: item.code,
  hours: item.hours,
  title: item.title,
  status: item.status,
  statusType: item.statusType,
  shortcuts: item.shortcuts,
  theoryFile: item.theoryFile,
  practicalFile: item.practicalFile,
  theory: item.theory,
  practical: item.practical,
  criteria: item.criteria.map((c, idx) => ({
    id: `t${item.id}-c${idx + 1}`,
    name: c.name,
    desc: c.desc,
    points: c.points,
  })),
  grades: createDefaultGrades(item.code, item.scores ?? [0, 0, 0]),
}));

export const INITIAL_GAMES: InteractiveGame[] = [
  // T-01
  {
    id: 'g-t1-match',
    topicId: 1,
    type: 'Сәйкестендіру ойыны',
    title: 'Blender навигация пернелері',
    description: '3D Viewport-тағы негізгі қозғалыс және проекция пернелерін сәйкестендіріңіз.',
    questionCountLabel: '5 жұп',
    pairs: [
      { id: 't1-p1', prompt: 'MMB (Ортаңғы батырма)', match: 'Көріністі айналдыру (Orbit)' },
      { id: 't1-p2', prompt: 'Shift + MMB', match: 'Камераны жылжыту (Pan)' },
      { id: 't1-p3', prompt: 'Numpad 1', match: 'Алдыңғы ортогональ көрініс' },
      { id: 't1-p4', prompt: 'Numpad 7', match: 'Үстіңгі ортогональ көрініс' },
      { id: 't1-p5', prompt: 'Shift + A', match: 'Жаңа нысан қосу мәзірі' },
    ],
  },
  {
    id: 'g-t1-quiz',
    topicId: 1,
    type: 'Викторина ойыны',
    title: 'Интерфейс және негізгі панельдер',
    description: 'Viewport, Outliner және Properties панельдері бойынша 4 сұрақтық тест.',
    questionCountLabel: '4 сұрақ',
    questions: [
      {
        id: 't1-q1',
        question: 'Сахнадағы барлық нысандардың иерархиясы қай панельде орналасқан?',
        options: ['Outliner', 'Timeline', 'Shader Editor', 'UV Editor'],
        correctIndex: 0,
      },
      {
        id: 't1-q2',
        question: 'Оң жақ бүйірлік проекцияға (Right Orthographic) өту пернесі қайсы?',
        options: ['Numpad 1', 'Numpad 3', 'Numpad 7', 'Numpad 9'],
        correctIndex: 1,
      },
      {
        id: 't1-q3',
        question: 'Нысанды таңдағаннан кейін жақындатып фокустау (Frame Selected) пернесі?',
        options: ['Numpad . (нүкте)', 'Ctrl + S', 'Alt + Z', 'Shift + D'],
        correctIndex: 0,
      },
      {
        id: 't1-q4',
        question: 'Құралдар мен модификаторлар параметрлері қай панельде бапталады?',
        options: ['Outliner', 'Timeline', 'Properties', 'Info'],
        correctIndex: 2,
      },
    ],
  },

  // T-02
  {
    id: 'g-t2-match',
    topicId: 2,
    type: 'Сәйкестендіру ойыны',
    title: 'Трансформация және осьтер',
    description: 'G, R, S, Ctrl+A пернелерін қызметімен дұрыс жұптаңыз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't2-p1', prompt: 'G + Z', match: 'Тек биіктік (Z) осі бойынша жылжыту' },
      { id: 't2-p2', prompt: 'R + X + 90', match: 'X осі бойынша 90° бұру' },
      { id: 't2-p3', prompt: 'S + Shift + Z', match: 'Z осінен басқа X/Y бойынша масштабтау' },
      { id: 't2-p4', prompt: 'Ctrl + A', match: 'Трансформацияны (Scale/Rotation) бекіту' },
    ],
  },
  {
    id: 'g-t2-quiz',
    topicId: 2,
    type: 'Викторина ойыны',
    title: 'Координат жүйесі және масштаб',
    description: 'Global/Local осьтер және Apply Scale бойынша жылдам тексеріс.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't2-q1',
        question: 'Blender 3D кеңістігінде тік (жоғары-төмен) ось қай әріппен белгіленеді?',
        options: ['X осі (қызыл)', 'Y осі (жасыл)', 'Z осі (көк)', 'W осі'],
        correctIndex: 2,
      },
      {
        id: 't2-q2',
        question: 'Неліктен модельдеу барысында Ctrl + A -> Scale орындау маңызды?',
        options: [
          'Тек түсін өзгерту үшін',
          'Bevel және модификаторлар пропорциясы бұзылмауы үшін',
          'Файл көлемін кішірейту үшін',
          'Камераны бұру үшін',
        ],
        correctIndex: 1,
      },
      {
        id: 't2-q3',
        question: 'Трансформация панельді (Location/Rotation/Scale) ашатын перне?',
        options: ['N', 'T', 'M', 'K'],
        correctIndex: 0,
      },
    ],
  },

  // T-03
  {
    id: 'g-t3-match',
    topicId: 3,
    type: 'Сәйкестендіру ойыны',
    title: 'Edit Mode құралдары',
    description: 'Өңдеу режиміндегі элементтер мен пернелерді сәйкестендіріңіз.',
    questionCountLabel: '5 жұп',
    pairs: [
      { id: 't3-p1', prompt: 'Tab', match: 'Object Mode / Edit Mode ауысу' },
      { id: 't3-p2', prompt: '1 / 2 / 3', match: 'Vertex / Edge / Face таңдау' },
      { id: 't3-p3', prompt: 'E', match: 'Бетті немесе қырды созу (Extrude)' },
      { id: 't3-p4', prompt: 'I', match: 'Ішкі контур салу (Inset Faces)' },
      { id: 't3-p5', prompt: 'F', match: 'Таңдалған элементтерден бет құру (Fill)' },
    ],
  },
  {
    id: 'g-t3-quiz',
    topicId: 3,
    type: 'Викторина ойыны',
    title: 'Төбелер, қырлар және беттер',
    description: 'Edit Mode элементтері мен созу амалдары бойынша викторина.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't3-q1',
        question: 'Edit Mode ішінде қырларды (Edge) таңдау режимі қай сан пернесімен қосылады?',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
      },
      {
        id: 't3-q2',
        question: 'Қорап қабырғасының ішіне қарай жақтаулы ойық жасау үшін алдымен қай амал тиімді?',
        options: ['Inset (I), содан кейін Extrude (E)', 'Mirror', 'Subdivide', 'Join'],
        correctIndex: 0,
      },
      {
        id: 't3-q3',
        question: 'Екі қарама-қарсы қырды қосып жаңа полигон бетін жабу пернесі?',
        options: ['X', 'F', 'G', 'S'],
        correctIndex: 1,
      },
    ],
  },

  // T-04
  {
    id: 'g-t4-match',
    topicId: 4,
    type: 'Сәйкестендіру ойыны',
    title: 'Жиектерді өңдеу пернелері',
    description: 'Loop Cut, Bevel және Knife құралдарын сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't4-p1', prompt: 'Ctrl + R', match: 'Қима сақинасын қосу (Loop Cut)' },
      { id: 't4-p2', prompt: 'Ctrl + B', match: 'Жиекке фаска жасау (Bevel)' },
      { id: 't4-p3', prompt: 'K', match: 'Пышақпен еркін кесу (Knife)' },
      { id: 't4-p4', prompt: 'Ctrl + B + V', match: 'Төбеге (Vertex) фаска жасау' },
    ],
  },
  {
    id: 'g-t4-quiz',
    topicId: 4,
    type: 'Викторина ойыны',
    title: 'Loop Cut және Bevel шеберлігі',
    description: 'Фаска сегменттері мен торды кесу ережелері.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't4-q1',
        question: 'Ctrl + R басқанда қима сақинасының санын арттыру немен орындалады?',
        options: ['Тышқан дөңгелегін (Scroll) айналдырумен', 'Shift басумен', 'Tab басумен', 'Space басумен'],
        correctIndex: 0,
      },
      {
        id: 't4-q2',
        question: 'Knife (K) құралымен кесіп болған соң нәтижені бекіту пернесі?',
        options: ['Esc', 'Enter', 'Tab', 'Ctrl+Z'],
        correctIndex: 1,
      },
      {
        id: 't4-q3',
        question: 'Тегіс жарық шағылысын алу үшін фаскада кемінде неше сегмент ұсынылады?',
        options: ['1 сегмент', '2–3 сегмент', '0 сегмент', 'Тек 10 сегмент'],
        correctIndex: 1,
      },
    ],
  },

  // T-05
  {
    id: 'g-t5-quiz',
    topicId: 5,
    type: 'Викторина ойыны',
    title: 'Таза квад-топология ережелері',
    description: 'Quad, N-gon және Merge құралдары бойынша білімді тексеру.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't5-q1',
        question: '3D модельдеуде қандай полигон түрі «таза топология» негізі саналады?',
        options: ['4 төбелі Quad', '5 төбелі N-gon', '8 төбелі N-gon', 'Кез келген'],
        correctIndex: 0,
      },
      {
        id: 't5-q2',
        question: 'Беттің үстіндегі екі төбені тікелей қырмен қосу (кесу) пернесі?',
        options: ['J (Connect Vertex Path)', 'F (Fill)', 'X (Delete)', 'H (Hide)'],
        correctIndex: 0,
      },
      {
        id: 't5-q3',
        question: 'Бір нүктеде қабаттасқан артық төбелерді жою командасы?',
        options: ['M -> By Distance', 'Ctrl + R', 'Alt + Z', 'Shift + A'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t5-blitz',
    topicId: 5,
    type: 'Блиц-ойын (Дұрыс/Бұрыс)',
    title: 'N-gon полигоны және тегістеу',
    description: 'Топология жөніндегі тұжырымның дұрыс-бұрысын анықтаңыз.',
    questionCountLabel: '1 блиц',
    blitzStatement: 'Бес және одан көп төбесі бар N-gon полигондары Subdivision Surface кезінде ешқашан шейдинг ақауын тудырмайды.',
    blitzAnswer: false,
  },

  // T-06
  {
    id: 'g-t6-match',
    topicId: 6,
    type: 'Сәйкестендіру ойыны',
    title: 'Mirror және Array параметрлері',
    description: 'Модификатор баптауларын қызметімен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't6-p1', prompt: 'Clipping (Mirror)', match: 'Орталық осьтегі төбелерді біріктіріп ұстау' },
      { id: 't6-p2', prompt: 'Object Offset (Array)', match: 'Empty арқылы айналмалы массив жасау' },
      { id: 't6-p3', prompt: 'Constant Offset', match: 'Белгілі метр қашықтықпен қайталау' },
      { id: 't6-p4', prompt: 'Origin нүктесі', match: 'Mirror симметриясы өтетін тірек орталық' },
    ],
  },
  {
    id: 'g-t6-quiz',
    topicId: 6,
    type: 'Викторина ойыны',
    title: '12 тісті шестерня математикасы',
    description: 'Модификаторлар арқылы шестерня құрастыру сұрақтары.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't6-q1',
        question: '12 тісті шестерняны Array (Object Offset) арқылы жасау үшін Empty нысанын қанша градусқа бұру керек?',
        options: ['15°', '30°', '45°', '60°'],
        correctIndex: 1,
      },
      {
        id: 't6-q2',
        question: 'Mirror модификаторының орталық тігісі ашылып кетпеуі үшін қай белгі қосылады?',
        options: ['Bisect', 'Clipping', 'Flip', 'Wireframe'],
        correctIndex: 1,
      },
      {
        id: 't6-q3',
        question: 'Модификаторды модель геометриясына толық бекіту (Apply) пернесі?',
        options: ['Ctrl + A (модификатор үстінде)', 'Shift + D', 'Tab', 'Alt + M'],
        correctIndex: 0,
      },
    ],
  },

  // T-07
  {
    id: 'g-t7-quiz',
    topicId: 7,
    type: 'Викторина ойыны',
    title: 'Subdivision Surface және Shade Smooth',
    description: 'Тегістеу алгоритмдері мен тірек қырлары бойынша тест.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't7-q1',
        question: 'Таңдалған нысанға 2 деңгейлі Subdivision Surface модификаторын жылдам қосу пернесі?',
        options: ['Ctrl + 2', 'Alt + 2', 'Shift + 2', 'Numpad 2'],
        correctIndex: 0,
      },
      {
        id: 't7-q2',
        question: 'Subdivision Surface қосқанда қырдың өткірлігін математикалық түрде реттеу (Edge Crease) пернесі?',
        options: ['Shift + E', 'Ctrl + B', 'Alt + S', 'G + G'],
        correctIndex: 0,
      },
      {
        id: 't7-q3',
        question: 'Қатты бұрыштары бар нысанға Shade Smooth бергенде бұлыңғыр болуын қалай түзетеміз?',
        options: [
          'Supporting Loops қосу немесе Smooth by Angle қолдану',
          'Нысанды жою',
          'Тек Render өшіру',
          'Камераны алыстату',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t7-puzzle',
    topicId: 7,
    type: 'Терминдер пазлы',
    title: 'Тірек қырлары термині',
    description: 'Subdivision кезінде бұрыш пішінін ұстап тұратын қосымша қима сақиналары қалай аталады?',
    questionCountLabel: '1 тапсырма',
    puzzlePrompt: 'Subdivision Surface кезінде өткір бұрыштарды ұстап тұру үшін жиекке жақын салынатын қорғаныс сақиналары (ағылшынша 2 сөз)?',
    puzzleAnswer: 'Supporting Loops',
  },

  // T-08
  {
    id: 'g-t8-match',
    topicId: 8,
    type: 'Сәйкестендіру ойыны',
    title: 'Boolean операциялары',
    description: 'Boolean режимдерін геометриялық нәтижесімен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't8-p1', prompt: 'Difference', match: 'Негізгі нысаннан екінші нысанды ойып алу' },
      { id: 't8-p2', prompt: 'Union', match: 'Екі нысанды біртұтас көлемге біріктіру' },
      { id: 't8-p3', prompt: 'Intersect', match: 'Екі нысанның тек қиылысқан бөлігін қалдыру' },
      { id: 't8-p4', prompt: 'Display As: Wire', match: 'Кесуші нысанды сымды тор түрінде көрсету' },
    ],
  },
  {
    id: 'g-t8-quiz',
    topicId: 8,
    type: 'Викторина ойыны',
    title: 'Hard-Surface Boolean тәжірибесі',
    description: 'Boolean қолдану кезіндегі қателерді болдырмау.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't8-q1',
        question: 'Қақпаққа бекіту тесіктерін жасау үшін Boolean модификаторының қай режимі қолданылады?',
        options: ['Difference', 'Union', 'Intersect', 'Array'],
        correctIndex: 0,
      },
      {
        id: 't8-q2',
        question: 'Кесуші нысан (Cutter) финалдық рендерде көрінбеуі үшін Outliner-де не істеу керек?',
        options: [
          'Тек Viewport-тан жасыру',
          'Disable in Renders (камера белгісін) өшіру',
          'Нысанды масштабтау',
          'Edit Mode-қа өту',
        ],
        correctIndex: 1,
      },
      {
        id: 't8-q3',
        question: 'Екі қабырға дәл бір жазықтықта беттескенде Boolean ақауын қай шешуші жиі түзетеді?',
        options: ['Exact', 'Simple', 'Flip', 'Decimate'],
        correctIndex: 0,
      },
    ],
  },

  // T-09
  {
    id: 'g-t9-match',
    topicId: 9,
    type: 'Сәйкестендіру ойыны',
    title: 'Bezier түйін түрлері',
    description: 'V пернесі арқылы ауысатын Bezier түйін түрлерін сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't9-p1', prompt: 'Vector', match: 'Түзу бұрышты және өткір сынықтар жасау' },
      { id: 't9-p2', prompt: 'Aligned', match: 'Екі тұтқа бір түзудің бойында тегіс жатады' },
      { id: 't9-p3', prompt: 'Free', match: 'Екі тұтқаны бір-бірінен тәуелсіз бұру' },
      { id: 't9-p4', prompt: 'Bevel Depth', match: 'Қисық сызыққа дөңгелек құбыр қалыңдығын беру' },
    ],
  },
  {
    id: 'g-t9-quiz',
    topicId: 9,
    type: 'Викторина ойыны',
    title: 'Қисықтармен кабель модельдеу',
    description: 'Bezier қисықтарын баптау және Mesh-ке түрлендіру.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't9-q1',
        question: 'Edit Mode ішінде Bezier қисығының түйін түрін (Handle Type) өзгерту пернесі?',
        options: ['V', 'B', 'K', 'O'],
        correctIndex: 0,
      },
      {
        id: 't9-q2',
        question: 'Қисықты кәдімгі полигоналды торға (Mesh) айналдыру командасы қай мәзірде?',
        options: ['Object -> Convert -> Mesh', 'Add -> Mesh', 'Select -> All', 'Render -> Image'],
        correctIndex: 0,
      },
      {
        id: 't9-q3',
        question: 'Құбырдың бір ұшын жіңішке, екінші ұшын жуан ету үшін қай параметр қолданылады?',
        options: ['Taper Object немесе Alt+S (Radius)', 'Extrude', 'Clipping', 'Smooth'],
        correctIndex: 0,
      },
    ],
  },

  // T-10
  {
    id: 'g-t10-quiz',
    topicId: 10,
    type: 'Викторина ойыны',
    title: 'Screw модификаторы және NURBS',
    description: 'Айналу денелері мен бұранда модельдеу сұрақтары.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't10-q1',
        question: 'Толық 360° айналу денесін (ваза) алу үшін Screw модификаторында Angle мәні қанша болады?',
        options: ['90°', '180°', '360°', '720°'],
        correctIndex: 2,
      },
      {
        id: 't10-q2',
        question: 'Болт бұрандасын жасағанда айналым биіктігін (қадамын) қай параметр реттейді?',
        options: ['Screw', 'Iterations', 'Steps', 'Axis'],
        correctIndex: 0,
      },
      {
        id: 't10-q3',
        question: 'Бұранда сыртқа қараған беттері көгілдір, ал ішкі жағы қызыл екенін қайдан тексереміз?',
        options: ['Viewport Overlays -> Face Orientation', 'Timeline', 'UV Editor', 'World Properties'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t10-blitz',
    topicId: 10,
    type: 'Блиц-ойын (Дұрыс/Бұрыс)',
    title: 'Screw осі мен Origin',
    description: 'Screw модификаторының айналу центрі туралы блиц сұрақ.',
    questionCountLabel: '1 блиц',
    blitzStatement: 'Screw модификаторы әдепкі күйде профиль нысанының Origin нүктесі арқылы өтетін ось бойымен айналдырады.',
    blitzAnswer: true,
  },

  // T-11
  {
    id: 'g-t11-match',
    topicId: 11,
    type: 'Сәйкестендіру ойыны',
    title: 'Сызба бойынша модельдеу пернелері',
    description: 'Проекциялар мен рентген режимін сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't11-p1', prompt: 'Alt + Z', match: 'X-Ray (жартылай мөлдір тор) режимін қосу' },
      { id: 't11-p2', prompt: 'Shift + A -> Image -> Reference', match: 'Сызба суретін сахнаға қосу' },
      { id: 't11-p3', prompt: 'Numpad 1 / Numpad 3', match: 'Алдыңғы және бүйір сызба көріністері' },
      { id: 't11-p4', prompt: 'Numpad 5', match: 'Perspective / Orthographic ауыстыру' },
    ],
  },
  {
    id: 'g-t11-quiz',
    topicId: 11,
    type: 'Викторина ойыны',
    title: 'Техникалық сызбамен жұмыс',
    description: 'Reference Image баптаулары бойынша сұрақтар.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't11-q1',
        question: 'Сызба суреті тек ортогональ көріністе (Numpad 1/3/7) көрініп, перспективада бөгет жасамауы үшін не қосылады?',
        options: ['Only Axis Aligned / Orthographic', 'Use Alpha', 'Show In Front', 'Flip'],
        correctIndex: 0,
      },
      {
        id: 't11-q2',
        question: 'Модельдеу кезінде сызбаны кездейсоқ жылжытып алмау үшін Outliner-де қай шектеуді қосады?',
        options: ['Selectable (курсор белгісін) өшіру', 'Camera өшіру', 'Delete', 'Hide'],
        correctIndex: 0,
      },
      {
        id: 't11-q3',
        question: 'Сызбаның артындағы тор көрініп тұруы үшін X-Ray режимінің пернесі қандай?',
        options: ['Alt + Z', 'Ctrl + Z', 'Shift + Z', 'Tab'],
        correctIndex: 0,
      },
    ],
  },

  // T-12
  {
    id: 'g-t12-match',
    topicId: 12,
    type: 'Сәйкестендіру ойыны',
    title: 'Proportional Editing Falloff',
    description: 'Деформация қисықтарын пішінімен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't12-p1', prompt: 'O пернесі', match: 'Пропорционалды өңдеуді қосу / өшіру' },
      { id: 't12-p2', prompt: 'Smooth Falloff', match: 'Тегіс толқынды төбе мен ойпат жасау' },
      { id: 't12-p3', prompt: 'Random Falloff', match: 'Таулы бедер мен табиғи кедір-бұдыр жасау' },
      { id: 't12-p4', prompt: 'Mouse Wheel (G кезінде)', match: 'Ықпал ету радиусын үлкейту / кішірейту' },
    ],
  },
  {
    id: 'g-t12-quiz',
    topicId: 12,
    type: 'Викторина ойыны',
    title: 'Органикалық деформация тәсілдері',
    description: 'Proportional Editing радиусы мен режимдері.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't12-q1',
        question: 'Proportional Editing қосулы тұрғанда шеңбер радиусы мүлдем көрінбесе не істеу керек?',
        options: [
          'G пернесін басқан кезде Scroll дөңгелегімен радиусты кішірейту/үлкейту',
          'Blender-ді қайта ашу',
          'Object Mode-қа шығу',
          'Numpad 0 басу',
        ],
        correctIndex: 0,
      },
      {
        id: 't12-q2',
        question: 'Бір-біріне тиіп тұрған, бірақ байланыспаған бөлек элементтерге әсер етпеу үшін қай опция қосылады?',
        options: ['Connected Only', 'Projected (2D)', 'Individual Origins', 'Clipping'],
        correctIndex: 0,
      },
      {
        id: 't12-q3',
        question: 'Үшкір шыңды төбе (Sharp peak) жасау үшін қай Falloff түрі таңдалады?',
        options: ['Sharp', 'Constant', 'Linear', 'Sphere'],
        correctIndex: 0,
      },
    ],
  },

  // T-13
  {
    id: 'g-t13-match',
    topicId: 13,
    type: 'Сәйкестендіру ойыны',
    title: 'Жинақ бірлігі және иерархия',
    description: 'Аралық бақылау жинақтау командаларын сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't13-p1', prompt: 'Ctrl + J', match: 'Бөлек нысандарды бір Mesh-ке біріктіру (Join)' },
      { id: 't13-p2', prompt: 'Ctrl + P', match: 'Parent-Child байланысын орнату' },
      { id: 't13-p3', prompt: 'Alt + P', match: 'Parent байланысын үзу (Clear Parent)' },
      { id: 't13-p4', prompt: 'M (Object Mode)', match: 'Нысанды басқа Collection-ға көшіру' },
    ],
  },
  {
    id: 'g-t13-quiz',
    topicId: 13,
    type: 'Викторина ойыны',
    title: 'Аралық бақылау: Assembly тексерісі',
    description: '1–12 тақырыптарды қорытындылайтын бақылау тесті.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't13-q1',
        question: 'Бірнеше бөлшекті бірге жылжытып, бірақ әрқайсысын бөлек бұру мүмкіндігін сақтау үшін қайсысы қолданылады?',
        options: ['Parent-Child (Ctrl + P) немесе Empty', 'Join (Ctrl + J)', 'Boolean', 'Merge'],
        correctIndex: 0,
      },
      {
        id: 't13-q2',
        question: 'Нысандар тобын Outliner-де папка тәрізді реттеу элементі қалай аталады?',
        options: ['Collection', 'Armature', 'Lattice', 'Shader'],
        correctIndex: 0,
      },
      {
        id: 't13-q3',
        question: 'Айналмалы біліктің дәл ортасынан бұрылуы үшін не дұрыс орналасуы керек?',
        options: ['Origin нүктесі (Set Origin)', '3D Cursor өшірілуі', 'Camera', 'Timeline'],
        correctIndex: 0,
      },
    ],
  },

  // T-14
  {
    id: 'g-t14-match',
    topicId: 14,
    type: 'Сәйкестендіру ойыны',
    title: 'Цифрлық мүсіндеу қылқаламдары',
    description: 'Sculpt Mode қылқаламдары мен пернелерін сәйкестендіріңіз.',
    questionCountLabel: '5 жұп',
    pairs: [
      { id: 't14-p1', prompt: 'Grab (G)', match: 'Негізгі силуэт пен пішінді тартып созу' },
      { id: 't14-p2', prompt: 'Clay Strips', match: 'Бетке саз балшық жолақтарын қосу' },
      { id: 't14-p3', prompt: 'Shift (ұстап тұру)', match: 'Кез келген қылқалам кезінде Smooth (тегістеу)' },
      { id: 't14-p4', prompt: 'F / Shift + F', match: 'Қылқалам радиусы мен күшін (Strength) реттеу' },
      { id: 't14-p5', prompt: 'Ctrl + R (Sculpt)', match: 'Voxel Remesh орындау' },
    ],
  },
  {
    id: 'g-t14-quiz',
    topicId: 14,
    type: 'Викторина ойыны',
    title: 'Dyntopo және Voxel Remesh',
    description: 'Мүсіндеу топологиясы бойынша сұрақтар.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't14-q1',
        question: 'Мүсіндеу кезінде қылқалам бағытын ішке батыру (теріс әсер) үшін қай перне ұсталады?',
        options: ['Ctrl', 'Alt', 'Tab', 'Space'],
        correctIndex: 0,
      },
      {
        id: 't14-q2',
        question: 'Remesh орындамас бұрын воксель өлшемін визуалды тормен көріп баптау пернесі?',
        options: ['R (немесе Shift + R)', 'M', 'K', 'J'],
        correctIndex: 0,
      },
      {
        id: 't14-q3',
        question: 'Тас немесе барельефке өткір ойық сызықтар салу үшін қай қылқалам қолайлы?',
        options: ['Crease немесе Draw Sharp', 'Grab', 'Elastic Deform', 'Smooth'],
        correctIndex: 0,
      },
    ],
  },

  // T-15
  {
    id: 'g-t15-quiz',
    topicId: 15,
    type: 'Викторина ойыны',
    title: 'Ретопология негіздері',
    description: 'High-Poly мүсіннен Low-Poly тор түсіру сұрақтары.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't15-q1',
        question: 'Ретопология кезінде төбелер High-Poly бетіне жабысып тұруы үшін Snap режимі қандай күйге қойылады?',
        options: ['Face Project', 'Increment', 'Volume', 'Edge Center'],
        correctIndex: 0,
      },
      {
        id: 't15-q2',
        question: 'Жасалған Low-Poly торды High-Poly бетіне автоматты түрде тартатын модификатор?',
        options: ['Shrinkwrap', 'Array', 'Solidify', 'Skin'],
        correctIndex: 0,
      },
      {
        id: 't15-q3',
        question: 'Неліктен ойын немесе инженерлік анимацияда миллион полигонды High-Poly тікелей қолданылмайды?',
        options: [
          'Есептеу жүктемесі тым жоғары және UV/анимацияға ауыр',
          'Blender оны сақтай алмайды',
          'Материал қосу мүмкін емес',
          'Камера көрмей қалады',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t15-puzzle',
    topicId: 15,
    type: 'Терминдер пазлы',
    title: 'Жабыстыру модификаторы',
    description: 'Ретопологияда Low-Poly торды негізгі модель бетіне тартатын модификатор атауын жазыңыз.',
    questionCountLabel: '1 тапсырма',
    puzzlePrompt: 'High-Poly бетіне Low-Poly торды дәл жатқызу үшін қолданылатын Blender модификаторының атауы?',
    puzzleAnswer: 'Shrinkwrap',
  },

  // T-16
  {
    id: 'g-t16-match',
    topicId: 16,
    type: 'Сәйкестендіру ойыны',
    title: 'UV Unwrapping терминдері',
    description: 'UV жаю процесіндегі негізгі ұғымдарды сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't16-p1', prompt: 'Mark Seam', match: 'Торды қиып ашатын тігіс сызығын белгілеу' },
      { id: 't16-p2', prompt: 'U -> Unwrap', match: 'Белгіленген тігістер бойынша 2D жайма жасау' },
      { id: 't16-p3', prompt: 'Texel Density', match: 'Бірлік ауданға келетін текстура пикселінің тығыздығы' },
      { id: 't16-p4', prompt: 'Checker Texture', match: 'UV созылуы мен бұрмалануын тексеру торы' },
    ],
  },
  {
    id: 'g-t16-quiz',
    topicId: 16,
    type: 'Викторина ойыны',
    title: 'UV-жайма және тігістер сапасы',
    description: 'Текстуралық жаюдағы қателерді анықтау тесті.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't16-q1',
        question: 'Checker текстурасында шаршылар тіктөртбұрыш болып созылып кетсе не істеу керек?',
        options: [
          'Ctrl + A -> Scale орындап, қосымша Seam қою',
          'Камераны бұру',
          'Subdivision қосу',
          'Жарықты өшіру',
        ],
        correctIndex: 0,
      },
      {
        id: 't16-q2',
        question: 'UV аралшаларын (Islands) орналастырғанда арасында Margin қалдыру не үшін қажет?',
        options: [
          'Мипмаппинг (Mipmapping) кезінде түстер араласып кетпеуі үшін',
          'Файлды жеңілдету үшін',
          'Тек әдемі көрінуі үшін',
          'Рендерді баяулату үшін',
        ],
        correctIndex: 0,
      },
      {
        id: 't16-q3',
        question: 'UV жаю мәзірін ашатын жылдам перне?',
        options: ['U', 'V', 'Y', 'P'],
        correctIndex: 0,
      },
    ],
  },

  // T-17
  {
    id: 'g-t17-match',
    topicId: 17,
    type: 'Сәйкестендіру ойыны',
    title: 'Principled BSDF параметрлері',
    description: 'Шейдер параметрлерін физикалық сипатымен сәйкестендіріңіз.',
    questionCountLabel: '5 жұп',
    pairs: [
      { id: 't17-p1', prompt: 'Metallic = 1.0', match: 'Таза металл (хром, болат, алтын)' },
      { id: 't17-p2', prompt: 'Roughness = 0.0', match: 'Мінсіз тегіс айналы бет' },
      { id: 't17-p3', prompt: 'Transmission = 1.0', match: 'Жарық өткізетін мөлдір шыны / су' },
      { id: 't17-p4', prompt: 'IOR = 1.45 - 1.52', match: 'Шыны мен пластиктің жарық сыну көрсеткіші' },
      { id: 't17-p5', prompt: 'Coat Weight', match: 'Бетке жылтыр автолак қабатын қосу' },
    ],
  },
  {
    id: 'g-t17-quiz',
    topicId: 17,
    type: 'Викторина ойыны',
    title: 'Материалдар физикасы',
    description: 'Металл, пластик және шыны шейдерлері бойынша тест.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't17-q1',
        question: 'Күңгірт (матовый) пластик жасау үшін Metallic және Roughness қалай қойылады?',
        options: [
          'Metallic = 0, Roughness = 0.5–0.7',
          'Metallic = 1, Roughness = 0.0',
          'Transmission = 1, Roughness = 0.0',
          'Metallic = 0.5, IOR = 3.0',
        ],
        correctIndex: 0,
      },
      {
        id: 't17-q2',
        question: 'Бір нысанның екі бөлігіне (мысалы, корпус пен экран) әртүрлі материал беру қалай орындалады?',
        options: [
          'Material Properties ішінде жаңа слот қосып, Edit Mode-та Assign басу',
          'Нысанды жою',
          'Тек жарық түсін ауыстыру',
          'UV өшіру',
        ],
        correctIndex: 0,
      },
      {
        id: 't17-q3',
        question: 'Алтын немесе мыс сияқты түсті металл алу үшін түс қайда беріледі?',
        options: ['Base Color (Metallic = 1)', 'Emission', 'Alpha', 'Subsurface'],
        correctIndex: 0,
      },
    ],
  },

  // T-18
  {
    id: 'g-t18-match',
    topicId: 18,
    type: 'Сәйкестендіру ойыны',
    title: 'Shader Editor түйіндері',
    description: 'Процедуралық түйіндерді қызметімен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't18-p1', prompt: 'Noise Texture', match: 'Табиғи дақ, бұлт, тот және толқын өрнегі' },
      { id: 't18-p2', prompt: 'ColorRamp', match: 'Қара-ақ мәндерді түстер мен контрастқа түрлендіру' },
      { id: 't18-p3', prompt: 'Bump Node', match: 'Height картасын беттік рельефке (Normal) айналдыру' },
      { id: 't18-p4', prompt: 'Wave Texture', match: 'Ағаш талшықтары мен жолақты өрнек жасау' },
    ],
  },
  {
    id: 'g-t18-quiz',
    topicId: 18,
    type: 'Викторина ойыны',
    title: 'Процедуралық текстуралау',
    description: 'Суретсіз түйіндер арқылы материал құру.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't18-q1',
        question: 'Noise Texture өрнегі нысан бетінде созылмай біркелкі жатуы үшін Texture Coordinate-тың қай шығысы жалғанады?',
        options: ['Object', 'Window', 'Reflection', 'Normal'],
        correctIndex: 0,
      },
      {
        id: 't18-q2',
        question: 'Металдың бір жері жылтыр, ал тот басқан жері күңгірт болуы үшін ColorRamp қай кіріске жалғанады?',
        options: ['Roughness', 'IOR', 'Alpha', 'Subsurface'],
        correctIndex: 0,
      },
      {
        id: 't18-q3',
        question: 'Түйінді шейдерде ұяшық/тас/кристалл өрнегін жасайтын текстура түйіні?',
        options: ['Voronoi Texture', 'Mix', 'Invert', 'Principled'],
        correctIndex: 0,
      },
    ],
  },

  // T-19
  {
    id: 'g-t19-quiz',
    topicId: 19,
    type: 'Викторина ойыны',
    title: 'PBR текстура карталары және Color Space',
    description: 'Albedo, Roughness, Metallic және Normal карталарын қосу ережелері.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't19-q1',
        question: 'Normal, Roughness және Metallic карталарын қосқанда Image Texture түйінінде Color Space қандай болуы тиіс?',
        options: ['Non-Color', 'sRGB', 'Linear Rec.2020', 'AgX'],
        correctIndex: 0,
      },
      {
        id: 't19-q2',
        question: 'Node Wrangler қосулы тұрғанда PBR жинағын бір ретте автоматты жалғау пернесі?',
        options: ['Ctrl + Shift + T', 'Ctrl + Alt + B', 'Shift + A', 'Alt + Z'],
        correctIndex: 0,
      },
      {
        id: 't19-q3',
        question: 'Image Texture (Normal) шығысы Principled BSDF-тегі Normal кірісіне қай түйін арқылы өтеді?',
        options: ['Normal Map түйіні арқылы', 'ColorRamp арқылы', 'Тікелей Emission-ға', 'Mix Color арқылы'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t19-blitz',
    topicId: 19,
    type: 'Блиц-ойын (Дұрыс/Бұрыс)',
    title: 'Normal Map және sRGB',
    description: 'Color Space баптауы бойынша блиц тексеріс.',
    questionCountLabel: '1 блиц',
    blitzStatement: 'Normal Map суретінде Color Space күйін sRGB қалпында қалдырсақ, рельеф бағыты дұрыс есептеледі.',
    blitzAnswer: false,
  },

  // T-20
  {
    id: 'g-t20-match',
    topicId: 20,
    type: 'Сәйкестендіру ойыны',
    title: 'Texture Baking параметрлері',
    description: 'High-Poly -> Low-Poly пісіру баптауларын сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't20-p1', prompt: 'Selected to Active', match: 'High-Poly бөлшегін таңдалған Low-Poly-ға пісіру' },
      { id: 't20-p2', prompt: 'Max Ray Distance', match: 'Сәулелердің бетті іздеу шекті қашықтығы' },
      { id: 't20-p3', prompt: 'Bake Type: Normal', match: 'Беттік детализация мен бедер бағытын жазу' },
      { id: 't20-p4', prompt: 'Extrusion', match: 'Сәуле басталатын виртуалды қабықшаны кеңейту' },
    ],
  },
  {
    id: 'g-t20-quiz',
    topicId: 20,
    type: 'Викторина ойыны',
    title: 'Cycles-те текстура пісіру',
    description: 'Baking кезіндегі рет пен ақауларды түзету.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't20-q1',
        question: 'Texture Baking функциясы Blender-де қай рендер қозғалтқышында жұмыс істейді?',
        options: ['Cycles', 'Workbench', 'Тек Eevee', 'Timeline'],
        correctIndex: 0,
      },
      {
        id: 't20-q2',
        question: 'Normal Map пісіргенде ақ/сары дақтар (Missed rays) шықса қай параметрді арттырады?',
        options: ['Extrusion және Max Ray Distance', 'Roughness', 'Samples = 1', 'FOV'],
        correctIndex: 0,
      },
      {
        id: 't20-q3',
        question: 'Пісіру басталар алдында Shader Editor-да қай түйін таңдаулы (Active) тұруы шарт?',
        options: ['Бос Image Texture түйіні', 'Material Output', 'Light', 'Camera'],
        correctIndex: 0,
      },
    ],
  },

  // T-21
  {
    id: 'g-t21-match',
    topicId: 21,
    type: 'Сәйкестендіру ойыны',
    title: 'Үш нүктелі жарық схемасы',
    description: 'Студиялық жарық көздерін рөлімен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't21-p1', prompt: 'Key Light', match: 'Негізгі жарық пен басты көлеңке бағытын береді' },
      { id: 't21-p2', prompt: 'Fill Light', match: 'Қатты қара көлеңкелерді жұмсартып толтырады' },
      { id: 't21-p3', prompt: 'Rim Light', match: 'Нысанды артқы фоннан бөліп силуэт сызады' },
      { id: 't21-p4', prompt: 'HDRI Environment', match: 'Шынайы қоршаған орта шағылысын береді' },
    ],
  },
  {
    id: 'g-t21-quiz',
    topicId: 21,
    type: 'Викторина ойыны',
    title: 'Жарық және көлеңке өнері',
    description: 'Area Light өлшемі мен HDRI баптаулары.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't21-q1',
        question: 'Area Light шамының көлеңкесін неғұрлым жұмсақ ету үшін не істеу керек?',
        options: ['Шамның өлшемін (Size) үлкейту', 'Өлшемін 0.01м ету', 'Шамды өшіру', 'Color = қара қою'],
        correctIndex: 0,
      },
      {
        id: 't21-q2',
        question: 'HDRI панорамасын (.exr / .hdr) World бөлімінде қай түйін арқылы қосады?',
        options: ['Environment Texture', 'Image Texture', 'Noise Texture', 'Bump'],
        correctIndex: 0,
      },
      {
        id: 't21-q3',
        question: 'Өнім рендерінде металл жиектерін әдемі жарқыратып, фоннан ажырататын жарық?',
        options: ['Rim Light (Контурлық жарық)', 'Тек Ambient', 'Floor', 'Timeline'],
        correctIndex: 0,
      },
    ],
  },

  // T-22
  {
    id: 'g-t22-match',
    topicId: 22,
    type: 'Сәйкестендіру ойыны',
    title: 'Камера және оптика пернелері',
    description: 'Камера баптауларын пернелер және оптикамен сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't22-p1', prompt: 'Numpad 0', match: 'Белсенді камера көрінісіне өту' },
      { id: 't22-p2', prompt: 'Ctrl + Alt + Numpad 0', match: 'Камераны ағымдағы Viewport көрінісіне әкелу' },
      { id: 't22-p3', prompt: 'Focal Length 85mm', match: 'Портрет және өнім деталіне арналған линза' },
      { id: 't22-p4', prompt: 'Depth of Field (F-Stop)', match: 'Фокус аймағы мен фон бұлыңғырлығын реттеу' },
    ],
  },
  {
    id: 'g-t22-quiz',
    topicId: 22,
    type: 'Викторина ойыны',
    title: 'Композиция және кадр',
    description: 'Камера линзалары мен үштен бір ережесі.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't22-q1',
        question: 'Өнеркәсіптік өнімнің пропорциясы бұрмаланбауы үшін қай фокустық қашықтық жиі таңдалады?',
        options: ['50mm – 85mm', '12mm (өте кең)', '8mm', '1mm'],
        correctIndex: 0,
      },
      {
        id: 't22-q2',
        question: 'F-Stop (Aperture) мәнін төмендеткен сайын (мысалы, f/1.8) фон қалай өзгереді?',
        options: ['Фон көбірек бұлыңғырланады (күшті Bokeh)', 'Фон мүлдем анық болады', 'Жарық өшеді', 'Өлшемі кішірейеді'],
        correctIndex: 0,
      },
      {
        id: 't22-q3',
        question: 'Камера көрінісін бұрмай, тышқанмен кадрды еркін бағыттау үшін N панелінде қай құсбелгі қойылады?',
        options: ['Camera to View', '3D Cursor', 'X-Ray', 'Auto Key'],
        correctIndex: 0,
      },
    ],
  },

  // T-23
  {
    id: 'g-t23-quiz',
    topicId: 23,
    type: 'Викторина ойыны',
    title: 'Cycles, Eevee және AgX рендері',
    description: 'Рендер сапасын арттыру және шуды жою сұрақтары.',
    questionCountLabel: '4 сұрақ',
    questions: [
      {
        id: 't23-q1',
        question: 'Финалдық сурет рендерін (Render Image) іске қосатын жылдам перне?',
        options: ['F12', 'F1', 'Ctrl + R', 'Shift + A'],
        correctIndex: 0,
      },
      {
        id: 't23-q2',
        question: 'Blender 4.2-де жарық пен түстерді табиғи көрсету үшін қай Color Management View Transform ұсынылады?',
        options: ['AgX', 'Raw', 'False Color', 'Standard'],
        correctIndex: 0,
      },
      {
        id: 't23-q3',
        question: 'Cycles рендеріндегі түйіршікті шуды (Noise) тазарту үшін қай функция қосылады?',
        options: ['Denoise (OpenImageDenoise)', 'Solidify', 'Mirror', 'Snapping'],
        correctIndex: 0,
      },
      {
        id: 't23-q4',
        question: 'Шыны мен мөлдір беттер қарайып кетпеуі үшін Light Paths ішінде қай мән тексеріледі?',
        options: ['Transmission және Glossy bounces', 'Timeline FPS', 'Grid Scale', 'Snap'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'g-t23-blitz',
    topicId: 23,
    type: 'Блиц-ойын (Дұрыс/Бұрыс)',
    title: 'Cycles және Ray Tracing',
    description: 'Рендер қозғалтқыштары жөніндегі блиц сұрақ.',
    questionCountLabel: '1 блиц',
    blitzStatement: 'Cycles қозғалтқышы нақты физикалық жарық сәулелерін есептейтін Path Tracing алгоритміне негізделген.',
    blitzAnswer: true,
  },

  // T-24
  {
    id: 'g-t24-match',
    topicId: 24,
    type: 'Сәйкестендіру ойыны',
    title: 'Қорытынды жобаны тапсыру тәртібі',
    description: 'Жобаны қорғау алдындағы тексеру қадамдарын сәйкестендіріңіз.',
    questionCountLabel: '4 жұп',
    pairs: [
      { id: 't24-p1', prompt: 'Pack Resources', match: 'Барлық сыртқы текстураларды .blend ішіне сақтау' },
      { id: 't24-p2', prompt: 'Purge Unused Data', match: 'Қолданылмайтын артық материал мен торларды тазалау' },
      { id: 't24-p3', prompt: 'Turntable Render', match: 'Модельді 360° айналдырып барлық жағынан көрсету' },
      { id: 't24-p4', prompt: 'Wireframe Overlay', match: 'Модельдің таза топологиясын дәлелдеп көрсету' },
    ],
  },
  {
    id: 'g-t24-quiz',
    topicId: 24,
    type: 'Викторина ойыны',
    title: 'Қорытынды қорғауға дайындық',
    description: 'Жоба файлдарын тасымалдау және презентация сұрақтары.',
    questionCountLabel: '3 сұрақ',
    questions: [
      {
        id: 't24-q1',
        question: 'Басқа компьютерде .blend файлын ашқанда текстуралар қызғылт (жоғалған) болып шықпауы үшін не орындалады?',
        options: [
          'File -> External Data -> Pack Resources',
          'Тек Ctrl + S басу',
          'Render -> View Render',
          'Edit -> Undo',
        ],
        correctIndex: 0,
      },
      {
        id: 't24-q2',
        question: 'Қорытынды презентацияда модельдің топология сапасын көрсету үшін қандай көрініс рендері қосылады?',
        options: ['Wireframe / Clay көрінісі', 'Тек Timeline', 'Бос фон', 'Тек Outliner скриншоты'],
        correctIndex: 0,
      },
      {
        id: 't24-q3',
        question: 'Жобадағы пайдаланылмай қалған ескі суреттер мен материалдарды өшіру командасы?',
        options: ['File -> Clean Up -> Purge Unused Data', 'Object -> Join', 'Mesh -> Extrude', 'Add -> Camera'],
        correctIndex: 0,
      },
    ],
  },
];
