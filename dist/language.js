(() => {
  const languages = ['pt', 'ar', 'es', 'el', 'ja', 'zh', 'ko'];
  const phrases = {
    'Overview': ['Visão geral', 'نظرة عامة', 'Resumen', 'Επισκόπηση', '概要', '概览', '개요'],
    'Choose language': ['Escolher idioma', 'اختر اللغة', 'Elegir idioma', 'Επιλογή γλώσσας', '言語を選択', '选择语言', '언어 선택'],
    'Profile': ['Perfil', 'الملف الشخصي', 'Perfil', 'Προφίλ', 'プロフィール', '个人简介', '프로필'],
    'Philosophy': ['Filosofia', 'الفلسفة', 'Filosofía', 'Φιλοσοφία', '哲学', '理念', '철학'],
    'Methodology': ['Metodologia', 'المنهجية', 'Metodología', 'Μεθοδολογία', 'メソッド', '方法论', '방법론'],
    'Game model': ['Modelo de jogo', 'نموذج اللعب', 'Modelo de juego', 'Μοντέλο παιχνιδιού', 'ゲームモデル', '比赛模式', '게임 모델'],
    'Attacking': ['Ataque', 'الهجوم', 'Ataque', 'Επίθεση', '攻撃', '进攻', '공격'],
    'Defending': ['Defesa', 'الدفاع', 'Defensa', 'Άμυνα', '守備', '防守', '수비'],
    'Players': ['Jogadores', 'اللاعبون', 'Jugadores', 'Παίκτες', '選手', '球员', '선수'],
    'Honors': ['Conquistas', 'الألقاب', 'Palmarés', 'Διακρίσεις', '実績', '荣誉', '수상 경력'],
    'Contact': ['Contato', 'اتصل بنا', 'Contacto', 'Επικοινωνία', 'お問い合わせ', '联系', '문의'],
    'COACH PROFILE / 2026': ['PERFIL DO TREINADOR / 2026', 'الملف التدريبي / 2026', 'PERFIL DEL ENTRENADOR / 2026', 'ΠΡΟΦΙΛ ΠΡΟΠΟΝΗΤΗ / 2026', 'コーチプロフィール / 2026', '教练简介 / 2026', '코치 프로필 / 2026'],
    'CBF Pro License · Youth development': ['Licença Pro da CBF · Formação de jovens', 'رخصة CBF الاحترافية · تطوير الناشئين', 'Licencia Pro de la CBF · Desarrollo juvenil', 'Δίπλωμα Pro της CBF · Ανάπτυξη νέων', 'CBFプロライセンス · 育成年代', '巴西足协职业级执照 · 青年球员培养', 'CBF 프로 라이선스 · 유소년 육성'],
    'CBF Pro License': ['Licença Pro da CBF', 'رخصة CBF الاحترافية', 'Licencia Pro de la CBF', 'Δίπλωμα Pro της CBF', 'CBFプロライセンス', '巴西足协职业级执照', 'CBF 프로 라이선스'],
    'Coach profile': ['Perfil do treinador', 'الملف التدريبي', 'Perfil del entrenador', 'Προφίλ προπονητή', 'コーチプロフィール', '教练简介', '코치 프로필'],
    'Building intelligent, confident players — and teams that know how to play.': ['Formando jogadores inteligentes e confiantes — e equipes que sabem jogar.', 'بناء لاعبين أذكياء وواثقين — وفرق تعرف كيف تلعب.', 'Formar jugadores inteligentes y seguros — y equipos que saben jugar.', 'Δημιουργώντας έξυπνους παίκτες με αυτοπεποίθηση — και ομάδες που ξέρουν να παίζουν.', '賢く自信に満ちた選手を育て、プレーを理解するチームをつくる。', '培养聪明、自信的球员，打造懂得如何比赛的球队。', '영리하고 자신감 있는 선수, 그리고 경기할 줄 아는 팀을 만듭니다.'],
    'Brazil': ['Brasil', 'البرازيل', 'Brasil', 'Βραζιλία', 'ブラジル', '巴西', '브라질'],
    'Player development': ['Desenvolvimento de jogadores', 'تطوير اللاعبين', 'Desarrollo de jugadores', 'Ανάπτυξη παικτών', '選手育成', '球员培养', '선수 육성'],
    'High performance': ['Alto rendimento', 'الأداء العالي', 'Alto rendimiento', 'Υψηλή απόδοση', 'ハイパフォーマンス', '高水平竞技', '고성능'],
    'Explore player record': ['Ver trajetória dos jogadores', 'استكشف سجل اللاعبين', 'Ver trayectoria de los jugadores', 'Δείτε την πορεία των παικτών', '選手の実績を見る', '查看球员培养记录', '선수 육성 기록 보기'],
    'Coaching approach': ['Abordagem de treinamento', 'نهج التدريب', 'Enfoque de entrenamiento', 'Προπονητική προσέγγιση', '指導方針', '执教理念', '지도 방식'],
    'Elder Campos · Santos': ['Elder Campos · Santos', 'إيلدر كامبوس · سانتوس', 'Elder Campos · Santos', 'Elder Campos · Σάντος', 'エルデル・カンポス · サントス', '埃尔德·坎波斯 · 桑托斯', '엘데르 캄포스 · 산투스'],
    '01 / Coach profile': ['01 / Perfil do treinador', '01 / الملف التدريبي', '01 / Perfil del entrenador', '01 / Προφίλ προπονητή', '01 / コーチプロフィール', '01 / 教练简介', '01 / 코치 프로필'],
    'Develop the player.': ['Desenvolver o jogador.', 'طوّر اللاعب.', 'Desarrollar al jugador.', 'Αναπτύξτε τον παίκτη.', '選手を育てる。', '培养球员。', '선수를 성장시킵니다.'],
    'Connect the team.': ['Conectar a equipe.', 'اربط الفريق.', 'Conectar al equipo.', 'Συνδέστε την ομάδα.', 'チームをつなぐ。', '凝聚球队。', '팀을 하나로 연결합니다.'],
    'Elder Campos is a youth-development and high-performance coach with a CBF Pro License.': ['Elder Campos é treinador de formação e alto rendimento, com Licença Pro da CBF.', 'إيلدر كامبوس مدرب لتطوير الناشئين والأداء العالي، ويحمل رخصة CBF الاحترافية.', 'Elder Campos es entrenador de formación juvenil y alto rendimiento, con Licencia Pro de la CBF.', 'Ο Elder Campos είναι προπονητής ανάπτυξης νέων και υψηλής απόδοσης, με δίπλωμα Pro της CBF.', 'エルデル・カンポスは、CBFプロライセンスを持つ育成年代・ハイパフォーマンスのコーチです。', '埃尔德·坎波斯是一名青年培养与高水平竞技教练，持有巴西足协职业级执照。', '엘데르 캄포스는 CBF 프로 라이선스를 보유한 유소년 육성 및 고성능 코치입니다.'],
    'His work prepares players for the demands of professional football through tactical intelligence, technical growth and personal discipline—supporting success on and off the pitch.': ['Seu trabalho prepara os jogadores para as exigências do futebol profissional por meio de inteligência tática, evolução técnica e disciplina pessoal — dentro e fora de campo.', 'يُعدّ عمله اللاعبين لمتطلبات كرة القدم الاحترافية عبر الذكاء التكتيكي والتطور الفني والانضباط الشخصي — داخل الملعب وخارجه.', 'Su trabajo prepara a los jugadores para las exigencias del fútbol profesional mediante inteligencia táctica, crecimiento técnico y disciplina personal, dentro y fuera del campo.', 'Το έργο του προετοιμάζει τους παίκτες για τις απαιτήσεις του επαγγελματικού ποδοσφαίρου με τακτική ευφυΐα, τεχνική εξέλιξη και προσωπική πειθαρχία — εντός και εκτός γηπέδου.', '戦術的な理解、技術の向上、規律を通じて、選手がプロの要求に応え、ピッチ内外で成長できるよう支援します。', '通过提升战术理解、技术能力与个人自律，帮助球员适应职业足球要求，在球场内外取得成长。', '전술적 지능, 기술 향상, 자기 규율을 통해 선수들이 프로 축구의 요구에 대비하고 경기장 안팎에서 성장하도록 돕습니다.'],
    'Coaching identity': ['Identidade de treinador', 'هوية التدريب', 'Identidad de entrenador', 'Προπονητική ταυτότητα', '指導者としての理念', '执教风格', '지도 철학'],
    'A modern, player-centered approach built around constructive build-up, intelligent positional structures, efficient decisions in the final third and rapid, organized transitions.': ['Uma abordagem moderna e centrada no jogador, baseada na construção desde trás, em estruturas posicionais inteligentes, decisões eficientes no terço final e transições rápidas e organizadas.', 'نهج حديث يضع اللاعب في المركز، ويرتكز على البناء المنظم من الخلف والتمركز الذكي والقرارات الفعالة في الثلث الأخير والتحولات السريعة والمنظمة.', 'Un enfoque moderno centrado en el jugador, basado en una salida elaborada, estructuras posicionales inteligentes, decisiones eficaces en el último tercio y transiciones rápidas y organizadas.', 'Μια σύγχρονη προσέγγιση με επίκεντρο τον παίκτη, με οργανωμένη ανάπτυξη από πίσω, έξυπνες θέσεις, αποτελεσματικές αποφάσεις στο τελευταίο τρίτο και γρήγορες, οργανωμένες μεταβάσεις.', '後方からの組み立て、賢いポジショニング、敵陣での効果的な判断、素早く組織的な切り替えを軸とする、選手中心の現代的なアプローチ。', '以球员为中心，通过有组织的后场出球、聪明的站位、进攻三区的高效决策以及快速有序的攻防转换，打造现代化打法。', '후방 빌드업, 지능적인 위치 구조, 공격 지역에서의 효율적인 판단, 빠르고 조직적인 전환을 중심으로 한 선수 중심의 현대적 접근입니다.'],
    'Core values': ['Valores essenciais', 'القيم الأساسية', 'Valores fundamentales', 'Βασικές αξίες', '大切にする価値観', '核心价值观', '핵심 가치'],
    'Ethics · Innovation · Leadership · Human development': ['Ética · Inovação · Liderança · Desenvolvimento humano', 'الأخلاق · الابتكار · القيادة · التنمية الإنسانية', 'Ética · Innovación · Liderazgo · Desarrollo humano', 'Ηθική · Καινοτομία · Ηγεσία · Ανθρώπινη ανάπτυξη', '倫理 · 革新 · リーダーシップ · 人間的成長', '道德 · 创新 · 领导力 · 人的成长', '윤리 · 혁신 · 리더십 · 인간적 성장'],
    'On the training ground': ['No campo de treinamento', 'في ملعب التدريب', 'En el campo de entrenamiento', 'Στο γήπεδο προπόνησης', 'トレーニンググラウンドにて', '训练场上', '훈련장에서'],
    'Elder Campos · On the training ground': ['Elder Campos · No campo de treinamento', 'إيلدر كامبوس · في ملعب التدريب', 'Elder Campos · En el campo de entrenamiento', 'Elder Campos · Στο γήπεδο προπόνησης', 'エルデル・カンポス · トレーニンググラウンドにて', '埃尔德·坎波斯 · 训练场上', '엘데르 캄포스 · 훈련장에서'],
    '02 / Coaching philosophy': ['02 / Filosofia de treinamento', '02 / فلسفة التدريب', '02 / Filosofía de entrenamiento', '02 / Προπονητική φιλοσοφία', '02 / 指導哲学', '02 / 执教理念', '02 / 지도 철학'],
    'Player first.': ['O jogador em primeiro lugar.', 'اللاعب أولاً.', 'El jugador primero.', 'Πρώτα ο παίκτης.', '選手を第一に。', '球员优先。', '선수가 먼저입니다.'],
    'Team always.': ['A equipe sempre.', 'والفريق دائماً.', 'El equipo siempre.', 'Πάντα η ομάδα.', '常にチームを。', '始终着眼球队。', '팀을 항상 생각합니다.'],
    'Player-centered development': ['Desenvolvimento centrado no jogador', 'تطوير يضع اللاعب في المركز', 'Desarrollo centrado en el jugador', 'Ανάπτυξη με επίκεντρο τον παίκτη', '選手中心の育成', '以球员为中心的发展', '선수 중심 육성'],
    'Treat the player as a person first. Grow personal responsibility alongside technical and tactical ability.': ['Enxergar primeiro a pessoa. Desenvolver a responsabilidade pessoal junto com as capacidades técnica e tática.', 'التعامل مع اللاعب كإنسان أولاً، وتنمية المسؤولية الشخصية إلى جانب القدرات الفنية والتكتيكية.', 'Ver primero a la persona. Desarrollar la responsabilidad personal junto con las capacidades técnicas y tácticas.', 'Αντιμετωπίστε πρώτα τον παίκτη ως άνθρωπο. Καλλιεργήστε την προσωπική ευθύνη μαζί με τις τεχνικές και τακτικές ικανότητες.', 'まず一人の人間として選手と向き合い、技術・戦術とともに自立心を育てる。', '首先关注球员作为一个人的成长，同时培养个人责任感与技术、战术能力。', '선수를 먼저 한 사람으로 대하고, 기술·전술 능력과 함께 개인의 책임감을 키웁니다.'],
    'Holistic club integration': ['Integração ampla ao clube', 'التكامل الشامل داخل النادي', 'Integración integral en el club', 'Ολιστική ενσωμάτωση στον σύλλογο', 'クラブ全体との連携', '融入俱乐部整体', '구단 전체의 통합'],
    'Work in alignment with performance staff, administration and every department supporting player development.': ['Atuar em sintonia com a comissão de desempenho, a administração e todos os departamentos que apoiam o desenvolvimento dos jogadores.', 'العمل بتنسيق مع فريق الأداء والإدارة وكل الأقسام الداعمة لتطوير اللاعبين.', 'Trabajar en coordinación con el equipo de rendimiento, la administración y todos los departamentos que apoyan el desarrollo del jugador.', 'Συνεργαστείτε με το επιτελείο απόδοσης, τη διοίκηση και κάθε τμήμα που στηρίζει την ανάπτυξη των παικτών.', 'パフォーマンス部門、運営、選手育成を支えるすべての部署と連携する。', '与竞技团队、管理层及所有支持球员发展的部门协同工作。', '퍼포먼스 스태프, 행정팀, 선수 육성을 지원하는 모든 부서와 협력합니다.'],
    'Collective responsibility': ['Responsabilidade coletiva', 'المسؤولية الجماعية', 'Responsabilidad colectiva', 'Συλλογική ευθύνη', '全員で担う責任', '集体责任', '공동의 책임'],
    'Connect the academy and first team. Every area of the club contributes to performance and long-term institutional growth.': ['Conectar a base ao time principal. Cada área do clube contribui para o desempenho e o crescimento institucional a longo prazo.', 'ربط الأكاديمية بالفريق الأول. يساهم كل قسم في النادي في الأداء والنمو المؤسسي على المدى الطويل.', 'Conectar la cantera con el primer equipo. Cada área del club contribuye al rendimiento y al crecimiento institucional a largo plazo.', 'Συνδέστε την ακαδημία με την πρώτη ομάδα. Κάθε τομέας του συλλόγου συμβάλλει στην απόδοση και τη μακροπρόθεσμη ανάπτυξη.', '育成組織とトップチームをつなぎ、クラブのあらゆる部門が成果と長期的な発展に貢献する。', '连接青训与一线队。俱乐部各部门共同推动竞技表现与长期发展。', '유소년팀과 1군을 연결하고, 구단의 모든 부서가 경기력과 장기적인 성장에 기여합니다.'],
    'MISSION': ['MISSÃO', 'الرسالة', 'MISIÓN', 'ΑΠΟΣΤΟΛΗ', '使命', '使命', '미션'],
    'VISION': ['VISÃO', 'الرؤية', 'VISIÓN', 'ΟΡΑΜΑ', 'ビジョン', '愿景', '비전'],
    'Prepare players for professional football through tactical intelligence, technical growth and personal discipline.': ['Preparar jogadores para o futebol profissional por meio da inteligência tática, da evolução técnica e da disciplina pessoal.', 'إعداد اللاعبين لكرة القدم الاحترافية عبر الذكاء التكتيكي والتطور الفني والانضباط الشخصي.', 'Preparar a los jugadores para el fútbol profesional mediante inteligencia táctica, crecimiento técnico y disciplina personal.', 'Προετοιμάστε παίκτες για το επαγγελματικό ποδόσφαιρο με τακτική ευφυΐα, τεχνική εξέλιξη και προσωπική πειθαρχία.', '戦術理解、技術向上、自律心を通じて、選手をプロサッカーへ導く。', '通过战术理解、技术成长与个人自律，帮助球员迈向职业足球。', '전술적 지능, 기술 성장, 자기 규율을 통해 선수들이 프로 축구에 대비하도록 합니다.'],
    'Contribute to a club recognized worldwide for innovation and a modern approach to football.': ['Contribuir para que o clube seja reconhecido mundialmente pela inovação e por uma abordagem moderna do futebol.', 'الإسهام في بناء نادٍ يحظى بتقدير عالمي لابتكاره ونهجه الحديث في كرة القدم.', 'Contribuir a que el club sea reconocido mundialmente por su innovación y su enfoque moderno del fútbol.', 'Συμβάλετε σε έναν σύλλογο που αναγνωρίζεται παγκοσμίως για την καινοτομία και τη σύγχρονη προσέγγισή του στο ποδόσφαιρο.', '革新的で現代的なサッカーを実践するクラブとして、世界的に認められることに貢献する。', '助力俱乐部凭借创新与现代足球理念获得全球认可。', '혁신적이고 현대적인 축구 접근으로 세계적으로 인정받는 구단에 기여합니다.'],
    '03 / Training methodology': ['03 / Metodologia de treinamento', '03 / منهجية التدريب', '03 / Metodología de entrenamiento', '03 / Προπονητική μεθοδολογία', '03 / トレーニングメソッド', '03 / 训练方法论', '03 / 훈련 방법론'],
    'Plan the season.': ['Planejar a temporada.', 'خطط للموسم.', 'Planificar la temporada.', 'Σχεδιάστε τη σεζόν.', 'シーズンを計画する。', '规划赛季。', '시즌을 계획합니다.'],
    'Coach the week.': ['Treinar a semana.', 'درّب أسبوعاً بأسبوع.', 'Entrenar semana a semana.', 'Προπονήστε κάθε εβδομάδα.', '一週間を指導する。', '执教每一周。', '매주를 지도합니다.'],
    'Season framework': ['Estrutura da temporada', 'إطار الموسم', 'Estructura de la temporada', 'Πλαίσιο σεζόν', 'シーズン設計', '赛季框架', '시즌 구성'],
    'Preseason': ['Pré-temporada', 'ما قبل الموسم', 'Pretemporada', 'Προετοιμασία', 'プレシーズン', '季前赛', '프리시즌'],
    'Competitive phase': ['Fase competitiva', 'المرحلة التنافسية', 'Fase competitiva', 'Αγωνιστική περίοδος', '公式戦期間', '竞赛阶段', '경쟁 단계'],
    'Final phase': ['Fase final', 'المرحلة الختامية', 'Fase final', 'Τελική περίοδος', '最終期間', '收官阶段', '마지막 단계'],
    'A four-week macrocycle guides the team from introduction and creation through finishing, review and tactical adjustment.': ['Um macrociclo de quatro semanas conduz a equipe da introdução e criação à finalização, revisão e ajustes táticos.', 'تقود دورة تدريبية كبرى مدتها أربعة أسابيع الفريق من التمهيد وبناء الهجمات إلى الإنهاء والمراجعة والتعديلات التكتيكية.', 'Un macrociclo de cuatro semanas guía al equipo desde la introducción y la creación hasta la finalización, la revisión y los ajustes tácticos.', 'Ένας τετραεβδομαδιαίος μακρόκυκλος καθοδηγεί την ομάδα από την εισαγωγή και τη δημιουργία έως την ολοκλήρωση, την αξιολόγηση και τις τακτικές προσαρμογές.', '4週間のマクロサイクルで、導入・チャンスメイクからフィニッシュ、振り返り、戦術調整まで段階的に進める。', '四周宏周期引导球队从基础导入、进攻创造，逐步进入终结、复盘与战术调整。', '4주 매크로사이클로 도입과 창출부터 마무리, 리뷰, 전술 조정까지 팀을 이끕니다.'],
    'WEEK 1': ['SEMANA 1', 'الأسبوع 1', 'SEMANA 1', 'ΕΒΔΟΜΑΔΑ 1', '第1週', '第1周', '1주 차'],
    'WEEK 2': ['SEMANA 2', 'الأسبوع 2', 'SEMANA 2', 'ΕΒΔΟΜΑΔΑ 2', '第2週', '第2周', '2주 차'],
    'WEEK 3': ['SEMANA 3', 'الأسبوع 3', 'SEMANA 3', 'ΕΒΔΟΜΑΔΑ 3', '第3週', '第3周', '3주 차'],
    'WEEK 4': ['SEMANA 4', 'الأسبوع 4', 'SEMANA 4', 'ΕΒΔΟΜΑΔΑ 4', '第4週', '第4周', '4주 차'],
    'Introduction': ['Introdução', 'التمهيد', 'Introducción', 'Εισαγωγή', '導入', '导入', '도입'],
    'Creation': ['Criação', 'صناعة الفرص', 'Creación', 'Δημιουργία', 'チャンスメイク', '创造机会', '창출'],
    'Finishing': ['Finalização', 'الإنهاء', 'Finalización', 'Τελείωμα', 'フィニッシュ', '终结', '마무리'],
    'Review & adjust': ['Revisão e ajustes', 'المراجعة والتعديل', 'Revisión y ajuste', 'Αξιολόγηση και προσαρμογή', '振り返りと調整', '复盘与调整', '리뷰 및 조정'],
    'Individual and collective build-up, structured play and ball-playing centre-backs.': ['Construção individual e coletiva, jogo estruturado e zagueiros que sabem sair jogando.', 'بناء اللعب الفردي والجماعي، واللعب المنظم، ومدافعون يجيدون إخراج الكرة.', 'Salida individual y colectiva, juego estructurado y centrales con buen manejo del balón.', 'Ατομική και ομαδική ανάπτυξη, οργανωμένο παιχνίδι και στόπερ με καλή κυκλοφορία της μπάλας.', '個人・チームでのビルドアップ、組織的なプレー、ボールを扱えるセンターバック。', '个人与整体的后场组织、有序进攻，以及具备出球能力的中后卫。', '개인 및 팀 빌드업, 구조적인 플레이, 빌드업 능력을 갖춘 센터백.'],
    'Overloads, switches of play, one-touch combinations and work in the half-spaces.': ['Superioridade numérica, inversões de jogo, combinações de primeira e ocupação dos meio-espaços.', 'زيادة عددية، وتغيير جهة اللعب، وتبادلات من لمسة واحدة، واستغلال أنصاف المساحات.', 'Superioridades, cambios de orientación, combinaciones a un toque y ocupación de los medioespacios.', 'Υπεραριθμίες, αλλαγές παιχνιδιού, συνδυασμοί με μία επαφή και αξιοποίηση των ημιχώρων.', '数的優位、サイドチェンジ、ワンタッチ連係、ハーフスペースの活用。', '制造人数优势、转移进攻方向、一脚配合，并利用肋部空间。', '수적 우위, 방향 전환, 원터치 연계, 하프스페이스 활용.'],
    'High-intensity final-third actions, runs in behind, crossing and match scenarios.': ['Ações intensas no terço final, infiltrações, cruzamentos e situações de jogo.', 'تحركات عالية الكثافة في الثلث الأخير، وانطلاقات خلف الدفاع، وعرضيات وسيناريوهات المباريات.', 'Acciones de alta intensidad en el último tercio, desmarques a la espalda, centros y situaciones de partido.', 'Ενέργειες υψηλής έντασης στο τελευταίο τρίτο, κινήσεις στην πλάτη της άμυνας, σέντρες και σενάρια αγώνα.', '敵陣での高強度なプレー、裏への抜け出し、クロス、試合状況の再現。', '在进攻三区进行高强度训练，包括反越位跑动、传中和比赛情境演练。', '공격 지역에서의 고강도 플레이, 뒷공간 침투, 크로스, 경기 상황 훈련.'],
    'Performance analysis, tactical corrections, game-model rehearsal and transitions.': ['Análise de desempenho, correções táticas, ensaio do modelo de jogo e transições.', 'تحليل الأداء، وتصحيح الجوانب التكتيكية، والتدرب على نموذج اللعب والتحولات.', 'Análisis del rendimiento, correcciones tácticas, ensayo del modelo de juego y transiciones.', 'Ανάλυση απόδοσης, τακτικές διορθώσεις, εξάσκηση του μοντέλου παιχνιδιού και μεταβάσεις.', 'パフォーマンス分析、戦術修正、ゲームモデルの確認、攻守の切り替え。', '进行表现分析、战术修正、比赛模式演练与攻防转换训练。', '경기력 분석, 전술 수정, 게임 모델 리허설, 전환 훈련.'],
    'MICROCYCLE / 1 WEEK': ['MICROCICLO / 1 SEMANA', 'دورة تدريبية قصيرة / أسبوع واحد', 'MICROCICLO / 1 SEMANA', 'ΜΙΚΡΟΚΥΚΛΟΣ / 1 ΕΒΔΟΜΑΔΑ', 'マイクロサイクル / 1週間', '微周期 / 1周', '마이크로사이클 / 1주'],
    'MON': ['SEG', 'الإثنين', 'LUN', 'ΔΕΥ', '月', '周一', '월'],
    'TUE': ['TER', 'الثلاثاء', 'MAR', 'ΤΡΙ', '火', '周二', '화'],
    'WED': ['QUA', 'الأربعاء', 'MIÉ', 'ΤΕΤ', '水', '周三', '수'],
    'THU': ['QUI', 'الخميس', 'JUE', 'ΠΕΜ', '木', '周四', '목'],
    'FRI': ['SEX', 'الجمعة', 'VIE', 'ΠΑΡ', '金', '周五', '금'],
    'SAT': ['SÁB', 'السبت', 'SÁB', 'ΣΑΒ', '土', '周六', '토'],
    'SUN': ['DOM', 'الأحد', 'DOM', 'ΚΥΡ', '日', '周日', '일'],
    'Recovery · video analysis': ['Recuperação · análise de vídeo', 'استشفاء · تحليل الفيديو', 'Recuperación · análisis de vídeo', 'Αποκατάσταση · ανάλυση βίντεο', 'リカバリー · 映像分析', '恢复 · 视频分析', '회복 · 비디오 분석'],
    'Build-up · positional training': ['Construção · treino posicional', 'بناء اللعب · تدريب تمركزي', 'Salida de balón · entrenamiento posicional', 'Ανάπτυξη · προπόνηση θέσεων', 'ビルドアップ · ポジショントレーニング', '后场组织 · 位置训练', '빌드업 · 포지션 훈련'],
    'Creation · central overloads': ['Criação · superioridade pelo centro', 'صناعة الفرص · زيادة عددية في العمق', 'Creación · superioridades por dentro', 'Δημιουργία · υπεραριθμίες στον άξονα', 'チャンスメイク · 中央での数的優位', '创造机会 · 中路人数优势', '창출 · 중앙 수적 우위'],
    'Final third · finishing actions': ['Terço final · ações de finalização', 'الثلث الأخير · تدريبات الإنهاء', 'Último tercio · acciones de finalización', 'Τελευταίο τρίτο · ενέργειες τελειώματος', '敵陣 · フィニッシュ練習', '进攻三区 · 终结训练', '공격 지역 · 마무리 동작'],
    'Tactical review · match simulation': ['Revisão tática · simulação de jogo', 'مراجعة تكتيكية · محاكاة مباراة', 'Revisión táctica · simulación de partido', 'Τακτική ανασκόπηση · προσομοίωση αγώνα', '戦術確認 · 試合シミュレーション', '战术复盘 · 比赛模拟', '전술 리뷰 · 경기 시뮬레이션'],
    'Set pieces · final adjustments': ['Bolas paradas · ajustes finais', 'الكرات الثابتة · اللمسات الأخيرة', 'Balón parado · ajustes finales', 'Στατικές φάσεις · τελικές προσαρμογές', 'セットプレー · 最終調整', '定位球 · 最后调整', '세트피스 · 최종 조정'],
    'Official match': ['Jogo oficial', 'مباراة رسمية', 'Partido oficial', 'Επίσημος αγώνας', '公式戦', '正式比赛', '공식 경기'],
    '04 / Preferred tactical systems': ['04 / Sistemas táticos preferidos', '04 / الأنظمة التكتيكية المفضلة', '04 / Sistemas tácticos preferidos', '04 / Προτιμώμενα τακτικά συστήματα', '04 / 得意とする戦術システム', '04 / 常用战术阵型', '04 / 선호 전술 시스템'],
    'Structure creates': ['A estrutura cria', 'الهيكل يصنع', 'La estructura crea', 'Η δομή δημιουργεί', '構造が生み出す', '结构创造', '구조가 만듭니다'],
    'solutions.': ['soluções.', 'الحلول.', 'soluciones.', 'λύσεις.', '解決策を。', '解决方案。', '해결책을.'],
    'Select a tactical formation': ['Selecione um esquema tático', 'اختر تشكيلاً تكتيكياً', 'Selecciona un sistema táctico', 'Επιλέξτε τακτικό σχηματισμό', 'フォーメーションを選択', '选择战术阵型', '전술 포메이션 선택'],
    'Hover or tap a formation to preview it on the pitch.': ['Passe o cursor ou toque em uma formação para visualizá-la no campo.', 'مرر المؤشر أو اضغط على التشكيل لمعاينته على أرض الملعب.', 'Pasa el cursor o toca un sistema para verlo en el campo.', 'Περάστε τον δείκτη ή πατήστε έναν σχηματισμό για προεπισκόπηση στο γήπεδο.', 'フォーメーションにカーソルを合わせるかタップすると、ピッチ上で確認できます。', '悬停或点击阵型，即可在球场上预览。', '포메이션에 마우스를 올리거나 탭하면 경기장에서 미리 볼 수 있습니다.'],
    'Build with numerical advantage. Progress with purpose. Keep clear references ahead of the ball.': ['Construir com superioridade numérica. Avançar com propósito. Manter referências claras à frente da bola.', 'ابنِ اللعب بتفوق عددي، وتقدم بهدف، وحافظ على خيارات واضحة أمام الكرة.', 'Construir con superioridad numérica. Progresar con intención. Mantener referencias claras por delante del balón.', 'Χτίστε με αριθμητικό πλεονέκτημα. Προωθηθείτε με σκοπό. Διατηρήστε σαφείς επιλογές μπροστά από την μπάλα.', '数的優位をつくり、意図を持って前進し、ボールより前に明確な攻撃の基準点を保つ。', '通过人数优势组织进攻，有目的地推进，并在球前方保持清晰的接应点。', '수적 우위로 빌드업하고, 목적 있게 전진하며, 공 앞쪽에 명확한 기준점을 둡니다.'],
    'In first-phase build-up, Elder uses 3-1 or 3-2 structures. Seven players can support circulation while the team preserves four references: two wide, one in front and one in depth.': ['Na primeira fase, Elder usa estruturas 3-1 ou 3-2. Sete jogadores apoiam a circulação enquanto a equipe mantém quatro referências: duas abertas, uma à frente e uma em profundidade.', 'في المرحلة الأولى من البناء، يستخدم إيلدر هيكلي 3-1 أو 3-2. يدعم سبعة لاعبين تدوير الكرة مع الحفاظ على أربعة خيارات: اثنان على الطرفين، وواحد أمام الكرة وآخر في العمق.', 'En la primera fase, Elder utiliza estructuras 3-1 o 3-2. Siete jugadores apoyan la circulación mientras el equipo mantiene cuatro referencias: dos abiertos, una por delante y otra en profundidad.', 'Στην πρώτη φάση ανάπτυξης, ο Elder χρησιμοποιεί δομές 3-1 ή 3-2. Επτά παίκτες υποστηρίζουν την κυκλοφορία, ενώ η ομάδα διατηρεί τέσσερις επιλογές: δύο πλάτος, μία μπροστά και μία σε βάθος.', '第1局面では3-1または3-2の形を使用。7人でボールを動かしながら、幅を取る2人、前方の1人、裏を狙う1人の計4つの攻撃基準点を保つ。', '在第一阶段组织进攻时，埃尔德采用3-1或3-2结构。七名球员参与传导，同时保留四个进攻点：两侧各一人、前方一人、纵深一人。', '1차 빌드업에서 엘데르는 3-1 또는 3-2 구조를 사용합니다. 7명이 볼 순환을 돕고, 양쪽 폭을 맡는 두 명과 전방 및 뒷공간의 기준점까지 네 명의 공격 옵션을 유지합니다.'],
    '05 / Key principles · attacking phase': ['05 / Princípios-chave · fase ofensiva', '05 / المبادئ الأساسية · مرحلة الهجوم', '05 / Principios clave · fase ofensiva', '05 / Βασικές αρχές · επιθετική φάση', '05 / 攻撃の基本原則', '05 / 进攻阶段关键原则', '05 / 공격 단계 핵심 원칙'],
    'Progress. Create.': ['Progredir. Criar.', 'تقدم. اصنع الفرص.', 'Progresar. Crear.', 'Προώθηση. Δημιουργία.', '前進する。創造する。', '推进。创造。', '전진합니다. 창출합니다.'],
    'Finish.': ['Finalizar.', 'أنه الهجمة.', 'Finalizar.', 'Ολοκλήρωση.', '決める。', '完成终结。', '마무리합니다.'],
    'PHASE 01': ['FASE 01', 'المرحلة 01', 'FASE 01', 'ΦΑΣΗ 01', 'フェーズ 01', '阶段 01', '1단계'],
    'PHASE 02': ['FASE 02', 'المرحلة 02', 'FASE 02', 'ΦΑΣΗ 02', 'フェーズ 02', '阶段 02', '2단계'],
    'PHASE 03': ['FASE 03', 'المرحلة 03', 'FASE 03', 'ΦΑΣΗ 03', 'フェーズ 03', '阶段 03', '3단계'],
    'Build-up': ['Construção', 'بناء اللعب', 'Salida de balón', 'Ανάπτυξη', 'ビルドアップ', '后场组织', '빌드업'],
    'Ball-playing centre-backs, progressive passing and switches of play.': ['Zagueiros com boa saída, passes verticais e inversões de jogo.', 'مدافعون يجيدون بناء اللعب، وتمريرات تقدمية وتغيير جهة اللعب.', 'Centrales con buen manejo, pases progresivos y cambios de orientación.', 'Στόπερ με καλή κυκλοφορία, κάθετες πάσες και αλλαγές παιχνιδιού.', '出球型センターバック、前進するパス、サイドチェンジ。', '中后卫参与出球、向前传球与转移进攻方向。', '빌드업에 능한 센터백, 전진 패스, 방향 전환.'],
    'Use width to control possession and stretch opponents.': ['Usar a amplitude para controlar a posse e abrir a defesa adversária.', 'استخدم العرض للسيطرة على الكرة وتوسيع دفاع المنافس.', 'Usar la amplitud para controlar la posesión y estirar al rival.', 'Χρησιμοποιήστε το πλάτος για έλεγχο της κατοχής και άνοιγμα της άμυνας.', '幅を使ってボールを保持し、相手守備を広げる。', '利用宽度控制球权并拉开对手防线。', '폭을 활용해 점유를 통제하고 상대 수비를 벌립니다.'],
    'Prioritize quality passing, movement and receiving; avoid low-percentage contested balls.': ['Priorizar passes de qualidade, movimentação e recepção; evitar bolas divididas de baixa probabilidade.', 'إعطاء الأولوية للتمرير والحركة والاستلام بجودة، وتجنب الكرات المشتركة قليلة الجدوى.', 'Priorizar el pase, el movimiento y la recepción de calidad; evitar balones disputados de baja probabilidad.', 'Δώστε προτεραιότητα στην ποιοτική πάσα, κίνηση και υποδοχή· αποφύγετε διεκδικήσεις με μικρές πιθανότητες.', '質の高いパス、動き出し、受け方を重視し、成功率の低い競り合いを避ける。', '重视传球质量、跑动与接球，避免成功率低的争抢球。', '패스, 움직임, 볼 받기의 질을 우선하고 성공 확률이 낮은 경합 볼은 피합니다.'],
    'First-phase structures in 3-1 or 3-2 to secure possession and create numerical advantage.': ['Estruturas 3-1 ou 3-2 na primeira fase para manter a posse e criar superioridade numérica.', 'هياكل 3-1 أو 3-2 في المرحلة الأولى لضمان الاستحواذ وخلق تفوق عددي.', 'Estructuras 3-1 o 3-2 en la primera fase para asegurar la posesión y crear superioridad numérica.', 'Δομές 3-1 ή 3-2 στην πρώτη φάση για διατήρηση της κατοχής και αριθμητικό πλεονέκτημα.', '第1局面で3-1または3-2の形を使い、ボールを保持して数的優位をつくる。', '在第一阶段采用3-1或3-2结构，确保控球并形成人数优势。', '1차 빌드업에서 3-1 또는 3-2 구조로 점유를 확보하고 수적 우위를 만듭니다.'],
    'Creation': ['Criação', 'صناعة الفرص', 'Creación', 'Δημιουργία', 'チャンスメイク', '创造机会', '창출'],
    'Movement among wingers, midfielders and fullbacks to overload central areas.': ['Movimentação entre pontas, meio-campistas e laterais para criar superioridade pelo centro.', 'تحرك الأجنحة ولاعبي الوسط والظهيرين لخلق زيادة عددية في العمق.', 'Movimientos entre extremos, centrocampistas y laterales para crear superioridad en zonas centrales.', 'Κίνηση μεταξύ εξτρέμ, μέσων και μπακ για υπεραριθμία στο κέντρο.', 'ウイング、MF、SBが連動して中央エリアで数的優位をつくる。', '边锋、中场与边后卫通过联动，在中路形成人数优势。', '윙어, 미드필더, 풀백의 움직임으로 중앙 지역에서 수적 우위를 만듭니다.'],
    'Use the holding midfielder as a pivot when needed.': ['Usar o volante como pivô quando necessário.', 'استخدم لاعب الارتكاز كمحور عند الحاجة.', 'Usar al mediocentro como pivote cuando sea necesario.', 'Χρησιμοποιήστε τον αμυντικό μέσο ως άξονα όταν χρειάζεται.', '必要に応じて守備的MFを軸にする。', '必要时让后腰作为进攻枢纽。', '필요할 때 수비형 미드필더를 축으로 활용합니다.'],
    'Prioritize diagonals, switches and between-the-lines play.': ['Priorizar diagonais, inversões e jogo entrelinhas.', 'إعطاء الأولوية للتمريرات القطرية وتغيير جهة اللعب واللعب بين الخطوط.', 'Priorizar diagonales, cambios de orientación y juego entre líneas.', 'Δώστε προτεραιότητα στις διαγώνιες πάσες, στις αλλαγές παιχνιδιού και στο παιχνίδι ανάμεσα στις γραμμές.', '斜めのパス、サイドチェンジ、ライン間でのプレーを重視する。', '重视斜传、转移球以及在防线之间组织进攻。', '대각선 패스, 방향 전환, 라인 사이 플레이를 우선합니다.'],
    'Combine quickly with short, one-touch and wall passes.': ['Combinar rapidamente com passes curtos, de primeira e tabelas.', 'التعاون بسرعة بالتمريرات القصيرة ومن لمسة واحدة والتمريرات الثنائية.', 'Combinar rápido con pases cortos, de primera y paredes.', 'Συνδυαστείτε γρήγορα με κοντινές πάσες, μία επαφή και τοίχους.', '短いパス、ワンタッチ、ワンツーで素早く連係する。', '通过短传、一脚出球和撞墙配合快速串联。', '짧은 패스, 원터치, 원투 패스로 빠르게 연계합니다.'],
    'High-intensity actions in the final third.': ['Ações de alta intensidade no terço final.', 'تحركات عالية الكثافة في الثلث الأخير.', 'Acciones de alta intensidad en el último tercio.', 'Ενέργειες υψηλής έντασης στο τελευταίο τρίτο.', '敵陣での高強度なプレー。', '在进攻三区进行高强度进攻。', '공격 지역에서 고강도 플레이를 펼칩니다.'],
    'Runs in behind, overlaps and targeted crossing.': ['Infiltrações, ultrapassagens e cruzamentos direcionados.', 'انطلاقات خلف الدفاع وتداخلات وعرضيات دقيقة.', 'Desmarques a la espalda, solapamientos y centros dirigidos.', 'Κινήσεις στην πλάτη, επικαλύψεις και στοχευμένες σέντρες.', '裏への抜け出し、オーバーラップ、狙いを定めたクロス。', '反越位跑动、套边与有针对性的传中。', '뒷공간 침투, 오버랩, 목적성 있는 크로스.'],
    'Mid-range finishing and coordinated arrivals.': ['Finalizações de média distância e chegadas coordenadas.', 'التسديد من مسافات متوسطة والوصول بتنسيق.', 'Finalización desde media distancia y llegadas coordinadas.', 'Τελειώματα από μέση απόσταση και συντονισμένες αφίξεις.', 'ミドルシュートと連動したゴール前への進入。', '中距离射门与协调一致的前插。', '중거리 슈팅과 조화로운 침투.'],
    'Minimum four players attacking the box.': ['Pelo menos quatro jogadores atacando a área.', 'مشاركة أربعة لاعبين على الأقل في الهجوم على منطقة الجزاء.', 'Al menos cuatro jugadores atacando el área.', 'Τουλάχιστον τέσσερις παίκτες επιτίθενται στην περιοχή.', '最低4人がペナルティエリアに進入する。', '至少四名球员进入禁区参与进攻。', '최소 네 명이 페널티 박스로 침투합니다.'],
    '06 / Key principles · defensive phase': ['06 / Princípios-chave · fase defensiva', '06 / المبادئ الأساسية · مرحلة الدفاع', '06 / Principios clave · fase defensiva', '06 / Βασικές αρχές · αμυντική φάση', '06 / 守備の基本原則', '06 / 防守阶段关键原则', '06 / 수비 단계 핵심 원칙'],
    'Recover together.': ['Recuperar juntos.', 'استعدوا معاً.', 'Recuperar juntos.', 'Ανακτήστε μαζί.', '全員でボールを奪い返す。', '协同夺回球权。', '함께 회복합니다.'],
    'Defend with intent.': ['Defender com propósito.', 'دافعوا بتركيز.', 'Defender con intención.', 'Αμυνθείτε με σκοπό.', '意図を持って守る。', '有目的地防守。', '의도를 가지고 수비합니다.'],
    'Immediate recovery': ['Reação imediata', 'استعادة فورية', 'Recuperación inmediata', 'Άμεση ανάκτηση', '即時の守備復帰', '立即回防', '즉각적인 회복'],
    'Protect the box, recover into a compact stance and compete aggressively in close duels. Block passing lanes and wide service.': ['Proteger a área, recompor em bloco compacto e competir com intensidade nos duelos. Fechar linhas de passe e cruzamentos.', 'احمِ منطقة الجزاء، واستعد بتنظيم متماسك، ونافس بقوة في المواجهات القريبة. أغلق مسارات التمرير والعرضيات.', 'Proteger el área, replegarse de forma compacta y competir con intensidad en los duelos. Bloquear líneas de pase y centros.', 'Προστατέψτε την περιοχή, οργανωθείτε συμπαγώς και διεκδικήστε δυναμικά τις μονομαχίες. Κλείστε γραμμές πάσας και σέντρες.', 'ゴール前を守り、コンパクトな陣形に戻り、球際で激しく競う。パスコースとクロスを遮断する。', '保护禁区，迅速回到紧凑阵型并积极拼抢。封堵传球线路与边路传中。', '박스를 보호하고 간격을 좁힌 대형으로 복귀해 경합에 적극적으로 임합니다. 패스 길과 크로스를 차단합니다.'],
    'Compactness & pressure': ['Compactação e pressão', 'التماسك والضغط', 'Compactación y presión', 'Συνοχή και πίεση', 'コンパクトさとプレッシャー', '紧凑阵型与压迫', '컴팩트함과 압박'],
    'Use mid-blocks in 4-4-2, 4-3-3 or 4-2-3-1 with horizontal and vertical compactness. Cover efficiently and recover quickly behind the ball.': ['Usar bloco médio em 4-4-2, 4-3-3 ou 4-2-3-1, com compactação horizontal e vertical. Cobrir espaços com eficiência e recompor rapidamente atrás da bola.', 'استخدم كتلاً متوسطة بتشكيلات 4-4-2 أو 4-3-3 أو 4-2-3-1 مع تماسك أفقي وعمودي. غطِّ المساحات بكفاءة واستعد خلف الكرة بسرعة.', 'Utilizar bloques medios en 4-4-2, 4-3-3 o 4-2-3-1, con compactación horizontal y vertical. Cubrir con eficacia y replegar detrás del balón.', 'Χρησιμοποιήστε μεσαία μπλοκ σε 4-4-2, 4-3-3 ή 4-2-3-1 με οριζόντια και κάθετη συνοχή. Καλύψτε αποτελεσματικά και επιστρέψτε γρήγορα πίσω από την μπάλα.', '4-4-2、4-3-3、4-2-3-1のミドルブロックで縦横の距離を保つ。効率よくカバーし、ボールの後方へ素早く戻る。', '采用4-4-2、4-3-3或4-2-3-1中位防守，保持横向与纵向紧凑。高效协防，并迅速回到球后方。', '4-4-2, 4-3-3, 4-2-3-1 미드블록에서 가로·세로 간격을 좁힙니다. 효율적으로 커버하고 공 뒤로 빠르게 복귀합니다.'],
    'Defensive definition': ['Organização defensiva', 'التنظيم الدفاعي', 'Organización defensiva', 'Αμυντική οργάνωση', '守備の整理', '防守组织', '수비 조직'],
    'Contain play on the ball-side. Use defensive triangles and aggressive marking. Pressure the ball carrier and guide play toward wide or less dangerous areas.': ['Conter o jogo pelo lado da bola. Usar triângulos defensivos e marcação agressiva. Pressionar quem conduz e direcionar o jogo para as laterais ou zonas menos perigosas.', 'احتوِ اللعب في جهة الكرة. استخدم مثلثات دفاعية ورقابة قوية. اضغط على حامل الكرة ووجّه اللعب إلى الأطراف أو المناطق الأقل خطورة.', 'Contener el juego en el lado del balón. Usar triángulos defensivos y marcaje agresivo. Presionar al poseedor y orientar el juego hacia zonas laterales o menos peligrosas.', 'Περιορίστε το παιχνίδι στην πλευρά της μπάλας. Χρησιμοποιήστε αμυντικά τρίγωνα και δυναμικό μαρκάρισμα. Πιέστε τον κάτοχο και κατευθύνετε το παιχνίδι προς λιγότερο επικίνδυνες ζώνες.', 'ボールサイドに相手を閉じ込める。守備の三角形と積極的なマークを使い、ボール保持者に圧力をかけて危険の少ない外側へ誘導する。', '将对手限制在球侧，利用防守三角与积极盯防压迫持球者，引导进攻转向边路或威胁较小的区域。', '공이 있는 쪽으로 상대를 몰고 수비 삼각형과 적극적인 마킹을 활용합니다. 볼 소유자를 압박해 위험이 적은 측면으로 유도합니다.'],
    '07 / Player development record': ['07 / Histórico de desenvolvimento de jogadores', '07 / سجل تطوير اللاعبين', '07 / Trayectoria de desarrollo de jugadores', '07 / Πορεία ανάπτυξης παικτών', '07 / 選手育成実績', '07 / 球员培养记录', '07 / 선수 육성 기록'],
    'From youth football to the professional game': ['Da base ao futebol profissional', 'من كرة القدم للناشئين إلى الاحتراف', 'De la cantera al fútbol profesional', 'Από τις ακαδημίες στο επαγγελματικό ποδόσφαιρο', '育成年代からプロの舞台へ', '从青训走向职业赛场', '유소년 축구에서 프로 무대로'],
    'Players who have': ['Jogadores que', 'لاعبون مروا', 'Jugadores que', 'Παίκτες που', '指導を受けた', '在他的指导下', '함께 성장한'],
    'come through his work.': ['se desenvolveram com seu trabalho.', 'بتجربته التدريبية.', 'se han formado con su trabajo.', 'αναπτύχθηκαν μέσα από τη δουλειά του.', '選手たち。', '成长的球员。', '선수들입니다.'],
    'Combined value of listed player estimates': ['Valor combinado das estimativas dos jogadores listados', 'إجمالي القيمة التقديرية للاعبين المدرجين', 'Valor combinado de las estimaciones de los jugadores listados', 'Συνολική εκτιμώμενη αξία των παικτών', '掲載選手の推定市場価値合計', '所列球员估值总和', '기재된 선수 추정 가치 합계'],
    'INTERNATIONAL': ['INTERNACIONAL', 'دولي', 'INTERNACIONAL', 'ΔΙΕΘΝΗΣ', '代表選手', '国家队球员', '국가대표'],
    'FORWARD': ['ATACANTE', 'مهاجم', 'DELANTERO', 'ΕΠΙΘΕΤΙΚΟΣ', 'フォワード', '前锋', '공격수'],
    'Brazil international · Nottingham Forest': ['Seleção brasileira · Nottingham Forest', 'منتخب البرازيل · نوتنغهام فورست', 'Selección brasileña · Nottingham Forest', 'Εθνική Βραζιλίας · Nottingham Forest', 'ブラジル代表 · ノッティンガム・フォレスト', '巴西国家队 · 诺丁汉森林', '브라질 국가대표 · 노팅엄 포리스트'],
    'Brazil international · Santos FC': ['Seleção brasileira · Santos FC', 'منتخب البرازيل · سانتوس', 'Selección brasileña · Santos FC', 'Εθνική Βραζιλίας · Santos FC', 'ブラジル代表 · サントスFC', '巴西国家队 · 桑托斯', '브라질 국가대표 · 산투스 FC'],
    'Brazil U17': ['Brasil sub-17', 'البرازيل تحت 17', 'Brasil sub-17', 'Βραζιλία Κ17', 'ブラジルU-17', '巴西U17', '브라질 U17'],
    'Porto · Brazil U17': ['Porto · Brasil sub-17', 'بورتو · البرازيل تحت 17', 'Porto · Brasil sub-17', 'Porto · Βραζιλία Κ17', 'ポルト · ブラジルU-17', '波尔图 · 巴西U17', '포르투 · 브라질 U17'],
    'Shakhtar Donetsk · Brazil U17/U20': ['Shakhtar Donetsk · Brasil sub-17/sub-20', 'شاختار دونيتسك · البرازيل تحت 17/20', 'Shakhtar Donetsk · Brasil sub-17/sub-20', 'Shakhtar Donetsk · Βραζιλία Κ17/Κ20', 'シャフタール・ドネツク · ブラジルU-17/U-20', '顿涅茨克矿工 · 巴西U17/U20', '샤흐타르 도네츠크 · 브라질 U17/U20'],
    'Brazil international': ['Seleção brasileira', 'منتخب البرازيل', 'Selección brasileña', 'Εθνική Βραζιλίας', 'ブラジル代表', '巴西国家队', '브라질 국가대표'],
    'Brazil U20': ['Brasil sub-20', 'البرازيل تحت 20', 'Brasil sub-20', 'Βραζιλία Κ20', 'ブラジルU-20', '巴西U20', '브라질 U20'],
    'Brazil U17 / U20': ['Brasil sub-17/sub-20', 'البرازيل تحت 17/20', 'Brasil sub-17/sub-20', 'Βραζιλία Κ17/Κ20', 'ブラジルU-17/U-20', '巴西U17/U20', '브라질 U17/U20'],
    'Brazil U17/U20': ['Brasil sub-17/sub-20', 'البرازيل تحت 17/20', 'Brasil sub-17/sub-20', 'Βραζιλία Κ17/Κ20', 'ブラジルU-17/U-20', '巴西U17/U20', '브라질 U17/U20'],
    'Brazil U18': ['Brasil sub-18', 'البرازيل تحت 18', 'Brasil sub-18', 'Βραζιλία Κ18', 'ブラジルU-18', '巴西U18', '브라질 U18'],
    'Bolivia senior / U20': ['Bolívia principal/sub-20', 'بوليفيا الأول/تحت 20', 'Bolivia absoluta/sub-20', 'Βολιβία ανδρών/Κ20', 'ボリビア代表/U-20', '玻利维亚成年队/U20', '볼리비아 성인/U20'],
    'View player stats': ['Ver estatísticas dos jogadores', 'عرض إحصائيات اللاعبين', 'Ver estadísticas de jugadores', 'Προβολή στατιστικών παικτών', '選手データを見る', '查看球员数据', '선수 기록 보기'],
    'Player': ['Jogador', 'اللاعب', 'Jugador', 'Παίκτης', '選手', '球员', '선수'],
    'Club': ['Clube', 'النادي', 'Club', 'Σύλλογος', 'クラブ', '俱乐部', '구단'],
    'National team': ['Seleção', 'المنتخب الوطني', 'Selección nacional', 'Εθνική ομάδα', '代表チーム', '国家队', '국가대표팀'],
    'Value': ['Valor', 'القيمة', 'Valor', 'Αξία', '価値', '估值', '가치'],
    '08 / Honors': ['08 / Conquistas', '08 / الألقاب', '08 / Palmarés', '08 / Διακρίσεις', '08 / 実績', '08 / 荣誉', '08 / 수상 경력'],
    'Team success.': ['Sucesso coletivo.', 'نجاح الفريق.', 'Éxito colectivo.', 'Ομαδική επιτυχία.', 'チームの成功。', '团队的成功。', '팀의 성공.'],
    'Player development.': ['Desenvolvimento de jogadores.', 'تطوير اللاعبين.', 'Desarrollo de jugadores.', 'Ανάπτυξη παικτών.', '選手の成長。', '球员的成长。', '선수 육성.'],
    'Season-by-season record': ['Resultados por temporada', 'السجل حسب الموسم', 'Resultados por temporada', 'Αποτελέσματα ανά σεζόν', 'シーズン別成績', '逐赛季战绩', '시즌별 기록'],
    'Season': ['Temporada', 'الموسم', 'Temporada', 'Σεζόν', 'シーズン', '赛季', '시즌'],
    'Santos youth record': ['Resultados das categorias de base do Santos', 'سجل فرق سانتوس للناشئين', 'Resultados de la cantera del Santos', 'Αποτελέσματα ακαδημιών Santos', 'サントス育成年代の成績', '桑托斯青训战绩', '산투스 유소년 기록'],
    'matches': ['jogos', 'مباراة', 'partidos', 'αγώνες', '試合', '场比赛', '경기'],
    'wins': ['vitórias', 'فوز', 'victorias', 'νίκες', '勝', '胜', '승'],
    'Accolades': ['Títulos e conquistas', 'الإنجازات', 'Títulos y reconocimientos', 'Διακρίσεις', 'タイトル・受賞歴', '荣誉成绩', '수상 및 업적'],
    'Champion · Campeonato Paulista U17': ['Campeão · Campeonato Paulista sub-17', 'بطل · بطولة باوليستا تحت 17', 'Campeón · Campeonato Paulista sub-17', 'Πρωταθλητής · Campeonato Paulista Κ17', '優勝 · カンピオナート・パウリスタU-17', '冠军 · 圣保罗州U17锦标赛', '우승 · 캄페오나투 파울리스타 U17'],
    'Champion · Copa Buh Sub-16': ['Campeão · Copa Buh sub-16', 'بطل · كأس بوه تحت 16', 'Campeón · Copa Buh sub-16', 'Πρωταθλητής · Copa Buh Κ16', '優勝 · コパ・ブーU-16', '冠军 · Buh杯U16', '우승 · 코파 부 U16'],
    'Champion · Copa Brasileirinho U17': ['Campeão · Copa Brasileirinho sub-17', 'بطل · كأس برازيلييرينيو تحت 17', 'Campeón · Copa Brasileirinho sub-17', 'Πρωταθλητής · Copa Brasileirinho Κ17', '優勝 · コパ・ブラジレイリーニョU-17', '冠军 · Brasileirinho杯U17', '우승 · 코파 브라질레이리뉴 U17'],
    'Vice-champion · Paulista Cup Sub-16': ['Vice-campeão · Paulista Cup sub-16', 'وصيف · كأس باوليستا تحت 16', 'Subcampeón · Paulista Cup sub-16', 'Δευτεραθλητής · Paulista Cup Κ16', '準優勝 · パウリスタカップU-16', '亚军 · 圣保罗杯U16', '준우승 · 파울리스타 컵 U16'],
    'Vice-champion · Copa São Paulo de Futebol Júnior (Copinha)': ['Vice-campeão · Copa São Paulo de Futebol Júnior (Copinha)', 'وصيف · كأس ساو باولو للشباب (كوبينيا)', 'Subcampeón · Copa São Paulo de Futebol Júnior (Copinha)', 'Δευτεραθλητής · Copa São Paulo de Futebol Júnior (Copinha)', '準優勝 · サンパウロ・ジュニアカップ（コピーニャ）', '亚军 · 圣保罗青年杯（Copinha）', '준우승 · 상파울루 주니어 컵 (코피냐)'],
    '09 / AuraSport': ['09 / AuraSport', '09 / AuraSport', '09 / AuraSport', '09 / AuraSport', '09 / AuraSport', '09 / AuraSport', '09 / AuraSport'],
    'Coaching inquiries': ['Contato profissional', 'استفسارات تدريبية', 'Consultas profesionales', 'Επαγγελματικές συνεργασίες', '指導に関するお問い合わせ', '执教合作咨询', '코칭 문의'],
    'For professional inquiries about Elder Campos, contact AuraSport.': ['Para assuntos profissionais relacionados a Elder Campos, entre em contato com a AuraSport.', 'للاستفسارات المهنية المتعلقة بإيلدر كامبوس، يُرجى التواصل مع AuraSport.', 'Para consultas profesionales sobre Elder Campos, contacta con AuraSport.', 'Για επαγγελματικές συνεργασίες με τον Elder Campos, επικοινωνήστε με την AuraSport.', 'エルデル・カンポスへの業務上のお問い合わせはAuraSportまでご連絡ください。', '如需洽谈埃尔德·坎波斯的职业合作，请联系AuraSport。', '엘데르 캄포스 관련 프로페셔널 문의는 AuraSport로 연락해 주세요.'],
    'FIFA Agent with AuraSport · Boston': ['Agente FIFA da AuraSport · Boston', 'وكيل FIFA لدى AuraSport · بوسطن', 'Agente FIFA de AuraSport · Boston', 'Ατζέντης FIFA στην AuraSport · Βοστώνη', 'AuraSport所属FIFAエージェント · ボストン', 'AuraSport FIFA经纪人 · 波士顿', 'AuraSport 소속 FIFA 에이전트 · 보스턴'],
    'Contact AuraSport': ['Contatar a AuraSport', 'تواصل مع AuraSport', 'Contactar con AuraSport', 'Επικοινωνία με AuraSport', 'AuraSportに問い合わせる', '联系AuraSport', 'AuraSport에 문의'],
    'Previous': ['Anterior', 'السابق', 'Anterior', 'Προηγούμενο', '前へ', '上一页', '이전'],
    'Next': ['Próximo', 'التالي', 'Siguiente', 'Επόμενο', '次へ', '下一页', '다음']
  };

  const sectionNames = {
    en: ['Overview', 'Profile', 'Philosophy', 'Methodology', 'Game model', 'Attacking', 'Defending', 'Players', 'Honors', 'Contact'],
    pt: ['Visão geral', 'Perfil', 'Filosofia', 'Metodologia', 'Modelo de jogo', 'Ataque', 'Defesa', 'Jogadores', 'Conquistas', 'Contato'],
    ar: ['نظرة عامة', 'الملف الشخصي', 'الفلسفة', 'المنهجية', 'نموذج اللعب', 'الهجوم', 'الدفاع', 'اللاعبون', 'الألقاب', 'اتصل بنا'],
    es: ['Resumen', 'Perfil', 'Filosofía', 'Metodología', 'Modelo de juego', 'Ataque', 'Defensa', 'Jugadores', 'Palmarés', 'Contacto'],
    el: ['Επισκόπηση', 'Προφίλ', 'Φιλοσοφία', 'Μεθοδολογία', 'Μοντέλο παιχνιδιού', 'Επίθεση', 'Άμυνα', 'Παίκτες', 'Διακρίσεις', 'Επικοινωνία'],
    ja: ['概要', 'プロフィール', '哲学', 'メソッド', 'ゲームモデル', '攻撃', '守備', '選手', '実績', 'お問い合わせ'],
    zh: ['概览', '个人简介', '理念', '方法论', '比赛模式', '进攻', '防守', '球员', '荣誉', '联系'],
    ko: ['개요', '프로필', '철학', '방법론', '게임 모델', '공격', '수비', '선수', '수상 경력', '문의']
  };

  const sectionTitles = {
    en: ['Overview', 'Profile', 'Philosophy', 'Methodology', 'Game model', 'Attacking', 'Defending', 'Players', 'Honors', 'Contact'],
    pt: sectionNames.pt,
    ar: sectionNames.ar,
    es: sectionNames.es,
    el: sectionNames.el,
    ja: sectionNames.ja,
    zh: sectionNames.zh,
    ko: sectionNames.ko
  };

  const imageDescriptions = {
    'Elder Campos wearing a black Santos polo': ['Elder Campos usando uma camisa polo preta do Santos', 'إيلدر كامبوس يرتدي قميص بولو أسود لنادي سانتوس', 'Elder Campos con un polo negro del Santos', 'Ο Elder Campos με μαύρη μπλούζα πόλο της Santos', '黒のサントスのポロシャツを着たエルデル・カンポス', '身穿桑托斯黑色Polo衫的埃尔德·坎波斯', '산투스 검은색 폴로 셔츠를 입은 엘데르 캄포스'],
    'Elder Campos pointing on the training ground in Santos training kit': ['Elder Campos apontando no campo de treinamento com uniforme do Santos', 'إيلدر كامبوس يشير في ملعب التدريب مرتدياً زي سانتوس', 'Elder Campos señalando en el campo de entrenamiento con ropa del Santos', 'Ο Elder Campos δείχνει κάτι στο γήπεδο προπόνησης με την εμφάνιση της Santos', 'サントスのトレーニングウェアで練習場にて指示を出すエルデル・カンポス', '身穿桑托斯训练服在训练场指挥的埃尔德·坎波斯', '산투스 훈련복을 입고 훈련장에서 지시하는 엘데르 캄포스'],
    "Jair Cunha in Brazil's yellow kit with a crowd in the background": ['Jair Cunha com o uniforme amarelo do Brasil e a torcida ao fundo', 'جاير كونيا بقميص البرازيل الأصفر والجماهير في الخلفية', 'Jair Cunha con la camiseta amarilla de Brasil y la afición al fondo', 'Ο Jair Cunha με την κίτρινη φανέλα της Βραζιλίας και τους φιλάθλους στο φόντο', 'ブラジルの黄色いユニフォームを着たジャイル・クーニャ。背景には観客席', '身穿巴西黄色球衣的雅伊尔·库尼亚，背景为观众席', '브라질 노란색 유니폼을 입고 관중을 배경으로 한 자이르 쿠냐'],
    "Gabriel Bontempo in Brazil's yellow kit against a white background": ['Gabriel Bontempo com o uniforme amarelo do Brasil diante de um fundo branco', 'غابرييل بونتيمبو بقميص البرازيل الأصفر أمام خلفية بيضاء', 'Gabriel Bontempo con la camiseta amarilla de Brasil sobre un fondo blanco', 'Ο Gabriel Bontempo με την κίτρινη φανέλα της Βραζιλίας σε λευκό φόντο', '白い背景を前にブラジルの黄色いユニフォームを着たガブリエル・ボンテンポ', '身穿巴西黄色球衣、白色背景前的加布里埃尔·邦滕波', '흰색 배경 앞에서 브라질 노란색 유니폼을 입은 가브리엘 본템포'],
    'João Vitor Souza wearing an FC Porto shirt': ['João Vitor Souza usando a camisa do FC Porto', 'جواو فيتور سوزا يرتدي قميص نادي بورتو', 'João Vitor Souza con una camiseta del FC Porto', 'Ο João Vitor Souza με φανέλα της FC Porto', 'FCポルトのシャツを着たジョアン・ヴィトル・ソウザ', '身穿波尔图球衣的若昂·维托尔·索萨', 'FC 포르투 유니폼을 입은 주앙 비토르 소우자'],
    'Luca Meirelles wearing Shakhtar Donetsk colors': ['Luca Meirelles usando as cores do Shakhtar Donetsk', 'لوكا ميريليس بألوان شاختار دونيتسك', 'Luca Meirelles con los colores del Shakhtar Donetsk', 'Ο Luca Meirelles με τα χρώματα της Shakhtar Donetsk', 'シャフタール・ドネツクのカラーを身に着けたルカ・メイレレス', '身穿顿涅茨克矿工队服的卢卡·梅雷莱斯', '샤흐타르 도네츠크 유니폼을 입은 루카 메이렐리스'],
    'Elder Campos standing on the training pitch in the Brazil CBF training kit with a ball': ['Elder Campos em pé no campo de treino com o uniforme da CBF e uma bola', 'إيلدر كامبوس واقف في ملعب التدريب بزي الاتحاد البرازيلي وبجواره كرة', 'Elder Campos de pie en el campo de entrenamiento con la equipación de la CBF y un balón', 'Ο Elder Campos στο γήπεδο προπόνησης με την εμφάνιση της CBF και μια μπάλα', 'CBFのトレーニングウェアを着てボールとともに練習場に立つエルデル・カンポス', '身穿巴西足协训练服、站在球场上并配有足球的埃尔德·坎波斯', 'CBF 훈련복을 입고 공과 함께 훈련장에 서 있는 엘데르 캄포스'],
    'Elder Campos with two Santos staff members holding a trophy': ['Elder Campos com dois integrantes da comissão do Santos segurando um troféu', 'إيلدر كامبوس مع عضوين من طاقم سانتوس وهم يحملون كأساً', 'Elder Campos con dos miembros del cuerpo técnico del Santos sosteniendo un trofeo', 'Ο Elder Campos με δύο μέλη του επιτελείου της Santos να κρατούν ένα τρόπαιο', 'トロフィーを持つサントスのスタッフ2人と並ぶエルデル・カンポス', '埃尔德·坎波斯与两名桑托斯工作人员一起举着奖杯', '트로피를 든 산투스 스태프 두 명과 함께한 엘데르 캄포스'],
    'Portuguesa Santista crest': ['Escudo da Portuguesa Santista', 'شعار نادي بورتوغيزا سانتيستا', 'Escudo de Portuguesa Santista', 'Έμβλημα της Portuguesa Santista', 'ポルトゥゲーザ・サンティスタのエンブレム', '葡萄牙桑蒂斯塔队徽', '포르투게사 산티스타 엠블럼'],
    'Santos FC crest': ['Escudo do Santos FC', 'شعار نادي سانتوس', 'Escudo del Santos FC', 'Έμβλημα της Santos FC', 'サントスFCのエンブレム', '桑托斯足球俱乐部队徽', '산투스 FC 엠블럼'],
    'Brazil national football team crest': ['Escudo da Seleção Brasileira', 'شعار منتخب البرازيل لكرة القدم', 'Escudo de la selección brasileña de fútbol', 'Έμβλημα της εθνικής ομάδας ποδοσφαίρου της Βραζιλίας', 'ブラジル代表サッカーチームのエンブレム', '巴西国家足球队队徽', '브라질 축구 국가대표팀 엠블럼']
  };

  const clubLogoGroupLabels = {
    en: 'Club and national team logos',
    pt: 'Escudos dos clubes e da seleção',
    ar: 'شعارات الأندية والمنتخب الوطني',
    es: 'Escudos de clubes y selecciones',
    el: 'Εμβλήματα συλλόγων και εθνικής ομάδας',
    ja: 'クラブと代表チームのエンブレム',
    zh: '俱乐部与国家队队徽',
    ko: '클럽 및 국가대표팀 엠블럼'
  };

  const tacticalDiagramLabels = {
    attacking: {
      en: 'Attacking phases: centre-back passes to the defensive midfielders in build-up; fullbacks, wingers and midfielders combine before the striker finishes',
      pt: 'Fases ofensivas: o zagueiro toca para os volantes na construção; laterais, pontas e meio-campistas combinam antes da finalização do centroavante.',
      ar: 'مراحل الهجوم: يمرر قلب الدفاع إلى لاعبي الارتكاز أثناء البناء؛ ويتعاون الظهيران والجناحان ولاعبو الوسط قبل إنهاء المهاجم للهجمة.',
      es: 'Fases de ataque: el central pasa a los mediocentros defensivos en la salida; laterales, extremos y centrocampistas combinan antes de que el delantero finalice.',
      el: 'Επιθετικές φάσεις: ο στόπερ πασάρει στους αμυντικούς μέσους στην ανάπτυξη· μπακ, εξτρέμ και μέσοι συνδυάζονται πριν τελειώσει τη φάση ο επιθετικός.',
      ja: '攻撃の各局面：ビルドアップでセンターバックが守備的ミッドフィールダーへパス。サイドバック、ウイング、ミッドフィールダーが連係し、最後にフォワードがシュートする。',
      zh: '进攻阶段：后卫在组织进攻时传球给防守型中场；边后卫、边锋和中场球员配合，最后由前锋完成射门。',
      ko: '공격 단계: 빌드업에서 센터백이 수비형 미드필더에게 패스하고, 풀백·윙어·미드필더가 연계한 뒤 스트라이커가 마무리합니다.'
    },
    defending: {
      en: 'Compact 4-4-2 defensive block, pressing and guiding play wide',
      pt: 'Bloco defensivo compacto em 4-4-2, pressão e orientação para as laterais',
      ar: 'كتلة دفاعية متقاربة 4-4-2 مع الضغط وتوجيه اللعب إلى الأطراف',
      es: 'Bloque defensivo compacto 4-4-2, presión y orientación hacia las bandas',
      el: 'Συμπαγές αμυντικό μπλοκ 4-4-2, πίεση και καθοδήγηση προς τα άκρα',
      ja: 'コンパクトな4-4-2の守備ブロック、プレス、サイドへの誘導',
      zh: '紧凑的4-4-2防守阵型、逼抢并引导对手走边路',
      ko: '컴팩트한 4-4-2 수비 블록, 압박과 측면 유도'
    }
  };

  const slideshow = {
    captions: {
      en: ['Elder Campos · Santos', 'Elder Campos · Brazil training ground'],
      pt: ['Elder Campos · Santos', 'Elder Campos · Campo de treino da Seleção'],
      ar: ['إيلدر كامبوس · سانتوس', 'إيلدر كامبوس · ملعب تدريب البرازيل'],
      es: ['Elder Campos · Santos', 'Elder Campos · Campo de entrenamiento de Brasil'],
      el: ['Elder Campos · Santos', 'Elder Campos · Προπονητικό γήπεδο Βραζιλίας'],
      ja: ['エルデル・カンポス · サントス', 'エルデル・カンポス · ブラジルの練習場'],
      zh: ['埃尔德·坎波斯 · 桑托斯', '埃尔德·坎波斯 · 巴西训练场'],
      ko: ['엘데르 캄포스 · 산투스', '엘데르 캄포스 · 브라질 훈련장']
    },
    controls: {
      en: { pause: 'Pause slideshow', resume: 'Resume slideshow' },
      pt: { pause: 'Pausar apresentação', resume: 'Retomar apresentação' },
      ar: { pause: 'إيقاف عرض الشرائح مؤقتاً', resume: 'استئناف عرض الشرائح' },
      es: { pause: 'Pausar presentación', resume: 'Reanudar presentación' },
      el: { pause: 'Παύση παρουσίασης', resume: 'Συνέχιση παρουσίασης' },
      ja: { pause: 'スライドショーを一時停止', resume: 'スライドショーを再開' },
      zh: { pause: '暂停轮播', resume: '继续轮播' },
      ko: { pause: '슬라이드쇼 일시정지', resume: '슬라이드쇼 재개' }
    },
    profileCaptions: {
      en: ['Elder Campos · On the training ground', 'Elder Campos · Santos staff'],
      pt: ['Elder Campos · No campo de treinamento', 'Elder Campos · Comissão do Santos'],
      ar: ['إيلدر كامبوس · في ملعب التدريب', 'إيلدر كامبوس · طاقم سانتوس'],
      es: ['Elder Campos · En el campo de entrenamiento', 'Elder Campos · Cuerpo técnico del Santos'],
      el: ['Elder Campos · Στο γήπεδο προπόνησης', 'Elder Campos · Επιτελείο Santos'],
      ja: ['エルデル・カンポス · 練習場にて', 'エルデル・カンポス · サントスのスタッフ'],
      zh: ['埃尔德·坎波斯 · 在训练场', '埃尔德·坎波斯 · 桑托斯教练组'],
      ko: ['엘데르 캄포스 · 훈련장에서', '엘데르 캄포스 · 산투스 스태프']
    },
    profileControls: {
      en: 'Show next profile photo',
      pt: 'Mostrar próxima foto do perfil',
      ar: 'عرض صورة الملف الشخصي التالية',
      es: 'Mostrar la siguiente foto del perfil',
      el: 'Εμφάνιση επόμενης φωτογραφίας προφίλ',
      ja: '次のプロフィール写真を表示',
      zh: '显示下一张个人照片',
      ko: '다음 프로필 사진 표시'
    },
    profileGallery: {
      en: 'Profile photos',
      pt: 'Fotos do perfil',
      ar: 'صور الملف الشخصي',
      es: 'Fotos del perfil',
      el: 'Φωτογραφίες προφίλ',
      ja: 'プロフィール写真',
      zh: '个人照片',
      ko: '프로필 사진'
    },
    carousel: {
      en: 'Elder Campos photo slideshow',
      pt: 'Apresentação de fotos de Elder Campos',
      ar: 'عرض صور إيلدر كامبوس',
      es: 'Presentación de fotos de Elder Campos',
      el: 'Παρουσίαση φωτογραφιών του Elder Campos',
      ja: 'エルデル・カンポスの写真スライドショー',
      zh: '埃尔德·坎波斯照片轮播',
      ko: '엘데르 캄포스 사진 슬라이드쇼'
    }
  };

  const picker = document.querySelector('.language-picker');
  const toggle = document.getElementById('language-toggle');
  const menu = document.getElementById('language-menu');
  const languageButtons = [...menu.querySelectorAll('[data-language]')];
  const flags = { en: '🇬🇧', pt: '🇧🇷', ar: '🇸🇦', es: '🇪🇸', el: '🇬🇷', ja: '🇯🇵', zh: '🇨🇳', ko: '🇰🇷' };
  const languageLabels = { en: 'English', pt: 'Português', ar: 'العربية', es: 'Español', el: 'Ελληνικά', ja: '日本語', zh: '简体中文', ko: '한국어' };
  const originalText = new WeakMap();
  const originalAlt = new WeakMap();
  const phraseMap = new Map(Object.entries(phrases).map(([source, translations]) => [
    source,
    Object.fromEntries(languages.map((language, index) => [language, translations[index]]))
  ]));

  function applyLanguage(language, persist = true) {
    const activeLanguage = sectionNames[language] ? language : 'en';
    document.documentElement.lang = activeLanguage;
    document.documentElement.dir = activeLanguage === 'ar' ? 'rtl' : 'ltr';
    toggle.textContent = flags[activeLanguage];
    toggle.lang = activeLanguage;
    languageButtons.forEach(button => button.setAttribute('aria-checked', String(button.dataset.language === activeLanguage)));

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('.language-picker, script, style')) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const source = original.replace(/\s+/g, ' ').trim();
      const translated = phraseMap.get(source)?.[activeLanguage];
      const seasonRecord = source.match(/^(U\d+) · (\d+) matches · (\d+) wins(?: \(assistant coach\))?$/);
      const playerCount = source.match(/^(\d+) players$/);
      const duration = source.match(/^(\d+) weeks$/);
      const playerIndex = source.match(/^(\d+) \/ (INTERNATIONAL|BRAZIL U17|FORWARD)$/);
      let output = translated;
      if (!output && seasonRecord) {
        const [team, matches, wins] = seasonRecord.slice(1, 4);
        const terms = {
          en: ['matches', 'wins', ' (assistant coach)'],
          pt: ['jogos', 'vitórias', ' (auxiliar técnico)'],
          ar: ['مباراة', 'فوز', ' (مدرب مساعد)'],
          es: ['partidos', 'victorias', ' (entrenador asistente)'],
          el: ['αγώνες', 'νίκες', ' (βοηθός προπονητή)'],
          ja: ['試合', '勝', '（アシスタントコーチ）'],
          zh: ['场比赛', '胜', '（助理教练）'],
          ko: ['경기', '승', ' (코치)']
        }[activeLanguage];
        output = `${team} · ${matches} ${terms[0]} · ${wins} ${terms[1]}${source.endsWith('(assistant coach)') ? terms[2] : ''}`;
      } else if (!output && playerCount) {
        const terms = { en: 'players', pt: 'jogadores', ar: 'لاعبين', es: 'jugadores', el: 'παίκτες', ja: '人', zh: '名球员', ko: '명' };
        output = `${playerCount[1]} ${terms[activeLanguage]}`;
      } else if (!output && duration) {
        const terms = { en: 'weeks', pt: 'semanas', ar: 'أسابيع', es: 'semanas', el: 'εβδομάδες', ja: '週間', zh: '周', ko: '주' };
        output = `${duration[1]} ${terms[activeLanguage]}`;
      } else if (!output && playerIndex) {
        const tags = {
          en: { INTERNATIONAL: 'INTERNATIONAL', 'BRAZIL U17': 'BRAZIL U17', FORWARD: 'FORWARD' },
          pt: { INTERNATIONAL: 'INTERNACIONAL', 'BRAZIL U17': 'BRASIL SUB-17', FORWARD: 'ATACANTE' },
          ar: { INTERNATIONAL: 'دولي', 'BRAZIL U17': 'البرازيل تحت 17', FORWARD: 'مهاجم' },
          es: { INTERNATIONAL: 'INTERNACIONAL', 'BRAZIL U17': 'BRASIL SUB-17', FORWARD: 'DELANTERO' },
          el: { INTERNATIONAL: 'ΔΙΕΘΝΗΣ', 'BRAZIL U17': 'ΒΡΑΖΙΛΙΑ Κ17', FORWARD: 'ΕΠΙΘΕΤΙΚΟΣ' },
          ja: { INTERNATIONAL: '代表選手', 'BRAZIL U17': 'ブラジルU-17', FORWARD: 'フォワード' },
          zh: { INTERNATIONAL: '国家队球员', 'BRAZIL U17': '巴西U17', FORWARD: '前锋' },
          ko: { INTERNATIONAL: '국가대표', 'BRAZIL U17': '브라질 U17', FORWARD: '공격수' }
        };
        output = `${playerIndex[1]} / ${tags[activeLanguage][playerIndex[2]]}`;
      }
      if (!output) {
        node.nodeValue = original;
        continue;
      }
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      node.nodeValue = `${leading}${output}${trailing}`;
    }
    document.querySelectorAll('img[alt]').forEach(image => {
      if (!originalAlt.has(image)) originalAlt.set(image, image.alt);
      image.alt = phraseMap.get(originalAlt.get(image))?.[activeLanguage] || imageDescriptions[originalAlt.get(image)]?.[languages.indexOf(activeLanguage)] || originalAlt.get(image);
    });

    const localizedAttributes = {
      'nav': sectionNames[activeLanguage].join(', '),
      '.brand': activeLanguage === 'pt' ? 'Página inicial AuraSport' : activeLanguage === 'ar' ? 'الصفحة الرئيسية لـ AuraSport' : activeLanguage === 'es' ? 'Inicio de AuraSport' : activeLanguage === 'el' ? 'Αρχική AuraSport' : activeLanguage === 'ja' ? 'AuraSport ホーム' : activeLanguage === 'zh' ? 'AuraSport 首页' : activeLanguage === 'ko' ? 'AuraSport 홈' : 'AuraSport home',
      '.systems': activeLanguage === 'pt' ? 'Selecione um esquema tático' : activeLanguage === 'ar' ? 'اختر تشكيلاً تكتيكياً' : activeLanguage === 'es' ? 'Selecciona un sistema táctico' : activeLanguage === 'el' ? 'Επιλέξτε τακτικό σχηματισμό' : activeLanguage === 'ja' ? 'フォーメーションを選択' : activeLanguage === 'zh' ? '选择战术阵型' : activeLanguage === 'ko' ? '전술 포메이션 선택' : 'Select a tactical formation',
      '#language-toggle': `${languageLabels[activeLanguage]} · ${phraseMap.get('Choose language')[activeLanguage]}`,
      '#language-menu': phraseMap.get('Choose language')[activeLanguage],
      '.coach-visual': slideshow.carousel[activeLanguage],
      '.profile-photo': slideshow.profileGallery[activeLanguage],
      '.club-logos': clubLogoGroupLabels[activeLanguage],
      '#attacking .phase-visual': tacticalDiagramLabels.attacking[activeLanguage],
      '#defending .phase-visual': tacticalDiagramLabels.defending[activeLanguage]
    };
    for (const [selector, value] of Object.entries(localizedAttributes)) {
      document.querySelector(selector).setAttribute('aria-label', value);
    }
    const activeSlide = Math.max(0, [...document.querySelectorAll('.hero-slide')].findIndex(image => image.classList.contains('is-active')));
    document.querySelector('.hero-caption').textContent = slideshow.captions[activeLanguage][activeSlide];
    const activeProfilePhoto = Math.max(0, [...document.querySelectorAll('.profile-photo-slide')].findIndex(image => image.classList.contains('is-active')));
    document.querySelector('.profile-photo-caption').textContent = slideshow.profileCaptions[activeLanguage][activeProfilePhoto];
    document.querySelector('.profile-photo-switch').setAttribute('aria-label', slideshow.profileControls[activeLanguage]);
    const slideshowToggle = document.querySelector('.slideshow-toggle');
    const controlLabel = slideshowToggle.getAttribute('aria-pressed') === 'true' ? 'resume' : 'pause';
    slideshowToggle.setAttribute('aria-label', slideshow.controls[activeLanguage][controlLabel]);

    const board = document.querySelector('.tactical-board');
    const formation = document.querySelector('.formation[aria-pressed="true"]')?.dataset.formation || '3-2-2-3';
    const boardLabels = {
      en: 'attacking formation on a pitch',
      pt: 'formação ofensiva em campo',
      ar: 'تشكيل هجومي على أرض الملعب',
      es: 'formación ofensiva en el campo',
      el: 'επιθετικός σχηματισμός στο γήπεδο',
      ja: 'ピッチ上の攻撃フォーメーション',
      zh: '球场上的进攻阵型',
      ko: '경기장의 공격 포메이션'
    };
    board.setAttribute('aria-label', `${formation} ${boardLabels[activeLanguage]}`);

    const titleIndex = Math.max(0, [...document.querySelectorAll('main section')].findIndex(section => `#${section.id}` === location.hash));
    document.title = `${sectionTitles[activeLanguage][titleIndex]} · Elder Campos | AuraSport`;
    const description = document.querySelector('meta[name="description"]');
    if (activeLanguage === 'en') {
      description.content = 'Elder Campos — CBF Pro License coach focused on youth development, player-centered growth and modern team structures.';
    } else {
      const localizedDescription = {
        pt: 'Elder Campos — treinador com Licença Pro da CBF, focado na formação de jovens, no desenvolvimento centrado no jogador e em estruturas modernas de equipe.',
        ar: 'إيلدر كامبوس — مدرب يحمل رخصة CBF الاحترافية، يركز على تطوير الناشئين ونمو اللاعب وبناء فرق حديثة.',
        es: 'Elder Campos — entrenador con Licencia Pro de la CBF, centrado en el desarrollo juvenil, el crecimiento del jugador y las estructuras modernas de equipo.',
        el: 'Elder Campos — προπονητής με δίπλωμα Pro της CBF, με έμφαση στην ανάπτυξη νέων και τις σύγχρονες δομές ομάδας.',
        ja: 'エルデル・カンポス — CBFプロライセンスを持ち、育成年代と選手中心の成長、現代的なチーム構造に取り組むコーチ。',
        zh: '埃尔德·坎波斯——持有巴西足协职业级执照，专注青年培养、以球员为中心的成长与现代球队结构。',
        ko: '엘데르 캄포스 — CBF 프로 라이선스를 보유하고 유소년 육성, 선수 중심 성장, 현대적인 팀 구조에 집중하는 코치.'
      };
      description.content = localizedDescription[activeLanguage];
    }
    if (persist) localStorage.setItem('elder-campos-language', activeLanguage);
    window.dispatchEvent(new CustomEvent('site-language-change', { detail: { language: activeLanguage } }));
  }

  function setMenuOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  window.siteLanguageNames = sectionNames;
  window.siteSlideshow = slideshow;
  toggle.addEventListener('click', () => setMenuOpen(menu.hidden));
  toggle.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenuOpen(false);
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setMenuOpen(true);
    languageButtons[event.key === 'ArrowDown' ? 0 : languageButtons.length - 1].focus();
  });
  menu.addEventListener('click', event => {
    const button = event.target.closest('[data-language]');
    if (!button) return;
    applyLanguage(button.dataset.language);
    setMenuOpen(false);
    toggle.focus();
  });
  menu.addEventListener('keydown', event => {
    const index = languageButtons.indexOf(document.activeElement);
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % languageButtons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + languageButtons.length) % languageButtons.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = languageButtons.length - 1;
    else if (event.key === 'Escape') {
      setMenuOpen(false);
      toggle.focus();
      return;
    } else return;
    event.preventDefault();
    languageButtons[nextIndex].focus();
  });
  document.addEventListener('pointerdown', event => {
    if (!picker.contains(event.target)) setMenuOpen(false);
  });
  picker.addEventListener('focusout', event => {
    if (!picker.contains(event.relatedTarget)) setMenuOpen(false);
  });
  applyLanguage(localStorage.getItem('elder-campos-language') || 'en', false);
})();
