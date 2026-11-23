/**
 * News posts with no Spanish / French / Arabic text (2026-11-23). Three posts
 * had English only; the fourth had a French title, subtitle and excerpt, but
 * its French article body was an untouched copy of the English.
 *
 * Each post is matched by id AND by its English title, so a post an editor has
 * since retitled is reported and skipped, never overwritten with a translation
 * of text it no longer has. `content` lists the article's text pieces in the
 * order they appear; they replace the English pieces one for one, so the
 * article keeps its paragraphs, quotes and images. `blockAlt` is the alt text
 * of the picture inside the article.
 */
import type { Lang } from "./stories";

export interface NewsTranslation {
  title?: string;
  subtitle?: string;
  excerpt?: string;
  imageAlt?: string;
  content?: string[];
  blockAlt?: string;
}

export interface NewsSource {
  id: string;
  /** The English title the translation was made from. */
  englishTitle: string;
  /** How many text pieces the English article has. */
  contentPieces: number;
  langs: Partial<Record<Lang, NewsTranslation>>;
}

export const NEWS: NewsSource[] = [
  {
    id: "622112d8-27f3-4072-8310-0ae2ea9cb74c",
    englishTitle: "Climate Change Is Becoming a Mental Health Crisis — and Communities Are Already Living It",
    contentPieces: 6,
    langs: {
      es: {
        title: "El cambio climático se está convirtiendo en una crisis de salud mental, y las comunidades ya la están viviendo",
        subtitle:
          "De agricultores que caen en la desesperanza tras perder sus cosechas a comunidades indígenas que lloran la desaparición de sus ecosistemas, una nueva agenda mundial advierte que el cambio climático está transformando la supervivencia emocional, la identidad y el bienestar.",
        excerpt:
          "Un importante informe internacional sostiene que el cambio climático no es solo una emergencia ambiental, sino también una crisis de salud mental cada vez mayor. A través de testimonios de agricultores, líderes indígenas y jóvenes de 126 países, el informe muestra cómo los desastres climáticos están provocando duelo, ansiedad, agotamiento y pérdida de identidad, mientras que las propias comunidades suelen liderar las respuestas más eficaces.",
        imageAlt: "Ilustración",
        blockAlt: "Ilustración sobre salud mental",
        content: [
          "Una nueva agenda internacional de investigación sobre cambio climático y salud mental advierte que la crisis climática se está convirtiendo rápidamente también en una crisis psicológica y social.\nEl informe, elaborado en el marco de la iniciativa Connecting Climate Minds con aportaciones de 126 países, sostiene que el cambio climático afecta a mucho más que la salud física y las infraestructuras. En consultas de todo el mundo, las personas describieron una creciente ansiedad, desesperanza, agotamiento, desplazamiento y duelo ligados a la destrucción ambiental y a un futuro incierto.\nUn agricultor describió cómo los impactos climáticos pueden atrapar a las familias en ciclos de pobreza y colapso emocional:",
          "“Las familias se quedan sin ingresos y recurren a talar árboles para hacer carbón y ganar dinero. Talar árboles agrava el cambio climático. Este círculo vicioso lleva a la depresión, al trauma y a la desesperanza”.\nLas personas jóvenes describieron una y otra vez el cambio climático como una fuerza que limita su futuro y su vida diaria.\n“Mi país está sufriendo impactos durísimos del cambio climático en toda la sociedad, y el entorno no favorece el aprendizaje”, contó un estudiante. “Limita las posibilidades, el bienestar y la capacidad educativa en el aula”.",
          "\nOtra persona joven habló de “noches sin dormir y un estrés abrumador” por el miedo a no sobrevivir a la crisis climática.\nEl informe sostiene que estas experiencias van mucho más allá de lo que suele llamarse “ecoansiedad”. Las personas participantes describieron los desastres repetidos, los desplazamientos, la pérdida de cosechas, el aumento del calor y la inseguridad económica como presiones crónicas que transforman el bienestar emocional con el tiempo.\nEn el caso de las comunidades indígenas, las personas participantes subrayaron que la pérdida ambiental suele ser inseparable de la pérdida cultural y espiritual.\n“Sin nuestros bosques de algas, siento que estamos perdiendo las venas y las arterias del cuerpo de nuestro territorio marino”, dijo una mujer indígena al describir el colapso de los ecosistemas marinos ligados a la identidad y las tradiciones de su comunidad.",
          "Otra persona describió la carga emocional de anticipar pérdidas futuras antes de que lleguen del todo:\n“Ya estás anticipando el duelo incluso antes de que las cosas sucedan de verdad”.\nEl informe también critica que las políticas mundiales de clima y salud mental van por detrás de la realidad. Según la investigación, solo el 17 % de los planes nacionales de adaptación climática incluyen actualmente acciones de salud mental, pese a la creciente evidencia que relaciona el cambio climático con la depresión, el trauma, el riesgo de suicidio y la inestabilidad social.\nLas personas investigadoras que participaron en la agenda subrayan que las soluciones no pueden depender solo de la terapia individual o de los sistemas médicos.\n“Que las personas trabajen juntas es fundamental, más que la terapia individual y las soluciones individuales”, explicó una persona participante de Oceanía. “El problema es político y sistémico”.\nA lo largo de las consultas surgieron ejemplos de respuestas lideradas por las comunidades. Grupos de trabajadores agrícolas de Florida describieron los huertos comunitarios no solo como un apoyo alimentario, sino como una fuente de estabilidad emocional y de cuidado colectivo.\n“Mentalmente fue de ayuda para los trabajadores agrícolas: estar sin estrés”.\nEn definitiva, el informe pide a los gobiernos, a la comunidad investigadora y a las instituciones internacionales que traten el clima y la salud mental como desafíos profundamente interconectados. Insta a invertir más en investigación liderada por las comunidades, en enfoques de salud mental arraigados en cada cultura y en políticas que reconozcan las consecuencias emocionales y sociales de la alteración del clima.\n",
          "Su advertencia central es clara: el cambio climático no solo amenaza los ecosistemas y las economías, sino también el sentido de seguridad, pertenencia, dignidad y futuro de las personas.",
          "\n",
        ],
      },
      fr: {
        blockAlt: "Illustration sur la santé mentale",
        content: [
          "Un nouvel agenda international de recherche sur le changement climatique et la santé mentale avertit que la crise climatique devient rapidement aussi une crise psychologique et sociale.\nLe rapport, élaboré dans le cadre de l’initiative Connecting Climate Minds avec des contributeurs de 126 pays, soutient que le changement climatique touche bien plus que la santé physique et les infrastructures. Lors de consultations dans le monde entier, des personnes ont décrit une anxiété croissante, du désespoir, de l’épuisement, des déplacements et un deuil liés à la destruction de l’environnement et à un avenir incertain.\nUn agriculteur a décrit comment les chocs climatiques peuvent enfermer les familles dans des cycles de pauvreté et d’effondrement émotionnel :",
          "« Les familles n’ont plus de revenus et se mettent à couper des arbres pour faire du charbon de bois et gagner de l’argent. Couper des arbres aggrave le changement climatique. Ce cercle vicieux mène à la dépression, au traumatisme et au désespoir. »\nLes jeunes ont décrit à maintes reprises le changement climatique comme une force qui limite leur avenir et leur vie quotidienne.\n« Mon pays subit actuellement des impacts terribles du changement climatique dans toute la société, et l’environnement n’est pas propice à l’apprentissage », a confié un élève. « Cela limite les possibilités, le bien-être et la capacité d’apprendre en classe. »",
          "\nUn autre jeune contributeur a parlé de « nuits blanches et d’un stress écrasant » causés par la peur de ne pas survivre à la crise climatique.\nLe rapport soutient que ces expériences vont bien au-delà de ce que l’on appelle couramment « l’éco-anxiété ». Les contributeurs ont décrit les catastrophes répétées, les déplacements, la perte des récoltes, la hausse des températures et l’insécurité économique comme des pressions chroniques qui transforment le bien-être émotionnel au fil du temps.\nPour les communautés autochtones, les contributeurs ont souligné que la perte environnementale est souvent indissociable de la perte culturelle et spirituelle.\n« Sans nos forêts de varech, j’ai le sentiment que nous perdons les veines et les artères du corps de notre territoire marin », a déclaré une femme autochtone en décrivant l’effondrement des écosystèmes marins liés à l’identité et aux traditions de sa communauté.",
          "Un autre contributeur a décrit le fardeau émotionnel d’anticiper des pertes futures avant même qu’elles ne se produisent pleinement :\n« On anticipe déjà le deuil avant même que les choses ne se manifestent vraiment. »\nLe rapport critique aussi le retard des politiques mondiales sur le climat et la santé mentale par rapport à la réalité. Selon la recherche, seuls 17 % des plans nationaux d’adaptation au climat comprennent actuellement des actions de santé mentale, malgré des preuves de plus en plus nombreuses reliant le changement climatique à la dépression, au traumatisme, au risque de suicide et à l’instabilité sociale.\nLes chercheurs impliqués dans l’agenda insistent sur le fait que les solutions ne peuvent pas reposer uniquement sur la thérapie individuelle ou les systèmes médicaux.\n« Travailler ensemble est essentiel, plutôt que la thérapie individuelle et les solutions individuelles », a expliqué un contributeur d’Océanie. « Le problème est politique et systémique. »\nDes exemples de réponses menées par les communautés sont apparus tout au long des consultations. En Floride, des groupes de travailleurs agricoles ont décrit les jardins communautaires non seulement comme un soutien alimentaire, mais aussi comme une source de stabilité émotionnelle et de soin collectif.\n« Mentalement, cela a aidé les travailleurs agricoles : être sans stress. »\nLe rapport appelle finalement les gouvernements, les chercheurs et les institutions internationales à traiter le climat et la santé mentale comme des défis profondément liés. Il demande davantage d’investissements dans la recherche menée par les communautés, dans des approches de santé mentale ancrées dans les cultures et dans des politiques qui reconnaissent les conséquences émotionnelles et sociales des perturbations climatiques.\n",
          "Son avertissement central est clair : le changement climatique ne menace pas seulement les écosystèmes et les économies, mais aussi le sentiment de sécurité, d’appartenance, de dignité et d’avenir des personnes.",
          "\n",
        ],
      },
      ar: {
        title: "تغيّر المناخ يتحول إلى أزمة صحة نفسية، والمجتمعات تعيشها بالفعل",
        subtitle:
          "من مزارعين يواجهون اليأس بعد تلف محاصيلهم إلى مجتمعات من الشعوب الأصلية تحزن على أنظمة بيئية تختفي، تحذّر أجندة عالمية جديدة من أن تغيّر المناخ يعيد تشكيل البقاء النفسي والهوية والرفاه.",
        excerpt:
          "يرى تقرير دولي مهم أن تغيّر المناخ ليس حالة طوارئ بيئية فحسب، بل أزمة صحة نفسية متنامية أيضًا. ومن خلال قصص مزارعين وقادة من الشعوب الأصلية وشباب من 126 دولة، يكشف التقرير كيف تتسبب الكوارث المناخية في الحزن والقلق والإنهاك وفقدان الهوية، بينما كثيرًا ما تقود المجتمعات نفسها أنجع الاستجابات.",
        imageAlt: "رسم توضيحي",
        blockAlt: "رسم توضيحي عن الصحة النفسية",
        content: [
          "تحذّر أجندة بحثية دولية جديدة حول تغيّر المناخ والصحة النفسية من أن أزمة المناخ تتحول بسرعة إلى أزمة نفسية واجتماعية أيضًا.\nويرى التقرير، الذي أُعدّ ضمن مبادرة Connecting Climate Minds بمشاركة مساهمين من 126 دولة، أن تغيّر المناخ يؤثر في ما هو أبعد بكثير من الصحة الجسدية والبنية التحتية. ففي مشاورات حول العالم، وصف الناس تزايد القلق واليأس والإنهاك والنزوح والحزن المرتبط بتدمير البيئة وبمستقبل غامض.\nووصف أحد المزارعين كيف يمكن للصدمات المناخية أن تحبس الأسر في حلقات من الفقر والانهيار النفسي:",
          "«ليس لدى الأسر أي دخل، فتلجأ إلى قطع الأشجار لصنع الفحم وكسب المال. وقطع الأشجار يفاقم تغيّر المناخ. هذه الحلقة المفرغة تؤدي إلى الاكتئاب والصدمة واليأس.»\nووصف الشباب مرارًا تغيّر المناخ بأنه قوة تحدّ من مستقبلهم وحياتهم اليومية.\n«يعيش بلدي حاليًا آثارًا قاسية جدًا لتغيّر المناخ في المجتمع كله، والبيئة لا تساعد على التعلّم»، قال أحد الطلاب. «إنه يحدّ من الإمكانات والرفاه والقدرة على التعلّم داخل الصف.»",
          "\nوتحدّث مساهم شاب آخر عن «ليالٍ بلا نوم وضغط نفسي ساحق» بسبب الخوف على البقاء في ظل أزمة المناخ.\nويرى التقرير أن هذه التجارب تتجاوز بكثير ما يُسمّى عادةً «القلق البيئي». فقد وصف المساهمون الكوارث المتكررة والنزوح وتلف المحاصيل وارتفاع الحرارة وانعدام الأمان الاقتصادي بوصفها ضغوطًا مزمنة تعيد تشكيل الصحة النفسية مع مرور الوقت.\nوبالنسبة إلى مجتمعات الشعوب الأصلية، أكد المساهمون أن الخسارة البيئية كثيرًا ما تكون غير منفصلة عن الخسارة الثقافية والروحية.\n«من دون غابات عشب البحر لدينا، أشعر أننا نفقد أوردة وشرايين جسد أرضنا البحرية»، قالت امرأة من الشعوب الأصلية وهي تصف انهيار النظم البيئية البحرية المرتبطة بهوية مجتمعها وتقاليده.",
          "ووصف مساهم آخر العبء النفسي لتوقّع خسائر مقبلة قبل أن تقع فعلًا:\n«أنت تتوقع الحزن مسبقًا حتى قبل أن تحدث الأشياء فعلًا.»\nوينتقد التقرير أيضًا تأخر السياسات العالمية في مجال المناخ والصحة النفسية عن الواقع. فبحسب البحث، لا تتضمن حاليًا سوى 17% من خطط التكيّف المناخي الوطنية إجراءات للصحة النفسية، رغم تزايد الأدلة التي تربط تغيّر المناخ بالاكتئاب والصدمات وخطر الانتحار وعدم الاستقرار الاجتماعي.\nويشدد الباحثون المشاركون في الأجندة على أن الحلول لا يمكن أن تعتمد على العلاج الفردي أو الأنظمة الطبية وحدها.\n«العمل المشترك بين الناس أمر حاسم هنا، بدلًا من العلاج الفردي والحلول الفردية»، أوضح أحد المساهمين من أوقيانوسيا. «المشكلة سياسية وبنيوية.»\nوظهرت خلال المشاورات أمثلة على استجابات تقودها المجتمعات. فقد وصفت مجموعات من العمال الزراعيين في فلوريدا الحدائق المجتمعية لا بوصفها مصدرًا للغذاء فحسب، بل مصدرًا للاستقرار النفسي والرعاية الجماعية أيضًا.\n«نفسيًا كان ذلك مفيدًا للعمال الزراعيين: أن يكونوا بلا ضغط.»\nويدعو التقرير في النهاية الحكومات والباحثين والمؤسسات الدولية إلى التعامل مع المناخ والصحة النفسية بوصفهما تحديين مترابطين بعمق. ويحث على زيادة الاستثمار في البحوث التي تقودها المجتمعات، وفي مقاربات للصحة النفسية متجذرة في الثقافات المحلية، وفي سياسات تعترف بالعواقب النفسية والاجتماعية لاضطراب المناخ.\n",
          "تحذيره الأساسي واضح: تغيّر المناخ لا يهدد النظم البيئية والاقتصادات فحسب، بل يهدد أيضًا إحساس الناس بالأمان والانتماء والكرامة والمستقبل.",
          "\n",
        ],
      },
    },
  },
  {
    id: "news-climate-distress-study",
    englishTitle: "Study shows climate distress related to anxiety and action in young people",
    contentPieces: 1,
    langs: {
      es: {
        title: "Un estudio relaciona la angustia climática con la ansiedad y la acción en las personas jóvenes",
        subtitle: "Investigación del Imperial College sobre la ansiedad climática juvenil",
        excerpt: "Investigadores del Imperial College han realizado un estudio para comprender los impactos psicosociales de la crisis climática en las personas jóvenes del Reino Unido.",
        content: [
          "Investigadores del Imperial College han realizado un estudio para comprender los impactos psicosociales de la crisis climática en las personas jóvenes del Reino Unido. La investigación revela conexiones importantes entre la ansiedad climática, la angustia y la acción a favor del medio ambiente entre la juventud.",
        ],
      },
      fr: {
        title: "Une étude relie la détresse climatique à l’anxiété et à l’action chez les jeunes",
        subtitle: "Recherche de l’Imperial College sur l’anxiété climatique des jeunes",
        excerpt: "Des chercheurs de l’Imperial College ont mené une étude pour comprendre les effets psychosociaux de la crise climatique sur les jeunes au Royaume-Uni.",
        content: [
          "Des chercheurs de l’Imperial College ont mené une étude pour comprendre les effets psychosociaux de la crise climatique sur les jeunes au Royaume-Uni. La recherche met en évidence des liens importants entre l’anxiété climatique, la détresse et l’action en faveur de l’environnement chez les jeunes.",
        ],
      },
      ar: {
        title: "دراسة تربط الضيق المناخي بالقلق وبالعمل لدى الشباب",
        subtitle: "بحث من إمبريال كوليدج حول القلق المناخي لدى الشباب",
        excerpt: "أجرى باحثون في إمبريال كوليدج دراسة لفهم الآثار النفسية والاجتماعية لأزمة المناخ على الشباب في المملكة المتحدة.",
        content: [
          "أجرى باحثون في إمبريال كوليدج دراسة لفهم الآثار النفسية والاجتماعية لأزمة المناخ على الشباب في المملكة المتحدة. ويكشف البحث عن صلات مهمة بين القلق المناخي والضيق النفسي والعمل من أجل البيئة لدى الشباب.",
        ],
      },
    },
  },
  {
    id: "news-regional-dialogues",
    englishTitle: "Climate Change and Mental Health: Insights from Connecting Climate Minds' First Regional Dialogues",
    contentPieces: 1,
    langs: {
      es: {
        title: "Cambio climático y salud mental: aprendizajes de los primeros diálogos regionales de Connecting Climate Minds",
        subtitle: "Comprender los impactos en la salud mental en las distintas regiones del mundo",
        excerpt: "Mientras el cambio climático sigue transformando nuestro mundo, no solo cambian los paisajes: también está en juego la salud mental de las comunidades de todo el planeta.",
        content: [
          "Mientras el cambio climático sigue transformando nuestro mundo, no solo cambian los paisajes: también está en juego la salud mental de las comunidades de todo el planeta. Nuestros primeros diálogos regionales reunieron a personas expertas de siete regiones del mundo para debatir los desafíos de salud mental, y las soluciones, que el cambio climático está haciendo surgir en cada una.",
        ],
      },
      fr: {
        title: "Changement climatique et santé mentale : les enseignements des premiers dialogues régionaux de Connecting Climate Minds",
        subtitle: "Comprendre les effets sur la santé mentale dans les différentes régions du monde",
        excerpt: "Alors que le changement climatique continue de transformer notre monde, ce ne sont pas seulement les paysages qui changent : la santé mentale des communautés du monde entier est aussi en jeu.",
        content: [
          "Alors que le changement climatique continue de transformer notre monde, ce ne sont pas seulement les paysages qui changent : la santé mentale des communautés du monde entier est aussi en jeu. Nos premiers dialogues régionaux ont réuni des experts de sept régions du monde pour débattre des défis de santé mentale, et des solutions, que le changement climatique fait naître dans chacune d’elles.",
        ],
      },
      ar: {
        title: "تغيّر المناخ والصحة النفسية: خلاصات من الحوارات الإقليمية الأولى لمبادرة Connecting Climate Minds",
        subtitle: "فهم الآثار على الصحة النفسية عبر مناطق العالم",
        excerpt: "بينما يواصل تغيّر المناخ إعادة تشكيل عالمنا، لا تتغير المناظر الطبيعية وحدها؛ فالصحة النفسية للمجتمعات حول العالم على المحك أيضًا.",
        content: [
          "بينما يواصل تغيّر المناخ إعادة تشكيل عالمنا، لا تتغير المناظر الطبيعية وحدها؛ فالصحة النفسية للمجتمعات حول العالم على المحك أيضًا. وقد جمعت حواراتنا الإقليمية الأولى خبراء من سبع مناطق في العالم لمناقشة ما يفرزه تغيّر المناخ في كل منها من تحديات للصحة النفسية ومن حلول لها.",
        ],
      },
    },
  },
  {
    id: "news-cop28",
    englishTitle: "COP28: Centring Mental Health in the Health Response to Climate Change",
    contentPieces: 1,
    langs: {
      es: {
        title: "COP28: situar la salud mental en el centro de la respuesta sanitaria al cambio climático",
        subtitle: "Un punto de inflexión para la salud humana en las negociaciones climáticas",
        excerpt: "La 28.ª Conferencia de las Naciones Unidas sobre el Cambio Climático (COP28) marcó un punto de inflexión al situar la salud humana en el centro de las negociaciones climáticas.",
        content: [
          "La 28.ª Conferencia de las Naciones Unidas sobre el Cambio Climático (COP28) marcó un punto de inflexión al situar la salud humana en el centro de las negociaciones climáticas. Por primera vez, la salud ocupó un lugar central, con un programa específico y compromisos para abordar los impactos del cambio climático en la salud, incluida la salud mental.",
        ],
      },
      fr: {
        title: "COP28 : placer la santé mentale au cœur de la réponse sanitaire au changement climatique",
        subtitle: "Un tournant pour la santé humaine dans les négociations climatiques",
        excerpt: "La 28e Conférence des Nations unies sur les changements climatiques (COP28) a marqué un tournant en plaçant la santé humaine au cœur des négociations climatiques.",
        content: [
          "La 28e Conférence des Nations unies sur les changements climatiques (COP28) a marqué un tournant en plaçant la santé humaine au cœur des négociations climatiques. Pour la première fois, la santé a occupé le devant de la scène, avec un programme dédié et des engagements pour répondre aux effets du changement climatique sur la santé, y compris la santé mentale.",
        ],
      },
      ar: {
        title: "COP28: وضع الصحة النفسية في صميم الاستجابة الصحية لتغيّر المناخ",
        subtitle: "نقطة تحوّل لصحة الإنسان في مفاوضات المناخ",
        excerpt: "شكّل مؤتمر الأمم المتحدة الثامن والعشرون لتغيّر المناخ (COP28) نقطة تحوّل في وضع صحة الإنسان في صميم مفاوضات المناخ.",
        content: [
          "شكّل مؤتمر الأمم المتحدة الثامن والعشرون لتغيّر المناخ (COP28) نقطة تحوّل في وضع صحة الإنسان في صميم مفاوضات المناخ. وللمرة الأولى، احتلت الصحة مركز الصدارة ببرنامج مخصص والتزامات لمعالجة آثار تغيّر المناخ على الصحة، بما فيها الصحة النفسية.",
        ],
      },
    },
  },
];

type Node = Record<string, unknown>;

/** The text of every `text` node, in document order. */
export function textPieces(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => textPieces(v, out));
  else if (value && typeof value === "object") {
    const node = value as Node;
    if (node.type === "text" && typeof node.text === "string") out.push(node.text);
    for (const v of Object.values(node)) if (v && typeof v === "object") textPieces(v, out);
  }
  return out;
}

/**
 * A copy of `english` (a Lexical value) with its text pieces swapped for
 * `pieces`, one for one, and any picture's alt text set to `blockAlt`.
 * Returns null when the piece counts differ — the article has changed.
 */
export function translateRichText(english: unknown, pieces: string[], blockAlt?: string): unknown | null {
  if (textPieces(english).length !== pieces.length) return null;
  let i = 0;
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const node = value as Node;
      const copy: Node = {};
      for (const [k, v] of Object.entries(node)) copy[k] = walk(v);
      if (node.type === "text" && typeof node.text === "string") copy.text = pieces[i++];
      if (node.type === "block" && blockAlt && copy.fields && typeof copy.fields === "object" && "alt" in (copy.fields as Node)) {
        copy.fields = { ...(copy.fields as Node), alt: blockAlt };
      }
      return copy;
    }
    return value;
  };
  return walk(english);
}
