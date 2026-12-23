// Self-Contained IELTS 5.0 -> 6.5/7.0 In-App Curriculum Data
// Zero external materials required: Split-Screen Reading, Part 1-4 Listening,
// 120 Paraphrase Flashcards, Band 7.0 Writing Academy & 2026 Speaking Model Bank

window.IELTS_LESSONS = (function () {
  // =========================================================================
  // 1. ACADEMIC READING PASSAGES (6 Full Passages, 48 Exam-Authentic Qs)
  // =========================================================================
  const READING_PASSAGES = [
    {
      id: 'rd-1',
      level: 'Passage 1 · 难度 5.5–6.5',
      topic: '城市规划与环境',
      title: 'Cooling the Concrete Jungle: Urban Microclimates and Sponge Cities',
      timeMins: 18,
      paragraphs: [
        { label: 'A', text: 'For much of the twentieth century, rapid urban expansion relied heavily on impermeable surfaces such as asphalt roads and concrete roofs. While these materials simplified drainage engineering and supported dense traffic, they also transformed city climates. Dark surfaces absorb solar radiation throughout the day and release it slowly after sunset, causing metropolitan areas to remain up to five degrees Celsius warmer than surrounding rural districts—a phenomenon known as the urban heat island effect.' },
        { label: 'B', text: 'In addition to raising summer electricity demand for air conditioning, sealed ground surfaces worsen sudden flooding. When intense rainstorms strike a heavily paved city, rainwater cannot soak into the soil. Instead, huge volumes of runoff rush into underground storm sewers simultaneously, frequently overwhelming drainage pipes designed decades earlier for milder weather patterns.' },
        { label: 'C', text: 'To address both overheating and flash flooding simultaneously, landscape architect Kongjian Yu championed the concept of the "sponge city." Rather than trying to expel rainwater as rapidly as possible through concrete channels, a sponge city captures, filters, and stores water where it falls. Key features include permeable pavements, sunken wetlands, rain gardens, and restored riverbanks that slow down storm runoff naturally.' },
        { label: 'D', text: 'Field measurements from pilot districts across China and Singapore demonstrate measurable cooling benefits. Parks with layered vegetation—combining tall shade trees with low shrubs—can lower daytime air temperatures by between two and four degrees compared with adjacent commercial blocks. Crucially, planners found that a network of smaller "pocket parks" distributed evenly across neighborhoods often reduces heat stress more effectively for elderly residents than a single giant park on the urban fringe.' },
        { label: 'E', text: 'Despite these encouraging outcomes, converting older cities into sponge networks faces practical hurdles. Retrofitting narrow historic streets requires relocating underground utility cables and gas pipes, which dramatically increases construction costs. Furthermore, municipal departments responsible for roads, water supply, and green spaces often operate under separate budgets, making coordinated long-term maintenance difficult.' },
        { label: 'F', text: 'Nevertheless, economists point out that the long-term savings from reduced flood damage and lower peak energy consumption generally outweigh initial capital outlays within fifteen years. As climate volatility intensifies, urban planners increasingly view green infrastructure not as decorative landscaping, but as essential municipal engineering.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. Concrete and asphalt surfaces release absorbed heat rapidly as soon as the sun sets.', answer: 'FALSE', para: 'A', explain: 'A 段明确指出它们在日落后“缓慢释放热量”（release it slowly after sunset），与题干 rapidly 矛盾，故选 FALSE。' },
        { id: 'q2', type: 'tfng', text: '2. Older underground drainage systems were originally built to handle less extreme rainfall.', answer: 'TRUE', para: 'B', explain: 'B 段末尾提到 drainage pipes designed decades earlier for milder weather patterns（为更温和的天气设计），与 less extreme rainfall 同义替换，故选 TRUE。' },
        { id: 'q3', type: 'tfng', text: '3. The sponge city approach aims to pump rainwater out of urban areas faster than concrete channels.', answer: 'FALSE', para: 'C', explain: 'C 段说 Rather than trying to expel rainwater as rapidly as possible... captures, filters, and stores water，正好相反，选 FALSE。' },
        { id: 'q4', type: 'tfng', text: '4. Singapore has invested more public funding in sponge city projects than China.', answer: 'NOT GIVEN', para: 'D', explain: 'D 段同时提到了中国和新加坡的试点地区，但完全没有比较两国的资金投入多少，属于典型无中生有比较，选 NOT GIVEN。' },
        { id: 'q5', type: 'fill', text: '5. (ONE WORD ONLY) A series of small "______ parks" spread through residential areas helps elderly citizens more than one huge park at the city edge.', answer: 'pocket', para: 'D', explain: 'D 段原文：a network of smaller "pocket parks" distributed evenly across neighborhoods。' },
        { id: 'q6', type: 'fill', text: '6. (ONE WORD ONLY) Upgrading old streets is expensive partly because engineers must move buried utility ______ and gas lines.', answer: 'cables', para: 'E', explain: 'E 段原文：relocating underground utility cables and gas pipes（buried = underground，lines = pipes）。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) Cooperation is hard because city agencies manage their own separate ______.', answer: 'budgets', para: 'E', explain: 'E 段原文：operate under separate budgets。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) Economists estimate that lower flood and energy costs usually recover initial spending within ______ years.', answer: 'fifteen', altAnswers: ['15'], para: 'F', explain: 'F 段原文：outweigh initial capital outlays within fifteen years。' }
      ],
      paraphrases: [
        ['rapidly', 'slowly（反义陷阱）'],
        ['less extreme rainfall', 'milder weather patterns'],
        ['city edge', 'urban fringe'],
        ['buried', 'underground'],
        ['initial spending', 'initial capital outlays']
      ]
    },
    {
      id: 'rd-2',
      level: 'Passage 2 · 难度 6.0–6.5',
      topic: '计算机史与算法（CS 专属）',
      title: 'From Looms to Silicon: How Algorithms Predated Modern Computers',
      timeMins: 20,
      paragraphs: [
        { label: 'A', text: 'In everyday conversation, the word "algorithm" is closely linked with social media feeds and artificial intelligence. Yet the core idea—a finite, step-by-step procedure for solving a well-defined problem—existed centuries before electricity was harnessed. The term itself derives from the Latinized name of Muhammad ibn Musa al-Khwarizmi, a ninth-century scholar in Baghdad whose treatises introduced systematic algebraic methods to Europe.' },
        { label: 'B', text: 'A pivotal leap toward mechanical automation occurred in the early 1800s inside the French textile industry. Weaving intricate silk patterns by hand was painfully slow and prone to human error. Joseph Marie Jacquard solved this by designing a loom controlled by chains of stiff pasteboard cards punched with holes. Each hole dictated whether a specific hook lifted a warp thread, effectively separating the abstract "software" of the pattern from the physical machine.' },
        { label: 'C', text: 'Jacquard’s punch cards caught the imagination of English mathematician Charles Babbage, who envisioned the Analytical Engine—a general-purpose mechanical computer that was never completed during his lifetime due to funding disputes and machining tolerances. Equally remarkable was Ada Lovelace, who wrote detailed notes on the Engine in 1843. Lovelace published a stepwise table for calculating Bernoulli numbers and recognized that such a machine could manipulate symbols beyond pure arithmetic, including musical notes.' },
        { label: 'D', text: 'During the twentieth century, theoretical computer science matured rapidly. In 1936, Alan Turing formalized the concept of computation through an abstract model consisting of an infinite tape and a read-write head. Turing proved not only that a single universal machine could simulate any other computing device, but also that certain mathematical questions—such as the Halting Problem—can never be decided by any general algorithm.' },
        { label: 'E', text: 'Modern software engineering focuses less on whether a problem is theoretically solvable and more on computational efficiency. As datasets have grown to billions of records, the difference between an algorithm whose runtime scales quadratically and one that scales logarithmically can mean the difference between waiting weeks and receiving a result in milliseconds. Consequently, engineers constantly trade memory usage against processing speed.' },
        { label: 'F', text: 'Today, machine learning has introduced a subtle shift in how programs are built. Instead of programmers explicitly encoding every decision rule, statistical models infer patterns directly from training data. While this approach excels at perception tasks like speech recognition, its opacity creates new challenges for auditing fairness and debugging unexpected failures in high-stakes domains.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. The English word "algorithm" originated from the name of a medieval scholar from Baghdad.', answer: 'TRUE', para: 'A', explain: 'A 段：derives from the Latinized name of Muhammad ibn Musa al-Khwarizmi, a ninth-century scholar in Baghdad。' },
        { id: 'q2', type: 'tfng', text: '2. Jacquard’s loom required weavers to rebuild the wooden frame whenever they wanted a new silk pattern.', answer: 'FALSE', para: 'B', explain: 'B 段说明打孔卡片把图案“软件”和物理机器分离开了（separating the abstract software... from the physical machine），只需换卡片，无需重建机器。' },
        { id: 'q3', type: 'tfng', text: '3. Charles Babbage finished building a working version of the Analytical Engine before he died.', answer: 'FALSE', para: 'C', explain: 'C 段明确写着 never completed during his lifetime。' },
        { id: 'q4', type: 'tfng', text: '4. Ada Lovelace’s published notes on the Analytical Engine were funded by a French textile company.', answer: 'NOT GIVEN', para: 'B/C', explain: 'B 段提到法国纺织业（Jacquard），C 段提到 Lovelace 在 1843 年发表了笔记，但原文从未提及法国纺织公司资助了她的笔记，选 NOT GIVEN。' },
        { id: 'q5', type: 'mcq', text: '5. What did Alan Turing prove in 1936 according to Paragraph D?', options: ['A. All mathematical problems can eventually be solved by faster machines.', 'B. Some logical problems cannot be solved by any general algorithm.', 'C. Mechanical looms were more reliable than electronic circuits.', 'D. Infinite tapes were necessary to store musical notes.'], answer: 'B', para: 'D', explain: 'D 段末尾：certain mathematical questions—such as the Halting Problem—can never be decided by any general algorithm。' },
        { id: 'q6', type: 'mcq', text: '6. According to Paragraph F, what is a major drawback of modern machine learning systems?', options: ['A. They cannot process speech or visual signals accurately.', 'B. They require programmers to hand-code every single rule.', 'C. Their internal logic is hard to inspect when errors or bias occur.', 'D. They run slower than nineteenth-century mechanical engines.'], answer: 'C', para: 'F', explain: 'F 段：its opacity（不透明性/黑箱）creates new challenges for auditing fairness and debugging unexpected failures。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) Lovelace realized the Analytical Engine could process non-numerical symbols such as ______ notes.', answer: 'musical', para: 'C', explain: 'C 段末尾：including musical notes。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) In modern engineering, developers frequently balance processing speed against ______ consumption.', answer: 'memory', para: 'E', explain: 'E 段末尾：trade memory usage against processing speed（consumption = usage）。' }
      ],
      paraphrases: [
        ['originated from', 'derives from'],
        ['drawback', 'new challenges'],
        ['hard to inspect', 'opacity'],
        ['balance ... against', 'trade ... against'],
        ['consumption', 'usage']
      ]
    },
    {
      id: 'rd-3',
      level: 'Passage 3 · 难度 6.0–7.0',
      topic: '神经科学与记忆',
      title: 'Night Shift in the Brain: Sleep Architecture and Memory Consolidation',
      timeMins: 20,
      paragraphs: [
        { label: 'A', text: 'For decades, popular culture portrayed sleep as a passive shutdown state—an inconvenient pause during which the mind simply idled. Advances in electroencephalography (EEG) and functional brain imaging have overturned this assumption. Far from resting, the sleeping brain executes a tightly choreographed cycle of electrical rhythms every ninety minutes, alternating between non-rapid eye movement (NREM) and rapid eye movement (REM) stages.' },
        { label: 'B', text: 'Deep NREM sleep, which dominates the first half of the night, is characterized by slow, synchronized brain waves. Neuroscientists have discovered that during these slow oscillations, the hippocampus—a seahorse-shaped structure acting as a temporary inbox for fresh facts—repeatedly replays newly learned information. This nightly dialogue gradually transfers fragile memories to the neocortex for durable long-term storage.' },
        { label: 'C', text: 'REM sleep becomes longer and more frequent toward dawn. While muscles in the limbs remain temporarily paralyzed to prevent sleepers from physically acting out their dreams, visual and emotional centers light up intensely. Researchers investigating creative problem-solving found that participants woken after rich REM periods were significantly better at spotting hidden links between seemingly unrelated concepts than those who stayed awake.' },
        { label: 'D', text: 'University students frequently sacrifice sleep before major examinations in order to cram additional chapters. Controlled laboratory trials reveal why this habit backfires. Subjects deprived of a single night of sleep before studying showed a forty-percent drop in their ability to encode new memories the following day, because an exhausted hippocampus becomes biologically unreceptive to incoming material.' },
        { label: 'E', text: 'Even brief daytime naps can partially restore learning capacity, provided they are timed carefully. A twenty-minute nap improves alertness without entering deep slow-wave sleep, thereby avoiding grogginess upon waking. Longer ninety-minute naps allow a full sleep cycle and enhance procedural skills such as playing an instrument or typing code, though napping late in the afternoon can delay nighttime sleep onset.' },
        { label: 'F', text: 'Beyond memory, deep sleep also performs vital housekeeping. In 2013, researchers identified a fluid-cleansing network called the glymphatic system, which expands the space between brain cells during slumber to flush out metabolic waste proteins accumulated during waking hours. Chronic sleep restriction therefore harms both short-term academic recall and long-term neurological resilience.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. Modern brain imaging confirms that mental activity nearly stops while humans sleep.', answer: 'FALSE', para: 'A', explain: 'A 段：overturned this assumption. Far from resting, the sleeping brain executes a tightly choreographed cycle... 与 stops 相反。' },
        { id: 'q2', type: 'tfng', text: '2. Deep NREM sleep takes up a greater proportion of the early part of the night than the later part.', answer: 'TRUE', para: 'B', explain: 'B 段首句：Deep NREM sleep, which dominates the first half of the night。' },
        { id: 'q3', type: 'tfng', text: '3. During REM sleep, limb muscles stay inactive so people do not physically perform their dreams.', answer: 'TRUE', para: 'C', explain: 'C 段：muscles in the limbs remain temporarily paralyzed to prevent sleepers from physically acting out their dreams。' },
        { id: 'q4', type: 'tfng', text: '4. Coffee is more effective than a twenty-minute nap for improving student alertness.', answer: 'NOT GIVEN', para: 'E', explain: 'E 段只讨论了小睡的时长与效果，全文从未提及咖啡（coffee）。' },
        { id: 'q5', type: 'fill', text: '5. (ONE WORD ONLY) Temporary memories stored in the hippocampus are gradually moved to the ______ for permanent keeping.', answer: 'neocortex', para: 'B', explain: 'B 段末尾：transfers fragile memories to the neocortex for durable long-term storage。' },
        { id: 'q6', type: 'fill', text: '6. (ONE WORD ONLY) Missing one full night of sleep reduces the brain’s capacity to ______ fresh material by forty percent.', answer: 'encode', para: 'D', explain: 'D 段原文：forty-percent drop in their ability to encode new memories。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) A short twenty-minute nap boosts wakefulness while preventing post-nap ______.', answer: 'grogginess', para: 'E', explain: 'E 段原文：avoiding grogginess upon waking（preventing = avoiding）。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) During sleep, the glymphatic system washes away waste ______ built up during the day.', answer: 'proteins', para: 'F', explain: 'F 段原文：flush out metabolic waste proteins accumulated during waking hours。' }
      ],
      paraphrases: [
        ['inactive', 'temporarily paralyzed'],
        ['permanent keeping', 'durable long-term storage'],
        ['reduces ... capacity', 'drop in their ability'],
        ['washes away', 'flush out'],
        ['built up', 'accumulated']
      ]
    },
    {
      id: 'rd-4',
      level: 'Passage 4 · 难度 6.5–7.0',
      topic: '海洋生态与 3D 打印',
      title: 'Rebuilding Underwater Cities: Acoustics and 3D Printing on Coral Reefs',
      timeMins: 20,
      paragraphs: [
        { label: 'A', text: 'Although coral reefs cover less than one percent of the ocean floor, they shelter roughly a quarter of all known marine species. Rising sea temperatures, coastal runoff, and destructive fishing practices have severely bleached vast stretches of reef over the past three decades, turning vibrant underwater ecosystems into silent rubble fields.' },
        { label: 'B', text: 'Traditional reef restoration has relied on "coral gardening"—growing hardy coral fragments in underwater nurseries before gluing them by hand onto damaged rock. While effective at small scales, manual transplantation is labor-intensive and struggles to replace the complex three-dimensional crevices that juvenile fish require to hide from predators.' },
        { label: 'C', text: 'To rebuild structural complexity more efficiently, marine engineers at the University of Hong Kong and several Australian institutes have turned to terracotta 3D printing. Unlike ordinary concrete, which is highly alkaline and can repel settling larvae, baked clay tiles mimic the chemical neutrality and porous texture of natural calcium carbonate skeletons. Divers interlock these hexagonal tiles directly onto bare seabeds without heavy machinery.' },
        { label: 'D', text: 'Structure alone, however, is rarely sufficient if young marine organisms never locate the restored site. Biologists noticed that healthy reefs are surprisingly noisy environments filled with snapping shrimp and grunting fish, whereas degraded reefs fall eerily quiet. In a landmark experiment on the Great Barrier Reef, researchers placed underwater loudspeakers on dead coral patches to broadcast recordings of thriving reefs.' },
        { label: 'E', text: 'The technique, termed "acoustic enrichment," produced dramatic results within six weeks: twice as many young damselfish settled on speaker-equipped patches compared with silent control sites, and species diversity jumped by fifty percent. Crucially, the newly arrived fish remained even after the speakers were switched off, grazing away suffocating algae so baby corals could take root.' },
        { label: 'F', text: 'Scientists caution that neither clay tiles nor underwater audio can halt global ocean warming on their own. Without rapid cuts in greenhouse gas emissions, repeated marine heatwaves will continue to stress restored corals. Still, these interventions buy precious time by preserving biodiversity hotspots until global temperatures stabilize.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. Coral reefs occupy over a quarter of the Earth’s total seabed area.', answer: 'FALSE', para: 'A', explain: 'A 段：cover less than one percent of the ocean floor（覆盖不到 1%），1/4 是它们庇护的海洋物种比例，经典偷换概念陷阱！' },
        { id: 'q2', type: 'tfng', text: '2. Ordinary concrete is less suitable for coral larvae than baked clay because of its chemical properties.', answer: 'TRUE', para: 'C', explain: 'C 段：ordinary concrete, which is highly alkaline and can repel settling larvae, baked clay tiles mimic the chemical neutrality... 符合，选 TRUE。' },
        { id: 'q3', type: 'tfng', text: '3. Installing the 3D-printed hexagonal tiles requires specialized crane vessels.', answer: 'FALSE', para: 'C', explain: 'C 段末尾：Divers interlock these hexagonal tiles directly onto bare seabeds without heavy machinery。' },
        { id: 'q4', type: 'tfng', text: '4. The fish attracted by underwater loudspeakers immediately abandoned the patches once the audio stopped.', answer: 'FALSE', para: 'E', explain: 'E 段：the newly arrived fish remained even after the speakers were switched off。' },
        { id: 'q5', type: 'mcq', text: '5. Why did the arrival of young fish benefit baby corals in Paragraph E?', options: ['A. The fish carried coral larvae on their scales.', 'B. The fish ate harmful algae that otherwise smother corals.', 'C. The fish scared away all snapping shrimp.', 'D. The fish lowered the local water temperature.'], answer: 'B', para: 'E', explain: 'E 段末尾：grazing away suffocating algae so baby corals could take root。' },
        { id: 'q6', type: 'mcq', text: '6. What is the main warning given by scientists in Paragraph F?', options: ['A. Acoustic enrichment permanently damages fish hearing.', 'B. Clay tiles dissolve after six weeks in saltwater.', 'C. Restoration tools cannot substitute for cutting carbon emissions.', 'D. Coral gardening should be banned worldwide.'], answer: 'C', para: 'F', explain: 'F 段强调这些技术无法独自阻止变暖，仍需 rapid cuts in greenhouse gas emissions。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) Young fish depend on three-dimensional ______ in reefs to escape predators.', answer: 'crevices', para: 'B', explain: 'B 段末尾：complex three-dimensional crevices that juvenile fish require to hide from predators。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) Healthy reefs generate loud sounds from grunting fish and snapping ______.', answer: 'shrimp', para: 'D', explain: 'D 段原文：filled with snapping shrimp and grunting fish。' }
      ],
      paraphrases: [
        ['escape predators', 'hide from predators'],
        ['less suitable', 'can repel'],
        ['abandoned', 'remained（反义陷阱）'],
        ['ate harmful algae', 'grazing away suffocating algae'],
        ['substitute for', 'halt ... on their own']
      ]
    },
    {
      id: 'rd-5',
      level: 'Passage 5 · 难度 6.5',
      topic: '商业、远程办公与大作文素材',
      title: 'The Geography of Desk Work: Measuring the True Impact of Hybrid Offices',
      timeMins: 20,
      paragraphs: [
        { label: 'A', text: 'When millions of office employees abruptly shifted to working from spare bedrooms in 2020, many executives feared a collapse in output. Yet several large-scale empirical studies conducted over the subsequent four years painted a far more nuanced picture: the productivity effects of remote work depend heavily on whether work is fully remote or organized into a structured hybrid schedule.' },
        { label: 'B', text: 'In a prominent randomized trial involving over 1,600 engineers and marketing specialists at a major technology travel firm, half the staff worked from home two days a week while the control group commuted five days. After six months, performance reviews, lines of code written, and promotion rates were statistically identical between the two groups. However, resignation rates among hybrid employees dropped by a third, saving the company millions in recruitment and training expenses.' },
        { label: 'C', text: 'Fully remote arrangements, by contrast, revealed hidden friction. Analysis of internal messaging logs across global software firms showed that while employees communicated efficiently with their immediate teammates, cross-departmental ties weakened noticeably. Casual hallway exchanges—often dismissed as idle chatter—turned out to be a primary conduit for spontaneous problem-solving and transferring tacit skills to junior hires.' },
        { label: 'D', text: 'Urban economists have also tracked ripple effects outside corporate walls. Downtown business districts in London, New York, and Sydney saw weekday transit ridership stabilize at roughly seventy to eighty percent of pre-2020 norms. While central sandwich shops and dry cleaners struggled with thinner Monday and Friday crowds, suburban cafes and co-working hubs experienced brisk growth as spending redistributed closer to residential neighborhoods.' },
        { label: 'E', text: 'Managers increasingly recognize that simply mandating office attendance does not automatically restore collaboration if employees spend all day sitting in Zoom calls with colleagues in other cities. High-performing hybrid firms now designate shared "anchor days"—typically Tuesday through Thursday—specifically for brainstorming, code reviews, and mentoring, while protecting Mondays and Fridays for uninterrupted solo concentration.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. In the trial at the technology travel firm, hybrid employees wrote fewer lines of code than full-time office staff.', answer: 'FALSE', para: 'B', explain: 'B 段：lines of code written... were statistically identical（统计学上完全一致），并非更少。' },
        { id: 'q2', type: 'tfng', text: '2. Allowing two remote days per week significantly reduced staff turnover at that company.', answer: 'TRUE', para: 'B', explain: 'B 段：resignation rates among hybrid employees dropped by a third（辞职率下降三分之一，staff turnover = resignation rates）。' },
        { id: 'q3', type: 'tfng', text: '3. Under fully remote work, communication between different departments became weaker.', answer: 'TRUE', para: 'C', explain: 'C 段：cross-departmental ties weakened noticeably。' },
        { id: 'q4', type: 'tfng', text: '4. Suburban co-working spaces are more profitable than downtown skyscrapers.', answer: 'NOT GIVEN', para: 'D', explain: 'D 段提到郊区咖啡馆和共享办公增长，市中心小店承压，但没有比较两者的盈利绝对值。' },
        { id: 'q5', type: 'fill', text: '5. (ONE WORD ONLY) Lower resignation rates saved the firm substantial spending on hiring and ______.', answer: 'training', para: 'B', explain: 'B 段末尾：saving the company millions in recruitment and training expenses（hiring = recruitment）。' },
        { id: 'q6', type: 'fill', text: '6. (ONE WORD ONLY) Informal corridor conversations help pass unwritten ______ to new junior employees.', answer: 'skills', para: 'C', explain: 'C 段末尾：transferring tacit skills to junior hires（unwritten = tacit）。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) Leading hybrid companies now set common "______ days" so teams meet in person for mentoring and reviews.', answer: 'anchor', para: 'E', explain: 'E 段原文：designate shared "anchor days"。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) Mondays and Fridays are reserved for quiet individual ______.', answer: 'concentration', para: 'E', explain: 'E 段末尾：uninterrupted solo concentration（individual = solo）。' }
      ],
      paraphrases: [
        ['staff turnover', 'resignation rates'],
        ['hiring', 'recruitment'],
        ['informal corridor conversations', 'casual hallway exchanges'],
        ['unwritten', 'tacit'],
        ['individual', 'solo']
      ]
    },
    {
      id: 'rd-6',
      level: 'Passage 6 · 难度 6.5–7.0',
      topic: '航海史与人类学（经典剑雅题材）',
      title: 'Reading the Swells: Polynesian Wayfinding Without Instruments',
      timeMins: 20,
      paragraphs: [
        { label: 'A', text: 'Long before European ships carried magnetic compasses or sextants across the Atlantic, Polynesian voyagers routinely sailed double-hulled canoes across thousands of kilometers of open Pacific Ocean. For generations, Western historians assumed that the settlement of remote islands such as Hawaii and Easter Island must have resulted from accidental drifts caused by storms.' },
        { label: 'B', text: 'That skepticism was decisively challenged in 1976 when the Hokulea, a reconstructed traditional voyaging canoe, sailed over 4,000 kilometers from Hawaii to Tahiti without a single modern instrument, chart, or wristwatch. Guided by Micronesian master navigator Mau Piailug, the crew demonstrated that non-instrument navigation—known as wayfinding—was an exact, teachable body of empirical science.' },
        { label: 'C', text: 'At the heart of wayfinding lies a mental "star compass." Because stars rise and set at consistent points along the horizon throughout the year, a trained navigator memorizes more than 150 stars and uses their positions at twilight and dawn to hold a steady heading. During midday, when stars vanish, navigators track the arc of the sun and calibrate their course against prevailing trade winds.' },
        { label: 'D', text: 'When heavy cloud cover hides the sky completely, wayfinders shift attention downward to ocean swells. Unlike temporary surface ripples whipped up by local gusts, deep ocean swells travel consistently across vast distances from distant weather systems. By feeling the subtle pitching and rolling of the canoe hull through the soles of their feet, navigators maintain direction even in pitch darkness.' },
        { label: 'E', text: 'Locating a low-lying coral atoll still dozens of kilometers away requires reading biological and atmospheric clues. Seabirds such as terns and noddies fly out to fish at sunrise and return straight to land at dusk, effectively extending the detectable target zone of an island. Equally telling are greenish reflections cast onto the underside of clouds by shallow lagoons, and subtle cross-waves bounced back from unseen shorelines.' }
      ],
      questions: [
        { id: 'q1', type: 'tfng', text: '1. Early Western historians generally believed Polynesian settlers reached remote islands by deliberate planning.', answer: 'FALSE', para: 'A', explain: 'A 段：assumed that the settlement... must have resulted from accidental drifts（意外漂流），与 deliberate planning 相反。' },
        { id: 'q2', type: 'tfng', text: '2. The 1976 voyage of the Hokulea carried backup electronic charts in case of emergencies.', answer: 'FALSE', para: 'B', explain: 'B 段：without a single modern instrument, chart, or wristwatch。' },
        { id: 'q3', type: 'tfng', text: '3. Wayfinders learn the rising and setting positions of over one hundred and fifty stars.', answer: 'TRUE', para: 'C', explain: 'C 段：memorizes more than 150 stars。' },
        { id: 'q4', type: 'tfng', text: '4. Ocean swells are caused by sudden local gusts of wind near the canoe.', answer: 'FALSE', para: 'D', explain: 'D 段对比指出：Unlike temporary surface ripples whipped up by local gusts, deep ocean swells travel... from distant weather systems。' },
        { id: 'q5', type: 'fill', text: '5. (ONE WORD ONLY) Under overcast skies, navigators sense the motion of the hull through the bottoms of their ______.', answer: 'feet', para: 'D', explain: 'D 段原文：through the soles of their feet（bottoms = soles）。' },
        { id: 'q6', type: 'fill', text: '6. (ONE WORD ONLY) Certain ______ head out to sea in the morning and fly directly back toward land in the evening.', answer: 'seabirds', para: 'E', explain: 'E 段原文：Seabirds such as terns and noddies fly out to fish at sunrise and return straight to land at dusk。' },
        { id: 'q7', type: 'fill', text: '7. (ONE WORD ONLY) Shallow lagoons can create faint greenish ______ on the bottom of clouds above an island.', answer: 'reflections', para: 'E', explain: 'E 段原文：greenish reflections cast onto the underside of clouds by shallow lagoons。' },
        { id: 'q8', type: 'fill', text: '8. (ONE WORD ONLY) Waves reflected off hidden ______ also alert navigators that land is nearby.', answer: 'shorelines', para: 'E', explain: 'E 段末尾：bounced back from unseen shorelines（reflected off = bounced back from，hidden = unseen）。' }
      ],
      paraphrases: [
        ['deliberate planning', 'accidental drifts（反义）'],
        ['overcast skies', 'heavy cloud cover'],
        ['bottoms of their feet', 'soles of their feet'],
        ['reflected off', 'bounced back from'],
        ['hidden', 'unseen']
      ]
    }
  ];

  // =========================================================================
  // 2. LISTENING UNITS (Part 1 - Part 4 Full Audio-Driven Simulation)
  // =========================================================================
  const LISTENING_UNITS = [
    {
      id: 'ls-p1-housing',
      part: 'Part 1 · 生活表单填空',
      title: 'Unit 1 · 大学宿舍与校外租房咨询（经典自纠陷阱）',
      tip: '注意听数字、日期和“先说 A 再自己改口成 B”的雅思第一高频陷阱！每空限填 ONE WORD AND/OR A NUMBER。',
      script: [
        { spk: 'Advisor', text: 'Good morning, University Accommodation Office. How can I help you?' },
        { spk: 'Student', text: 'Hi! I am a third-year Computer Science student looking for a quiet studio near the engineering building for next semester.' },
        { spk: 'Advisor', text: 'Sure, let me take a few details first. Could I have your surname please?' },
        { spk: 'Student', text: 'Yes, it is Chen, and my preferred area is Maple Street. Oh, sorry—I checked the bus route last night and Oakwood Avenue is actually much closer. That is O-A-K-W-O-O-D.' },
        { spk: 'Advisor', text: 'Got it, Oakwood Avenue. And what is your maximum monthly budget? Most studios there cost around 950 pounds.' },
        { spk: 'Student', text: 'That is a bit steep for me. I was hoping for 820 pounds, including heating and water bills.' },
        { spk: 'Advisor', text: 'Okay, we do have a newly renovated flat at 815 pounds, though electricity is separate. You will also need to pay a refundable deposit of 450 pounds before moving in.' },
        { spk: 'Student', text: 'That sounds reasonable. Does it have secure bike storage? I cycle to my morning lectures.' },
        { spk: 'Advisor', text: 'Yes, there is a locked garage in the basement, plus a shared laundry room on the ground floor.' },
        { spk: 'Student', text: 'Great! Can I book a viewing this Tuesday afternoon?' },
        { spk: 'Advisor', text: 'Let me check... the current tenant is away until Wednesday evening, so the earliest viewing is Thursday at 2:30 p.m. Just bring your student card for verification.' }
      ],
      questions: [
        { id: 'lq1', type: 'fill', text: '1. Preferred street name: ______ Avenue', answer: 'Oakwood', explain: '经典改口陷阱：先说 Maple Street，随后改口并拼写 O-A-K-W-O-O-D。' },
        { id: 'lq2', type: 'fill', text: '2. Available renovated flat rent: £______ per month', answer: '815', explain: '干扰数字有 950（均价）和 820（学生预算），实际可租价格是 815。' },
        { id: 'lq3', type: 'fill', text: '3. Utility bill NOT included in rent: ______', answer: 'electricity', explain: '原文：though electricity is separate（电费另算）。' },
        { id: 'lq4', type: 'fill', text: '4. Refundable deposit required: £______', answer: '450', explain: '原文：refundable deposit of 450 pounds。' },
        { id: 'lq5', type: 'fill', text: '5. Ground floor facility: shared ______ room', answer: 'laundry', explain: '原文：shared laundry room on the ground floor。' },
        { id: 'lq6', type: 'fill', text: '6. Confirmed viewing day: ______ afternoon', answer: 'Thursday', explain: '干扰项 Tuesday（学生想约）、Wednesday（租客回来），最终确定 Thursday！' }
      ]
    },
    {
      id: 'ls-p1-gym',
      part: 'Part 1 · 会员办理填空',
      title: 'Unit 2 · 校园运动中心办卡与游泳课预约',
      tip: '重点抓时间、折扣条件和拼写细节（如 beginner、locker）。',
      script: [
        { spk: 'Receptionist', text: 'Hello, welcome to Riverside Sports Centre. Would you like to sign up for a student membership?' },
        { spk: 'Student', text: 'Yes please. I want to swim twice a week to relieve stress while preparing for my exams.' },
        { spk: 'Receptionist', text: 'Wonderful. Our full peak membership is 48 pounds a month, or if you only come before four in the afternoon, the off-peak plan is just 29 pounds.' },
        { spk: 'Student', text: 'I usually have labs in the morning, so off-peak works nicely on weekdays. I will take the 29-pound plan.' },
        { spk: 'Receptionist', text: 'Perfect. Every new member receives a free fitness assessment with a coach. Would you also like to join our Wednesday swimming workshop?' },
        { spk: 'Student', text: 'I can swim freestyle, but my breathing is terrible, so I should probably join the beginner group rather than advanced.' },
        { spk: 'Receptionist', text: 'No problem, I have put you down for the beginner session. Just remember to bring a one-pound coin for the changing room locker, and wear a swimming cap—goggles are optional.' },
        { spk: 'Student', text: 'Got it. And where is the main entrance if I walk from the library?' },
        { spk: 'Receptionist', text: 'Just walk past the tennis courts and look for the glass reception next to the cafe.' }
      ],
      questions: [
        { id: 'lq1', type: 'fill', text: '1. Monthly fee for chosen off-peak membership: £______', answer: '29', explain: '48 是高峰价，学生选了 29 镑非高峰卡。' },
        { id: 'lq2', type: 'fill', text: '2. Free service included for new members: fitness ______', answer: 'assessment', explain: '高频拼写陷阱词：assessment（两组双 s！）。' },
        { id: 'lq3', type: 'fill', text: '3. Selected swimming workshop level: ______', answer: 'beginner', explain: '高频拼写词：beginner（双 n！）。' },
        { id: 'lq4', type: 'fill', text: '4. One-pound coin needed to use a ______', answer: 'locker', explain: '原文：a one-pound coin for the changing room locker。' },
        { id: 'lq5', type: 'fill', text: '5. Compulsory item in the pool: swimming ______', answer: 'cap', explain: '原文：wear a swimming cap—goggles are optional（护目镜可选，泳帽必带）。' },
        { id: 'lq6', type: 'fill', text: '6. Glass reception is located next to the ______', answer: 'cafe', explain: '原文：glass reception next to the cafe。' }
      ]
    },
    {
      id: 'ls-p2-museum',
      part: 'Part 2 · 独白选择题',
      title: 'Unit 3 · 科技博物馆新展厅语音导览',
      tip: 'Part 2 单选题最爱把三个选项都念一遍，用“过去已经改了 / 即将开放 / 只限特定人”做排除！',
      script: [
        { spk: 'Guide', text: 'Welcome everyone to the City Science Pavilion! Before you explore on your own, let me highlight a few changes we made this season.' },
        { spk: 'Guide', text: 'First, many returning visitors ask about our classic steam engine hall. It used to sit right behind the ticket desk, but last month we relocated it to the East Wing so we could turn the central atrium into an interactive robotics arena.' },
        { spk: 'Guide', text: 'Second, if you are hoping to try the virtual reality Mars simulator, please note that we no longer sell paper tickets at the booth. Instead, you need to reserve a fifteen-minute slot through our free museum app—otherwise you may end up queuing for over an hour.' },
        { spk: 'Guide', text: 'At two o’clock, Dr. Patel will host a live demonstration on solar-powered drones in the courtyard. Originally it was scheduled for the rooftop terrace, but today’s strong wind forced us to move it to the sheltered courtyard.' },
        { spk: 'Guide', text: 'Finally, photography without flash is welcome in all permanent galleries, though video recording is prohibited inside the temporary quantum computing exhibition due to partner copyright rules.' }
      ],
      questions: [
        { id: 'lq1', type: 'mcq', text: '1. What is currently located in the central atrium?', options: ['A. The classic steam engine hall', 'B. An interactive robotics arena', 'C. The ticket desk'], answer: 'B', explain: '蒸汽机展厅已搬到东翼，中央大厅改成了 interactive robotics arena。' },
        { id: 'lq2', type: 'mcq', text: '2. How should visitors book the VR Mars simulator?', options: ['A. Buy a paper ticket at the booth', 'B. Wait in the regular queue', 'C. Reserve a time slot on the museum app'], answer: 'C', explain: 'no longer sell paper tickets → reserve a 15-minute slot through our free museum app。' },
        { id: 'lq3', type: 'mcq', text: '3. Why was the drone demonstration moved to the courtyard?', options: ['A. Too many visitors signed up', 'B. Strong winds affected the rooftop', 'C. The rooftop terrace is under repair'], answer: 'B', explain: '原文：today’s strong wind forced us to move it to the sheltered courtyard。' },
        { id: 'lq4', type: 'mcq', text: '4. What restriction applies inside the quantum computing exhibition?', options: ['A. No video recording is allowed', 'B. Visitors must turn off mobile phones', 'C. No photography of any kind is permitted'], answer: 'A', explain: '原文：video recording is prohibited inside the temporary quantum computing exhibition。' }
      ]
    },
    {
      id: 'ls-p3-csproject',
      part: 'Part 3 · 学术讨论选择题',
      title: 'Unit 4 · CS 本科生与导师讨论毕业项目开题',
      tip: 'Part 3 考两人“最终达成一致的决定”以及双方态度（agree / doubt / surprised），切忌听到第一个提议就选！',
      script: [
        { spk: 'Tutor', text: 'Hi Liam, thanks for sending over your draft proposal on predicting campus bus delays using machine learning. Let’s look at your data collection plan.' },
        { spk: 'Student', text: 'Sure! I originally thought about scraping public traffic cameras, but then I realized the privacy approval would take months. So I asked the transport office and they agreed to share two years of anonymized GPS logs.' },
        { spk: 'Tutor', text: 'That was a very smart pivot—clean GPS logs will save you weeks of preprocessing. What about your model choice? You listed both a deep neural network and a gradient-boosted tree.' },
        { spk: 'Student', text: 'Everyone in my lab is using deep learning, so I assumed that would impress the examiners more.' },
        { spk: 'Tutor', text: 'Actually, on tabular timing data like bus schedules, tree-based models often outperform deep networks and are much easier to explain in your final report. Why not use the boosted tree as your primary model and keep a simple linear baseline for comparison?' },
        { spk: 'Student', text: 'Good point! That also cuts down my GPU training time dramatically. One more thing—I am worried my literature review section is too short.' },
        { spk: 'Tutor', text: 'The length is fine, Liam. What is missing is a critical comparison: right now you summarize each paper separately instead of grouping them by methodology.' }
      ],
      questions: [
        { id: 'lq1', type: 'mcq', text: '1. Why did Liam decide NOT to use public traffic cameras?', options: ['A. The video quality was too poor.', 'B. Getting privacy permission would take too long.', 'C. The transport office refused to cooperate.'], answer: 'B', explain: '原文：privacy approval would take months。' },
        { id: 'lq2', type: 'mcq', text: '2. Why does the tutor recommend a gradient-boosted tree as the main model?', options: ['A. It is currently more fashionable in the lab.', 'B. It performs strongly on tabular data and is easier to interpret.', 'C. It does not require any baseline comparison.'], answer: 'B', explain: '原文：on tabular timing data... outperform deep networks and are much easier to explain。' },
        { id: 'lq3', type: 'mcq', text: '3. What does the tutor advise Liam to improve in his literature review?', options: ['A. Double the total word count.', 'B. Remove older papers from before 2020.', 'C. Group and compare studies by their research methods.'], answer: 'C', explain: '原文：length is fine... missing is a critical comparison... grouping them by methodology。' }
      ]
    },
    {
      id: 'ls-p4-farming',
      part: 'Part 4 · 学术讲座填空',
      title: 'Unit 5 · 学术讲座：垂直农场（Vertical Farming）的机遇与瓶颈',
      tip: 'Part 4 全程不间断！听之前先根据空前后语法判断词性（名词单复数/形容词），紧跟转折词（however / furthermore）。每空限 ONE WORD ONLY。',
      script: [
        { spk: 'Lecturer', text: 'In today’s environmental engineering lecture, we will examine vertical farming—the practice of cultivating crops in vertically stacked layers inside controlled indoor warehouses.' },
        { spk: 'Lecturer', text: 'One major ecological advantage is water conservation. Instead of spraying open fields where much moisture evaporates, indoor farms circulate nutrient-rich mist directly onto plant roots—a method called aeroponics—reducing water usage by up to ninety-five percent.' },
        { spk: 'Lecturer', text: 'Because the growing environment is completely sealed from outdoor insects, vertical farms eliminate the need for chemical pesticides. Moreover, locating farms inside unused city buildings drastically shortens transportation distances, meaning leafy greens reach local supermarkets within hours of harvest.' },
        { spk: 'Lecturer', text: 'However, vertical agriculture faces one stubborn economic barrier: electricity. Natural sunlight is free, whereas indoor towers rely on artificial LED lighting running sixteen hours a day. Until renewable energy becomes cheaper, high power bills make it unprofitable to grow calorie-dense staple crops such as wheat or rice.' },
        { spk: 'Lecturer', text: 'Consequently, commercial operators currently focus on fast-growing herbs and salad greens, while engineers experiment with automated sensors to tune light spectrums and cut wasted heat.' }
      ],
      questions: [
        { id: 'lq1', type: 'fill', text: '1. Crops are grown in stacked indoor ______.', answer: 'layers', explain: '原文：vertically stacked layers（注意复数 s！）。' },
        { id: 'lq2', type: 'fill', text: '2. Aeroponics sprays nutrient mist directly onto plant ______.', answer: 'roots', explain: '原文：directly onto plant roots（注意复数 s！）。' },
        { id: 'lq3', type: 'fill', text: '3. Sealed rooms remove the need for chemical ______.', answer: 'pesticides', explain: '原文：eliminate the need for chemical pesticides（remove = eliminate）。' },
        { id: 'lq4', type: 'fill', text: '4. City warehouses significantly cut ______ distances to supermarkets.', answer: 'transportation', explain: '原文：drastically shortens transportation distances（cut = shortens）。' },
        { id: 'lq5', type: 'fill', text: '5. High electricity costs make staple crops like ______ or rice unprofitable.', answer: 'wheat', explain: '原文：staple crops such as wheat or rice。' },
        { id: 'lq6', type: 'fill', text: '6. Engineers use automated ______ to optimize light spectrums and reduce heat.', answer: 'sensors', explain: '原文：automated sensors to tune light spectrums。' }
      ]
    },
    {
      id: 'ls-p4-aihealth',
      part: 'Part 4 · 学术讲座填空',
      title: 'Unit 6 · 学术讲座：人工智能辅助医学影像诊断（CS 交叉高频）',
      tip: '注意高频学术拼写：diagnosis, radiation, bias, regulations。每空限 ONE WORD ONLY。',
      script: [
        { spk: 'Lecturer', text: 'Today we turn to medical informatics, specifically how deep-learning algorithms assist radiologists in interpreting hospital scans.' },
        { spk: 'Lecturer', text: 'In many regions, hospitals face an acute shortage of specialist doctors while the volume of MRI and CT images grows every year. Trained on hundreds of thousands of labeled scans, computer vision tools can flag tiny lung nodules or retinal damage in seconds, helping clinicians prioritize urgent patients.' },
        { spk: 'Lecturer', text: 'Crucially, clinical trials show the strongest accuracy when software works alongside human doctors rather than replacing them. Algorithms rarely suffer from fatigue during late-night shifts, whereas physicians excel at integrating a patient’s full medical history and subtle symptoms.' },
        { spk: 'Lecturer', text: 'Still, deploying medical AI safely requires overcoming data bias. If a model is trained predominantly on scans from one demographic group or a single brand of scanner, its reliability can drop sharply in rural clinics using older equipment.' },
        { spk: 'Lecturer', text: 'Finally, hospital administrators must comply with strict national regulations governing patient privacy before linking clinical databases to external cloud servers.' }
      ],
      questions: [
        { id: 'lq1', type: 'fill', text: '1. Many hospitals suffer from a severe ______ of specialist doctors.', answer: 'shortage', explain: '原文：acute shortage of specialist doctors（severe = acute）。' },
        { id: 'lq2', type: 'fill', text: '2. Computer vision helps doctors identify urgent ______ faster.', answer: 'patients', explain: '原文：helping clinicians prioritize urgent patients。' },
        { id: 'lq3', type: 'fill', text: '3. Unlike human doctors on night shifts, algorithms do not experience ______.', answer: 'fatigue', explain: '原文：rarely suffer from fatigue during late-night shifts。' },
        { id: 'lq4', type: 'fill', text: '4. Poorly balanced training datasets can introduce dangerous data ______.', answer: 'bias', explain: '原文：overcoming data bias。' },
        { id: 'lq5', type: 'fill', text: '5. Accuracy may fall in rural clinics that operate older ______.', answer: 'equipment', explain: '原文：using older equipment（不可数，不加 s！）。' },
        { id: 'lq6', type: 'fill', text: '6. Hospitals must follow strict privacy ______ before using external cloud servers.', answer: 'regulations', explain: '原文：comply with strict national regulations（follow = comply with）。' }
      ]
    }
  ];

  // =========================================================================
  // 3. CORE PARAPHRASE & HIGH-FREQUENCY VOCABULARY DECKS (120 Cards)
  // =========================================================================
  const VOCAB_DECKS = [
    {
      id: 'vd-trends',
      title: '词包 1 · 趋势与变化（阅读 + 小作文双杀 · 20 词）',
      cards: [
        { word: 'surge', pos: 'v./n.', zh: '激增、猛涨', syn: 'soar / jump sharply / escalate', ex: 'Online enrollment surged by 40% over five years.' },
        { word: 'plummet', pos: 'v.', zh: '骤降、暴跌', syn: 'plunge / drop dramatically / slump', ex: 'Commuter numbers plummeted during the winter storm.' },
        { word: 'fluctuate', pos: 'v.', zh: '波动、起伏', syn: 'vary irregularly / oscillate', ex: 'Solar power output fluctuates depending on cloud cover.' },
        { word: 'plateau', pos: 'v./n.', zh: '趋于平稳、平台期', syn: 'level off / stabilize / remain static', ex: 'After rising rapidly, smartphone sales plateaued in 2022.' },
        { word: 'gradual', pos: 'adj.', zh: '逐渐的、缓和的', syn: 'steady / progressive / incremental', ex: 'There was a gradual decline in paper newspaper sales.' },
        { word: 'abrupt', pos: 'adj.', zh: '突然的、急剧的', syn: 'sudden / sharp / steep', ex: 'The report noted an abrupt shift toward remote jobs.' },
        { word: 'marginal', pos: 'adj.', zh: '微小的、边缘的', syn: 'slight / minimal / negligible', ex: 'The software update produced only a marginal gain in speed.' },
        { word: 'substantial', pos: 'adj.', zh: '大量的、可观的', syn: 'considerable / significant / sizable', ex: 'The university made a substantial investment in AI labs.' },
        { word: 'account for', pos: 'phr.', zh: '占（比例）；解释', syn: 'make up / represent / constitute', ex: 'Renewable sources now account for 35% of total output.' },
        { word: 'overtake', pos: 'v.', zh: '超过、赶上', syn: 'surpass / exceed / outstrip', ex: 'Electric cars are expected to overtake petrol models.' },
        { word: 'decline', pos: 'v./n.', zh: '下降；衰退；婉拒', syn: 'decrease / fall / deteriorate', ex: 'Bee populations have declined steadily since 1990.' },
        { word: 'escalate', pos: 'v.', zh: '升级、加剧', syn: 'intensify / mount / rise rapidly', ex: 'Construction costs escalated due to supply shortages.' },
        { word: 'peak', pos: 'v./n.', zh: '达到顶峰', syn: 'reach a maximum / culminate', ex: 'Electricity demand peaks between 6 p.m. and 9 p.m.' },
        { word: 'proportion', pos: 'n.', zh: '比例、份额', syn: 'percentage / share / fraction', ex: 'A growing proportion of CS graduates apply overseas.' },
        { word: 'persistent', pos: 'adj.', zh: '持续的、顽固的', syn: 'ongoing / chronic / sustained', ex: 'Traffic congestion remains a persistent urban issue.' },
        { word: 'volatile', pos: 'adj.', zh: '易变的、不稳定的', syn: 'unstable / unpredictable / changeable', ex: 'Climate volatility complicates coastal engineering.' },
        { word: 'outweigh', pos: 'v.', zh: '超过、重于（大作文高频）', syn: 'exceed / be greater than', ex: 'The long-term savings outweigh the initial costs.' },
        { word: 'shrink', pos: 'v.', zh: '缩小、萎缩', syn: 'contract / diminish / dwindle', ex: 'Glaciers have shrunk dramatically over three decades.' },
        { word: 'double', pos: 'v.', zh: '翻倍', syn: 'increase twofold / multiply by two', ex: 'The number of applicants doubled within four years.' },
        { word: 'moderate', pos: 'adj.', zh: '适度的、温和的', syn: 'modest / reasonable / mild', ex: 'The city experienced only moderate rainfall in April.' }
      ]
    },
    {
      id: 'vd-cause',
      title: '词包 2 · 因果、阻止与联系（阅读核心逻辑 · 20 词）',
      cards: [
        { word: 'trigger', pos: 'v./n.', zh: '引发、触发', syn: 'spark / prompt / set off', ex: 'Heatwaves can trigger widespread coral bleaching.' },
        { word: 'consequence', pos: 'n.', zh: '后果、结果', syn: 'outcome / repercussion / aftermath', ex: 'Sleep deprivation has serious academic consequences.' },
        { word: 'hinder', pos: 'v.', zh: '阻碍、妨碍', syn: 'impede / obstruct / hamper', ex: 'Separate budgets often hinder cross-department work.' },
        { word: 'mitigate', pos: 'v.', zh: '缓解、减轻', syn: 'alleviate / ease / lessen', ex: 'Pocket parks help mitigate extreme summer heat.' },
        { word: 'correlate', pos: 'v.', zh: '相关联', syn: 'link / associate / correspond', ex: 'Regular review correlates strongly with higher band scores.' },
        { word: 'attribute to', pos: 'phr.', zh: '归因于', syn: 'ascribe to / credit to / stem from', ex: 'Researchers attributed the error to biased training data.' },
        { word: 'stem from', pos: 'phr.', zh: '源于、由…造成', syn: 'arise from / originate in / result from', ex: 'Procrastination often stems from fear of huge tasks.' },
        { word: 'deter', pos: 'v.', zh: '威慑、阻止', syn: 'discourage / prevent / inhibit', ex: 'High fees may deter students from joining the club.' },
        { word: 'foster', pos: 'v.', zh: '促进、培养', syn: 'encourage / promote / cultivate', ex: 'Shared office days foster informal mentoring.' },
        { word: 'exacerbate', pos: 'v.', zh: '使恶化、加剧', syn: 'worsen / aggravate / compound', ex: 'Concrete roads exacerbate urban flash flooding.' },
        { word: 'eradicate', pos: 'v.', zh: '根除、消除', syn: 'eliminate / wipe out / remove completely', ex: 'Sealed farms eradicate the need for pesticides.' },
        { word: 'catalyst', pos: 'n.', zh: '催化剂、促成因素', syn: 'driver / stimulus / spark', ex: 'Remote tools acted as a catalyst for flexible work.' },
        { word: 'inevitable', pos: 'adj.', zh: '不可避免的', syn: 'unavoidable / inescapable / certain', ex: 'Some degree of automation is inevitable in industry.' },
        { word: 'underlying', pos: 'adj.', zh: '潜在的、根本的', syn: 'fundamental / root / basic', ex: 'We must tackle the underlying causes of pollution.' },
        { word: 'disrupt', pos: 'v.', zh: '打断、扰乱', syn: 'disturb / interrupt / upset', ex: 'Late afternoon naps can disrupt nighttime sleep.' },
        { word: 'curb', pos: 'v.', zh: '抑制、控制', syn: 'restrain / limit / check', ex: 'Congestion charges help curb peak-hour traffic.' },
        { word: 'yield', pos: 'v.', zh: '产生（结果/收益）', syn: 'produce / generate / deliver', ex: 'The six-month trial yielded encouraging results.' },
        { word: 'offset', pos: 'v.', zh: '抵消、弥补', syn: 'counterbalance / compensate for', ex: 'Lower turnover offset the cost of home equipment.' },
        { word: 'prerequisite', pos: 'n.', zh: '先决条件、前提', syn: 'requirement / precondition / essential', ex: 'A 6.5 IELTS band is a prerequisite for many CS offers.' },
        { word: 'reinforce', pos: 'v.', zh: '加强、巩固', syn: 'strengthen / bolster / solidify', ex: 'Nightly brain replay reinforces new memories.' }
      ]
    },
    {
      id: 'vd-tech',
      title: '词包 3 · 科技、AI 与工程（CS 写作/阅读王牌 · 20 词）',
      cards: [
        { word: 'obsolete', pos: 'adj.', zh: '过时的、淘汰的', syn: 'outdated / archaic / superseded', ex: 'Punch cards became obsolete with electronic memory.' },
        { word: 'ubiquitous', pos: 'adj.', zh: '无处不在的', syn: 'omnipresent / pervasive / everywhere', ex: 'Algorithms have become ubiquitous in daily decisions.' },
        { word: 'autonomous', pos: 'adj.', zh: '自主的、自动的', syn: 'self-governing / automated / independent', ex: 'Autonomous sensors adjust indoor lighting automatically.' },
        { word: 'opacity', pos: 'n.', zh: '不透明性（黑箱）', syn: 'lack of transparency / obscurity', ex: 'The opacity of deep models complicates safety audits.' },
        { word: 'simulate', pos: 'v.', zh: '模拟、仿真', syn: 'imitate / replicate / model', ex: 'A universal machine can simulate any computing device.' },
        { word: 'feasibility', pos: 'n.', zh: '可行性', syn: 'viability / practicality / workability', ex: 'Engineers tested the feasibility of 3D-printed reef tiles.' },
        { word: 'prototype', pos: 'n.', zh: '原型、样机', syn: 'early model / trial version', ex: 'The lab built a working prototype in six weeks.' },
        { word: 'scalable', pos: 'adj.', zh: '可扩展的', syn: 'expandable / adaptable to growth', ex: 'Manual coral gardening is effective but not easily scalable.' },
        { word: 'efficiency', pos: 'n.', zh: '效率', syn: 'productivity / effectiveness', ex: 'Modern engineers prioritize computational efficiency.' },
        { word: 'deploy', pos: 'v.', zh: '部署、投入使用', syn: 'implement / roll out / utilize', ex: 'Hospitals must test bias before deploying AI tools.' },
        { word: 'calibrate', pos: 'v.', zh: '校准、微调', syn: 'adjust / fine-tune / align', ex: 'Navigators calibrated their heading against trade winds.' },
        { word: 'empirical', pos: 'adj.', zh: '实证的、基于实验的', syn: 'experimental / observed / evidence-based', ex: 'Empirical studies show hybrid work reduces resignations.' },
        { word: 'synthetic', pos: 'adj.', zh: '合成的、人造的', syn: 'artificial / man-made / manufactured', ex: 'Synthetic materials often degrade slowly in oceans.' },
        { word: 'infrastructure', pos: 'n.', zh: '基础设施', syn: 'basic systems / public facilities', ex: 'Green infrastructure lowers urban flood risks.' },
        { word: 'retrofit', pos: 'v.', zh: '改造、加装（旧设施）', syn: 'upgrade / modernize / adapt', ex: 'Retrofitting narrow historic streets is costly.' },
        { word: 'diagnostic', pos: 'adj.', zh: '诊断的', syn: 'analytical / evaluative', ex: 'AI tools improve diagnostic speed in radiology.' },
        { word: 'precision', pos: 'n.', zh: '精确度', syn: 'accuracy / exactness', ex: 'Laser sensors measure distance with high precision.' },
        { word: 'innovation', pos: 'n.', zh: '创新', syn: 'breakthrough / advancement / novelty', ex: 'Technical innovation rarely solves social issues alone.' },
        { word: 'vulnerable', pos: 'adj.', zh: '脆弱的、易受攻击的', syn: 'susceptible / exposed / at risk', ex: 'Unencrypted databases are vulnerable to cyberattacks.' },
        { word: 'intervene', pos: 'v.', zh: '干预、介入', syn: 'step in / mediate / interfere', ex: 'Regulators intervened to protect patient privacy.' }
      ]
    },
    {
      id: 'vd-env',
      title: '词包 4 · 环境、生态与城市（雅思第一高频话题 · 20 词）',
      cards: [
        { word: 'biodiversity', pos: 'n.', zh: '生物多样性', syn: 'variety of species / ecological richness', ex: 'Coral reefs serve as crucial biodiversity hotspots.' },
        { word: 'contamination', pos: 'n.', zh: '污染、玷污', syn: 'pollution / impurity / poisoning', ex: 'Industrial runoff causes severe river contamination.' },
        { word: 'sustainable', pos: 'adj.', zh: '可持续的', syn: 'eco-friendly / viable long-term', ex: 'Cities need sustainable public transit networks.' },
        { word: 'conservation', pos: 'n.', zh: '保护、节约', syn: 'preservation / protection / saving', ex: 'Water conservation is a key strength of indoor farms.' },
        { word: 'habitat', pos: 'n.', zh: '栖息地', syn: 'natural environment / ecosystem', ex: 'Restored wetlands provide habitats for migrating birds.' },
        { word: 'endangered', pos: 'adj.', zh: '濒危的', syn: 'threatened / at risk of extinction', ex: 'Strict fishing bans protect endangered marine turtles.' },
        { word: 'emission', pos: 'n.', zh: '排放（气体）', syn: 'discharge / release / exhaust', ex: 'Cutting carbon emissions remains essential.' },
        { word: 'impermeable', pos: 'adj.', zh: '不透水的', syn: 'sealed / waterproof / impenetrable', ex: 'Impermeable asphalt prevents rain from soaking in.' },
        { word: 'vegetation', pos: 'n.', zh: '植被、植物', syn: 'plants / greenery / flora', ex: 'Layered vegetation cools street air effectively.' },
        { word: 'degraded', pos: 'adj.', zh: '退化的、受损的', syn: 'damaged / deteriorated / ruined', ex: 'Degraded coral reefs become unusually silent.' },
        { word: 'renewable', pos: 'adj.', zh: '可再生的', syn: 'replenishable / clean / sustainable', ex: 'Cheaper renewable power will aid vertical farming.' },
        { word: 'deplete', pos: 'v.', zh: '耗尽、消耗', syn: 'exhaust / drain / use up', ex: 'Overfishing can quickly deplete coastal fish stocks.' },
        { word: 'resilience', pos: 'n.', zh: '韧性、恢复力', syn: 'adaptability / durability / toughness', ex: 'Green design strengthens urban climate resilience.' },
        { word: 'municipal', pos: 'adj.', zh: '市政的、城市的', syn: 'city-level / civic / urban', ex: 'Municipal governments offer rooftop garden incentives.' },
        { word: 'adjacent', pos: 'adj.', zh: '相邻的、毗邻的', syn: 'nearby / neighboring / next to', ex: 'Parks stay cooler than adjacent concrete blocks.' },
        { word: 'scarce', pos: 'adj.', zh: '稀缺的、不足的', syn: 'limited / rare / in short supply', ex: 'Fresh water is increasingly scarce in arid zones.' },
        { word: 'thriving', pos: 'adj.', zh: '繁荣的、茂盛的', syn: 'flourishing / prosperous / healthy', ex: 'Speakers played sounds recorded on thriving reefs.' },
        { word: 'evaporate', pos: 'v.', zh: '蒸发；消失', syn: 'vaporize / dry up / vanish', ex: 'Open-field irrigation loses water as moisture evaporates.' },
        { word: 'runoff', pos: 'n.', zh: '地表径流', syn: 'stormwater flow / drainage', ex: 'Rain gardens slow down storm runoff naturally.' },
        { word: 'sediment', pos: 'n.', zh: '沉积物', syn: 'deposit / silt / residue', ex: 'Coastal construction increases mud and sediment in bays.' }
      ]
    },
    {
      id: 'vd-society',
      title: '词包 5 · 教育、职场与社会（大作文 + 口语高频 · 20 词）',
      cards: [
        { word: 'curriculum', pos: 'n.', zh: '课程体系', syn: 'syllabus / course of study', ex: 'Universities are adding AI ethics to the CS curriculum.' },
        { word: 'collaborate', pos: 'v.', zh: '合作、协作', syn: 'cooperate / team up / work together', ex: 'Engineers collaborate closely during code reviews.' },
        { word: 'turnover', pos: 'n.', zh: '人员流动率；营业额', syn: 'resignation rate / attrition', ex: 'Hybrid schedules reduced employee turnover by a third.' },
        { word: 'commute', pos: 'v./n.', zh: '通勤', syn: 'travel to work / daily journey', ex: 'Working from home eliminates a two-hour daily commute.' },
        { word: 'demographic', pos: 'n./adj.', zh: '人口统计群体', syn: 'population group / age bracket', ex: 'Medical models must cover diverse demographic groups.' },
        { word: 'mentoring', pos: 'n.', zh: '指导、传帮带', syn: 'coaching / guidance / supervision', ex: 'Junior hires benefit greatly from in-person mentoring.' },
        { word: 'incentive', pos: 'n.', zh: '激励、奖励机制', syn: 'motivation / inducement / reward', ex: 'Tax incentives encourage green building upgrades.' },
        { word: 'allocate', pos: 'v.', zh: '分配（资金/时间）', syn: 'distribute / assign / earmark', ex: 'Governments should allocate more funds to subways.' },
        { word: 'mandatory', pos: 'adj.', zh: '强制的、必修的', syn: 'compulsory / obligatory / required', ex: 'A swimming cap is mandatory in the campus pool.' },
        { word: 'well-being', pos: 'n.', zh: '幸福感、身心健康', syn: 'welfare / health / quality of life', ex: 'Flexible hours significantly improve employee well-being.' },
        { word: 'disparity', pos: 'n.', zh: '差距、不平等', syn: 'gap / inequality / imbalance', ex: 'Digital tools can narrow educational disparities.' },
        { word: 'adolescent', pos: 'n./adj.', zh: '青少年', syn: 'teenager / youth / juvenile', ex: 'Late screen use harms adolescent sleep cycles.' },
        { word: 'prestigious', pos: 'adj.', zh: '有声望的、顶尖的', syn: 'renowned / esteemed / elite', ex: 'Many CS students aim for prestigious QS100 universities.' },
        { word: 'workload', pos: 'n.', zh: '工作量、课业负担', syn: 'amount of work / burden', ex: 'Break a heavy workload into two-minute starter steps.' },
        { word: 'spontaneous', pos: 'adj.', zh: '自发的、即兴的', syn: 'unplanned / impulsive / natural', ex: 'Hallway chats spark spontaneous problem-solving.' },
        { word: 'productivity', pos: 'n.', zh: '生产力、效率', syn: 'output / efficiency', ex: 'Short naps can restore afternoon productivity.' },
        { word: 'affluent', pos: 'adj.', zh: '富裕的', syn: 'wealthy / prosperous / well-off', ex: 'Consumer waste tends to be higher in affluent cities.' },
        { word: 'subsidize', pos: 'v.', zh: '补贴、资助', syn: 'fund / finance / support financially', ex: 'Cities should subsidize clean electric buses.' },
        { word: 'consensus', pos: 'n.', zh: '共识、一致意见', syn: 'agreement / harmony / accord', ex: 'There is broad scientific consensus on sleep’s value.' },
        { word: 'retain', pos: 'v.', zh: '保留、留住（人才/记忆）', syn: 'keep / preserve / hold onto', ex: 'Good companies retain talent through fair work balance.' }
      ]
    },
    {
      id: 'vd-academic',
      title: '词包 6 · 评价、态度与核心动词（T/F/NG 破题关键 · 20 词）',
      cards: [
        { word: 'pivotal', pos: 'adj.', zh: '关键的、核心的', syn: 'crucial / vital / decisive', ex: 'Jacquard’s loom was a pivotal step in automation.' },
        { word: 'skepticism', pos: 'n.', zh: '怀疑态度', syn: 'doubt / disbelief / cynicism', ex: 'Early skepticism was overturned by the 1976 voyage.' },
        { word: 'refute', pos: 'v.', zh: '反驳、驳斥', syn: 'disprove / challenge / contradict', ex: 'New data refuted the claim that sleep is passive.' },
        { word: 'advocate', pos: 'v./n.', zh: '提倡、拥护者', syn: 'champion / support / endorse', ex: 'Planners advocate distributed pocket parks.' },
        { word: 'scrutinize', pos: 'v.', zh: '仔细审查', syn: 'examine closely / inspect / analyze', ex: 'Auditors scrutinize algorithms for hidden bias.' },
        { word: 'nuanced', pos: 'adj.', zh: '细致的、有层次的', syn: 'subtle / complex / balanced', ex: 'Recent trials revealed a nuanced picture of remote work.' },
        { word: 'predominant', pos: 'adj.', zh: '占主导的、主要的', syn: 'main / primary / dominant', ex: 'Deep NREM is predominant in the first half of sleep.' },
        { word: 'overturn', pos: 'v.', zh: '推翻（旧观点）', syn: 'reverse / disprove / invalidate', ex: 'Brain imaging overturned decades-old assumptions.' },
        { word: 'drawback', pos: 'n.', zh: '缺点、弊端', syn: 'disadvantage / downside / flaw', ex: 'A major drawback of indoor farms is high power bills.' },
        { word: 'merit', pos: 'n.', zh: '优点、价值', syn: 'advantage / benefit / worth', ex: 'Both online and classroom learning have clear merits.' },
        { word: 'apparent', pos: 'adj.', zh: '明显的、表面上的', syn: 'evident / obvious / clear', ex: 'The cooling benefit was immediately apparent in data.' },
        { word: 'invariably', pos: 'adv.', zh: '总是、一贯地（注意绝对词）', syn: 'always / consistently / without exception', ex: 'Be cautious when T/F/NG items use words like invariably.' },
        { word: 'seldom', pos: 'adv.', zh: '很少、几乎不', syn: 'rarely / hardly ever / scarcely', ex: 'Structure alone is seldom enough to revive dead reefs.' },
        { word: 'comprehensive', pos: 'adj.', zh: '全面的、综合的', syn: 'thorough / complete / extensive', ex: 'A comprehensive plan covers all four IELTS skills.' },
        { word: 'viable', pos: 'adj.', zh: '可行的、能存活的', syn: 'feasible / practical / workable', ex: 'Hybrid work proved to be a viable long-term model.' },
        { word: 'caution', pos: 'v./n.', zh: '警告、提醒注意', syn: 'warn / advise carefully', ex: 'Scientists caution that tiles alone cannot stop warming.' },
        { word: 'demonstrate', pos: 'v.', zh: '证明、展示', syn: 'show / reveal / illustrate', ex: 'Field studies demonstrate measurable cooling effects.' },
        { word: 'arbitrary', pos: 'adj.', zh: '随意的、武断的', syn: 'random / subjective / unreasoned', ex: 'Grading rubrics prevent arbitrary scoring decisions.' },
        { word: 'compelling', pos: 'adj.', zh: '有说服力的', syn: 'convincing / persuasive / strong', ex: 'The Hokulea voyage offered compelling empirical proof.' },
        { word: 'ambiguous', pos: 'adj.', zh: '含糊的、有歧义的', syn: 'unclear / vague / uncertain', ex: 'Avoid ambiguous pronouns in IELTS Writing Task 2.' }
      ]
    }
  ];

  // =========================================================================
  // 4. WRITING ACADEMY (Band 7.0 Model Essays + Breakdown + Sentence Upgrades)
  // =========================================================================
  const WRITING_LESSONS = [
    {
      id: 'wr-t2-ai',
      type: 'Task 2 · 科技与教育',
      mins: 40,
      minWords: 250,
      title: '1. AI 与在线平台会取代大学老师吗？（CS 必背母题）',
      prompt: 'Some people believe that artificial intelligence and online platforms will eventually replace human teachers in universities. To what extent do you agree or disagree?',
      outline: '四段式 6.5–7.0 黄金结构：\n• 开头段：改写题目 + 明确立场（AI 是高效助手，但无法完全取代人类教师）。\n• 主体段 1：承认 AI 在即时答疑、个性化练习上的优势 + 具体举例。\n• 主体段 2：论证人类教师在启发科研思维、提供情感支持与伦理引导上不可替代。\n• 结尾段：总结人机协作（human-AI collaboration）才是高等教育未来。',
      modelEssay: [
        { para: '开头段（44 词）', en: 'With the rapid expansion of artificial intelligence and digital learning platforms, some argue that university lecturers will eventually become obsolete. While I acknowledge that automated tools dramatically improve access to information, I firmly disagree that technology can fully replace human educators.', cn: '亮点：obsolete（过时）、acknowledge（让步承认）、firmly disagree（立场极清晰，回应 To what extent）。' },
        { para: '主体段 1（86 词）', en: 'Admittedly, AI-driven platforms offer undeniable advantages in delivering standardized knowledge. Unlike a professor managing hundreds of students in a lecture hall, an intelligent tutoring system can analyze each learner’s mistakes instantly and generate tailored practice exercises around the clock. For instance, computer science students frequently use coding assistants to debug syntax errors within seconds, freeing up valuable study time. As a result, routine instruction and basic grading can indeed be handled more efficiently by software than by human staff.', cn: '亮点：Admittedly 精准让步；tailored practice exercises（量身定制练习）；CS 学生直接用自己最熟的 coding assistants 举例，真实自然！' },
        { para: '主体段 2（96 词）', en: 'Nevertheless, higher education involves far more than transmitting facts, and human lecturers play an irreplaceable role in cultivating critical thinking and research creativity. In seminar discussions and laboratory supervision, experienced mentors challenge weak assumptions, model scientific curiosity, and adapt their explanations when they sense confusion in a student’s tone. Equally important is emotional encouragement: when undergraduates struggle with demanding projects or career uncertainty, empathy and personal advice from a respected teacher provide motivation that no algorithm can genuinely replicate.', cn: '亮点：Nevertheless 强转折；irreplaceable role、cultivating critical thinking、sense confusion、genuinely replicate，全都是 7.0 高分地道搭配。' },
        { para: '结尾段（42 词）', en: 'In conclusion, although artificial intelligence will inevitably reshape university teaching by automating routine tasks, it serves best as a powerful supplement rather than a substitute. Human educators remain essential for intellectual mentorship and personal growth in higher education.', cn: '亮点：supplement rather than a substitute（补充而非替代）——极其万能的科技题收尾句！' }
      ],
      upgrades: [
        { bad: '5.0 中式病句：AI is very good because it can help students study anytime and anywhere.', good: 'AI-driven platforms provide round-the-clock, personalized support whenever students encounter difficulties.', why: '用 round-the-clock 替换 anytime and anywhere，避免空洞的 very good。' },
        { bad: '5.0 中式病句：Teachers can give students feelings and encourage them when they are sad.', good: 'Human mentors offer empathy and personal encouragement when students face academic setbacks.', why: '用 empathy（共情）与 academic setbacks（学业挫折）瞬间把词汇拉到 6.5–7.0。' }
      ]
    },
    {
      id: 'wr-t2-remote',
      type: 'Task 2 · 职场与远程办公',
      mins: 40,
      minWords: 250,
      title: '2. 居家办公的利弊权衡（利大于弊高频真题）',
      prompt: 'In many countries, an increasing number of companies allow employees to work from home instead of commuting to an office every day. Do the advantages of this trend outweigh the disadvantages?',
      outline: '四段式结构：\n• 开头段：背景改写 + 亮明立场（总体利大于弊，尤其在混合办公模式下）。\n• 主体段 1（让步弊端）：远程导致跨部门协作变弱、居家缺乏工作生活边界。\n• 主体段 2（核心优势）：省下大量通勤时间提升幸福感与专注度 + 帮企业降低留存与租金成本。\n• 结尾段：只要配合定期团队同步，优势明显超过弊端。',
      modelEssay: [
        { para: '开头段（43 词）', en: 'Remote work has shifted from an emergency measure to a mainstream employment option across numerous industries. Although working away from a central office introduces certain collaboration challenges, I believe that the overall benefits of this trend clearly outweigh its drawbacks.', cn: '亮点：mainstream employment option、clearly outweigh its drawbacks 直接切题。' },
        { para: '主体段 1（82 词）', en: 'On the one hand, fully remote arrangements can weaken team cohesion and blur personal boundaries. Without casual hallway conversations, junior employees often find it harder to seek quick advice or absorb unwritten workplace skills from senior colleagues. Furthermore, when a bedroom doubles as an office, some workers struggle to switch off in the evening, which may gradually lead to mental fatigue and social isolation.', cn: '亮点：blur personal boundaries（模糊个人边界）、absorb unwritten workplace skills（直接复用阅读第 5 篇语料！读写联动太香了）。' },
        { para: '主体段 2（96 词）', en: 'On the other hand, the advantages for both individuals and employers are far more substantial. First, eliminating a daily two-hour commute returns precious time that staff can invest in exercise, family life, or uninterrupted concentration on complex tasks. Second, companies gain access to a wider talent pool regardless of geography while dramatically reducing office rent and employee turnover. Recent studies of technology firms show that flexible schedules maintain identical output while boosting job satisfaction by a wide margin.', cn: '亮点：uninterrupted concentration、wider talent pool、employee turnover，逻辑严密，个人+企业双视角展开。' },
        { para: '结尾段（41 词）', en: 'In conclusion, while remote work requires deliberate communication habits to avoid isolation, the gains in time efficiency, employee well-being, and corporate cost savings are far more compelling. Therefore, its advantages decisively outweigh the disadvantages.', cn: '亮点：三点并行总结（time efficiency, employee well-being, corporate cost savings），收尾利落有力。' }
      ],
      upgrades: [
        { bad: '5.0 中式病句：Working at home can save many time on the road so people are happy.', good: 'Eliminating daily commutes saves substantial time and significantly improves employees’ overall well-being.', why: '注意 time 不可数不能用 many！用 Eliminating daily commutes 作主语更地道。' },
        { bad: '5.0 中式病句：Companies do not need to pay big money to rent big offices.', good: 'Organizations can substantially reduce overhead expenses by downsizing expensive city-center office space.', why: 'overhead expenses（日常运营开支）是职场题 7.0 高分词。' }
      ]
    },
    {
      id: 'wr-t2-env',
      type: 'Task 2 · 环境与交通',
      mins: 40,
      minWords: 250,
      title: '3. 城市拥堵与空气污染的原因及对策（报告类真题）',
      prompt: 'Traffic congestion and air pollution have become serious problems in many major cities. What are the main causes of these problems, and what measures can governments take to solve them?',
      outline: '报告类双问四段式（每个主体段精确回答一个问题）：\n• 开头段：引出现象，表明下文将先剖析两大成因，再提出政府举措。\n• 主体段 1（原因）：私家车拥有量激增 + 公共交通覆盖不足或高峰期体验差。\n• 主体段 2（措施）：加大地铁/电动公交投入 + 征收高峰拥堵费并鼓励错峰/绿色出行。\n• 结尾段：基础设施升级与政策引导双管齐下。',
      modelEssay: [
        { para: '开头段（41 词）', en: 'Severe traffic jams and deteriorating air quality now plague metropolitan areas worldwide. These interconnected issues stem primarily from surging private car ownership and inadequate public transit, yet governments can address them through targeted infrastructure investment and smart pricing policies.', cn: '亮点：一句话预览全文原因+措施，清晰度直接拉满。' },
        { para: '主体段 1（85 词）', en: 'Two key factors drive urban gridlock and vehicle emissions. First, rising household incomes combined with urban sprawl have made private vehicles seem indispensable for suburban commuters, flooding city roads every morning and evening. Second, in many cities, public buses and trains remain overcrowded, infrequent, or poorly connected to residential districts. Consequently, even environmentally conscious citizens feel reluctant to abandon the convenience of driving, which compounds both traffic delays and exhaust pollution.', cn: '亮点：urban gridlock（交通瘫痪）、urban sprawl（城市扩张）、reluctant to abandon（不愿放弃）。' },
        { para: '主体段 2（90 词）', en: 'To reverse this trend, authorities should combine better alternatives with financial disincentives. Most importantly, municipal budgets should prioritize expanding reliable metro lines, dedicated bus lanes, and safe cycling networks so that green commuting becomes faster than driving. Alongside this, governments can introduce peak-hour congestion charges in city centers—a policy that has successfully reduced traffic volume in London and Singapore—and reinvest the revenue directly into subsidizing electric buses and lower transit fares.', cn: '亮点：financial disincentives（经济抑制手段）、reinvest the revenue into subsidizing（把拥堵费反哺公交补贴），伦敦/新加坡真实案例极有说服力！' },
        { para: '结尾段（39 词）', en: 'In summary, urban congestion and air pollution arise mainly from car dependency and weak transit options. By upgrading clean public transport while discouraging unnecessary peak-hour driving, governments can build cleaner, more livable cities.', cn: '亮点：词数约 255 词，结构紧凑零废话。' }
      ],
      upgrades: [
        { bad: '5.0 中式病句：More and more people buy cars, so the road is very crowded and air is dirty.', good: 'Surging private vehicle ownership has led to severe road congestion and worsening exhaust emissions.', why: '用名词短语替换松散的 so... and... 流水账。' }
      ]
    },
    {
      id: 'wr-t1-table',
      type: 'Task 1 · 动态表格图',
      mins: 20,
      minWords: 150,
      title: '4. 小作文：四专业毕业生 6 个月内就业率变化（2015–2025）',
      prompt: 'The table below shows the percentage of university graduates in four different fields (Computer Science, Engineering, Business, and Arts) who found full-time employment within six months of graduation in 2015, 2020, and 2025.\n[数据] CS: 78% → 86% → 91% | Engineering: 75% → 79% → 82% | Business: 72% → 70% → 74% | Arts: 58% → 54% → 56%.',
      outline: 'Task 1 必拿 6.5 公式：\n• 第 1 段（改写题目）：25 词；\n• 第 2 段（Overview 总体趋势，绝不能漏！）：45 词，只写大趋势和最高/最低，不写具体数字；\n• 第 3 段（高就业组 CS & Engineering 具体数据对比）：50 词；\n• 第 4 段（波动/偏低组 Business & Arts 数据对比）：45 词。',
      modelEssay: [
        { para: '开头改写（27 词）', en: 'The table compares the proportions of graduates from four academic disciplines who secured full-time employment within six months of finishing university in 2015, 2020, and 2025.', cn: '亮点：percentage → proportions，found → secured，干净利落。' },
        { para: 'Overview 总体特征（44 词）', en: 'Overall, Computer Science and Engineering both experienced steady upward trends and consistently recorded the highest employment rates throughout the ten-year period. By contrast, Business and Arts fluctuated slightly, with Arts graduates remaining the least likely to obtain full-time jobs in every year shown.', cn: '亮点：没有堆具体数字，清晰点出“两组走势 + 最高最低”，这是小作文上 6.5 的核心命门！' },
        { para: '细节段 1（51 词）', en: 'Looking at the technical fields, Computer Science led all subjects from the outset, climbing steadily from 78% in 2015 to 86% in 2020 before reaching a peak of 91% in 2025. Engineering followed a similar, albeit more modest, trajectory, rising by seven percentage points overall from 75% to 82%.', cn: '亮点：from the outset、reaching a peak of、percentage points（注意百分点不说 percent！）。' },
        { para: '细节段 2（48 词）', en: 'In the remaining disciplines, Business employment dipped slightly from 72% in 2015 to 70% in 2020, then recovered to 74% five years later. Arts showed a comparable minor dip—falling from 58% to 54%—before edging up to 56% in 2025, staying well below the other three fields.', cn: '亮点：dipped slightly、recovered to、edging up to，动词变化极其丰富（共 170 词，完美命中 150–190 词黄金区间）。' }
      ],
      upgrades: [
        { bad: '5.0 常见错：CS increased from 78% to 91%, it increased 13%.', good: 'The employment rate for CS graduates rose by 13 percentage points, from 78% to 91%.', why: '百分比数值之间的差值必须用 percentage points，且两个完整句子不能只用逗号连接（逗号拼接大忌）！' }
      ]
    },
    {
      id: 'wr-t1-bar',
      type: 'Task 1 · 静态对比柱状图',
      mins: 20,
      minWords: 150,
      title: '5. 小作文：某大学不同年级学生每日课余时间分配（静态对比）',
      prompt: 'The bar chart compares the average number of hours per day spent by first-year and third-year university students on four activities outside class: Self-study, Part-time work / Internships, Socializing, and Exercise.\n[数据] 大一: Self-study 2.5h, Work/Intern 0.5h, Socializing 3.2h, Exercise 1.3h | 大三: Self-study 3.8h, Work/Intern 2.4h, Socializing 1.6h, Exercise 0.9h.',
      outline: '静态图没有时间变化，核心是“比大小、比倍数、比差距”！\n• Overview：大三把显著更多时间投入学习与实习，大一则花双倍时间在社交与更多运动上。\n• 细节段 1：对比学习与实习（大三实习时间是大一的近 5 倍！）。\n• 细节段 2：对比社交与运动（大一社交恰好是大三的 2 倍）。',
      modelEssay: [
        { para: '开头改写（28 词）', en: 'The bar chart illustrates how first-year and third-year undergraduates allocate their daily out-of-class hours across four activities: self-study, part-time work or internships, socializing, and physical exercise.', cn: '亮点：allocate their daily out-of-class hours 高级自然。' },
        { para: 'Overview 总体特征（40 词）', en: 'Overall, third-year students devote substantially more time to academic study and career-related work than freshmen, whereas first-year students spend noticeably longer socializing and exercising. Notably, self-study is the top priority for juniors, while socializing dominates freshmen’s free time.', cn: '亮点：一针见血点出两个群体的核心反差。' },
        { para: '细节段 1（46 词）', en: 'Specifically, third-year students spend an average of 3.8 hours daily on self-study, which is 1.3 hours higher than the 2.5 hours recorded by first-year students. The widest proportional gap appears in part-time work and internships, where juniors average 2.4 hours—nearly five times the freshman figure of 0.5 hours.', cn: '亮点：nearly five times the freshman figure（倍数对比加分利器！）。' },
        { para: '细节段 2（44 词）', en: 'Conversely, freshmen allocate 3.2 hours a day to socializing, exactly double the 1.6 hours spent by third-year students. Exercise receives the smallest share for juniors at just 0.9 hours per day, slightly behind the 1.3 hours dedicated by first-year undergraduates.', cn: '亮点：Conversely、exactly double、smallest share，全文 158 词清晰达标！' }
      ],
      upgrades: [
        { bad: '5.0 常见错：First-year students socializing is 3.2 hours, third-year is 1.6 hours.', good: 'First-year students spend 3.2 hours per day socializing, exactly twice as much as third-year students (1.6 hours).', why: '避免“人 + is + 小时”的语法错，学会用 twice as much as 做静态图对比。' }
      ]
    }
  ];

  // =========================================================================
  // 5. 2026 REAL SPEAKING BANK WITH FULL BAND 6.5-7.0 MODEL ANSWERS
  // =========================================================================
  const SPEAKING_2026 = {
    part1: [
      {
        topic: '1. Work or Studies（CS 本科必考）',
        items: [
          { q: 'What subject are you studying at university?', a: 'I’m currently a junior majoring in Computer Science and Technology. Most of my coursework focuses on algorithms, data structures, and software engineering, which is challenging but really practical.' },
          { q: 'Why did you choose this major?', a: 'Honestly, I’ve always enjoyed solving logical puzzles, and coding gives me immediate feedback when a program actually works. Plus, computing skills open up strong career opportunities globally.' },
          { q: 'What do you find most challenging about your studies?', a: 'Probably debugging complex group projects right before a deadline! Sometimes a tiny logical bug takes hours to track down, so it really tests my patience and time management.' },
          { q: 'Do you plan to continue studying after graduation?', a: 'Yes, definitely. I’m preparing to apply for an overseas master’s degree in Computer Science, ideally in Hong Kong, Singapore, or another top international university, to specialize further.' }
        ]
      },
      {
        topic: '2. Home & Accommodation（必考）',
        items: [
          { q: 'Do you live in a house or a dormitory/apartment?', a: 'During the semester I live in a four-person university dormitory on campus. It’s compact, of course, but being only a five-minute walk from the library and canteen is super convenient.' },
          { q: 'Which part of your home do you like best?', a: 'I’d say my desk area by the window. I set up a monitor stand and a warm desk lamp there, so it feels like my own little focus zone when I’m coding or revising.' },
          { q: 'What would you like to change about where you live?', a: 'If I could, I’d definitely improve the soundproofing. Dorm corridors can get pretty lively late at night, so I often have to put on noise-cancelling headphones to concentrate.' },
          { q: 'Would you like to move to a different place in the future?', a: 'Yes, once I start my master’s degree, I’d love to rent a quiet studio apartment with my own kitchen so I can cook healthy meals and keep a regular sleep schedule.' }
        ]
      },
      {
        topic: '3. Hometown（必考）',
        items: [
          { q: 'Where is your hometown and what is it like?', a: 'My hometown is a lively mid-sized city with a nice mix of modern shopping areas and older residential neighborhoods. What I appreciate most is how convenient public transit and street food are.' },
          { q: 'Has your hometown changed much since you were a child?', a: 'Tremendously! Over the past ten years, several new subway lines and riverside parks have been built, so the city looks much greener and feels far better connected than when I was in primary school.' },
          { q: 'Is it a good place for young people to live?', a: 'I think so—the cost of living is much more reasonable than in mega-cities, though tech job opportunities are still somewhat limited compared to major hubs like Shenzhen or Singapore.' },
          { q: 'What do you miss most about your hometown when you are away?', a: 'Definitely my parents’ home-cooked dishes and the slower weekend pace. Whenever I go back during holidays, life immediately feels less stressful.' }
        ]
      },
      {
        topic: '4. Morning Time & Daily Routine（2026 高频）',
        items: [
          { q: 'What is your typical morning routine?', a: 'To be honest, I’m not naturally a morning person, so I keep it simple: I wake up around 7:30, grab a quick coffee, check my to-do checklist for the day, and head straight to my first lecture.' },
          { q: 'Do you prefer studying in the morning or in the evening?', a: 'Usually late morning or evening works best for me. My brain takes a while to warm up after waking up, whereas at night the campus is quiet and I can stay deeply focused.' },
          { q: 'Has your morning routine changed compared to high school?', a: 'Yes, massively. In high school every minute was tightly scheduled from 6:30 a.m., whereas at university I have much more freedom—which means I have to rely on self-discipline and habits.' },
          { q: 'Would you like to change anything about your daily routine?', a: 'I’d love to stop scrolling on my phone right after waking up. Replacing those twenty minutes with a short English listening warm-up would make my mornings way more productive.' }
        ]
      },
      {
        topic: '5. Street Markets & Shopping（2026 新题）',
        items: [
          { q: 'Do you enjoy visiting street markets?', a: 'Yes, I really like night markets, especially when I’m traveling with friends. The atmosphere is super vibrant, and you can sample local snacks for just a few yuan.' },
          { q: 'Do you prefer shopping online or in physical stores?', a: 'For daily necessities and electronics, I almost always shop online because it’s effortless to compare specs and prices. However, for shoes or jackets, I still prefer trying them on in person.' },
          { q: 'What do people usually buy at street markets in your country?', a: 'Mostly fresh seasonal fruit, handmade snacks, and inexpensive everyday items like phone cases or socks. Older residents especially love buying fresh vegetables there early in the morning.' },
          { q: 'Are street markets becoming less popular nowadays?', a: 'In big cities, perhaps slightly, since delivery apps are so fast. Still, weekend creative markets and food streets remain hugely popular with young people looking for a fun outing.' }
        ]
      },
      {
        topic: '6. Garbage & Recycling（2026 高频）',
        items: [
          { q: 'Do you recycle things at home or on campus?', a: 'Yes, I try to sort plastic bottles, cardboard boxes from online deliveries, and food waste into the labeled bins outside our dorm building.' },
          { q: 'Why do you think some people don’t recycle?', a: 'Mostly out of inconvenience or confusion. Sometimes the sorting rules aren’t crystal clear, and if people are in a rush, they just toss everything into the nearest general bin.' },
          { q: 'How can schools encourage students to recycle more?', a: 'Making recycling bins easy to spot with clear visual icons really helps. Even small incentives—like earning campus coffee discounts for returning reusable cups—work surprisingly well.' },
          { q: 'Have you ever reused old items in a creative way?', a: 'Nothing fancy, though I often turn sturdy cardboard delivery boxes into desk organizers for my charging cables and notebooks!' }
        ]
      }
    ],
    part2: [
      {
        id: 'sp2-tech',
        category: '物品 / 科技类（2026 高频 · CS 最稳）',
        title: 'Describe a website or app you use frequently for your studies or work',
        bullets: ['What the website or app is', 'When you started using it', 'How you use it every day', 'And explain why you find it so helpful'],
        storyHint: '直接聊 GitHub 或你现在这个「雅思 6.5 打卡 App」！还可无缝串到“有用的科技产品 / 帮你养成好习惯的工具 / 免费在线资源”。',
        modelAnswer: 'One tool I rely on almost every single day for my studies is GitHub, a widely used platform for hosting code and collaborating on software projects. I first started using it back in my freshman year when a senior student recommended it for our C++ course assignment. At first I found Git commands a bit intimidating, so I only used it as a backup folder. Nowadays, however, it’s central to my workflow. Whenever I work on a group project, my teammates and I create separate branches, review each other’s code, and track bugs systematically instead of emailing zip files back and forth. Beyond my own classes, I also browse open-source repositories to see how experienced engineers structure clean programs. The main reason I find it so helpful is that it bridges the gap between textbook theory and real-world software engineering. Seeing my green contribution calendar fill up also gives me a real sense of progress, which honestly keeps me motivated even on tiring weeks.',
        part3: [
          { q: 'How has technology changed the way university students study compared to the past?', tip: '对比过去翻纸质馆藏 vs 现在即时检索/开源社区，顺带提一句“信息过载导致容易分心”展现辩证思维。' },
          { q: 'Will AI tools make students less willing to think independently?', tip: '分情况讨论：直接抄答案会削弱思考，但用来解释难点和查漏补缺反而加速理解。' },
          { q: 'Should universities restrict the use of smartphones in classrooms?', tip: '指出平衡方案：查资料有益，但刷短视频干扰极强，关键在于明确课堂使用边界。' }
        ]
      },
      {
        id: 'sp2-person',
        category: '人物类（2026 高频 · 万能串题）',
        title: 'Describe a teacher or mentor who has significantly influenced your education',
        bullets: ['Who this person is', 'What subject they taught you', 'What made their teaching style special', 'And explain why they influenced you so much'],
        storyHint: '万能人物故事！同一素材可直接套用：“鼓励你达成目标的人 / 聪明的人 / 耐心帮你解决难题的人 / 令你敬佩的榜样”。',
        modelAnswer: 'I’d like to talk about Professor Zhang, who taught my Data Structures and Algorithms course last year. Before taking his class, I actually felt quite anxious about theoretical computer science because the textbook definitions seemed abstract and dry. What made Professor Zhang truly stand out was his hands-on, visual teaching style. Instead of just reading slides, he always started with a real-life puzzle—like how navigation apps find the shortest route during rush hour—and drew every step of the algorithm on the whiteboard until everyone genuinely understood the logic. Outside class, he was remarkably patient. I still remember struggling with a dynamic programming lab late one evening; rather than simply giving me the answer, he asked three guiding questions that helped me spot the bug myself. He influenced me hugely because he shifted my mindset from memorizing code to thinking systematically. Thanks to his encouragement, I regained confidence in my major and decided to pursue a master’s degree in computer science.',
        part3: [
          { q: 'What qualities make someone a great university teacher?', tip: '提两点：把复杂概念讲透的能力（clarity）+ 真正愿意启发和鼓励学生（approachability）。' },
          { q: 'Is encouragement from teachers more important than from parents?', tip: '两者互补：老师提供专业方向和学业认可，父母提供无条件的情感兜底。' },
          { q: 'How can teachers keep students engaged in subjects they initially find boring?', tip: '把抽象知识绑定到真实应用场景，拆分成能立刻看到反馈的小任务。' }
        ]
      },
      {
        id: 'sp2-place',
        category: '地点类（2026 高频 · 万能串题）',
        title: 'Describe a quiet or natural place you like to visit to relax or concentrate',
        bullets: ['Where this place is', 'How often you go there', 'What you usually do there', 'And explain why you enjoy spending time there'],
        storyHint: '聊校园湖边/植物园长椅或图书馆顶楼靠窗区，可串到“喜欢的公共场所 / 不花钱的放松去处 / 想推荐给朋友的地方”。',
        modelAnswer: 'A place I love visiting whenever my schedule gets overwhelming is the quiet lakeside walkway on the north edge of my university campus. It’s only a ten-minute walk from my dormitory, tucked behind the old science building, so surprisingly few students pass through during weekday afternoons. I usually head there two or three times a week, especially after finishing a long coding lab or an English mock test. Sometimes I bring my iPad and sit on a wooden bench under the willow trees to review vocabulary flashcards, while other times I leave my phone in my pocket and simply walk slowly while listening to the wind and watching ducks glide across the water. What makes this spot so special to me is how quickly it resets my mood. University life can feel noisy and screen-heavy, so having an accessible green corner where I can breathe fresh air and clear my mind without spending any money makes a huge difference to my mental well-being.',
        part3: [
          { q: 'Why is it becoming harder to find quiet places in modern cities?', tip: '人口密度高、交通与建筑施工噪音，以及大家手机消息不断（digital noise）。' },
          { q: 'Should city governments spend more money building parks or expanding roads?', tip: '平衡观点：交通是基础，但分布均匀的“口袋公园”直接提升居民心理健康与城市降温（复用阅读第 1 篇！）。' },
          { q: 'Do young people and older people relax in different ways?', tip: '年轻人偏向室内数字娱乐/短途打卡，长辈偏向散步、茶社和社区活动，但近年年轻人也越来越爱户外徒步。' }
        ]
      },
      {
        id: 'sp2-event',
        category: '事件 / 经历类（2026 高频 · 万能串题）',
        title: 'Describe a goal you set for yourself and managed to achieve (or a teamwork project)',
        bullets: ['What the goal or project was', 'How you worked towards it', 'What obstacles you faced', 'And explain how you felt after achieving it'],
        storyHint: '聊一次软件课程大作业或克服拖延完成某个小目标！可串到“团队合作经历 / 感到自豪的时刻 / 解决难题的经历 / 收到好消息”。',
        modelAnswer: 'One goal I’m really proud of achieving happened last semester when my two classmates and I set out to build a full-stack campus secondhand-book trading web app for our Software Engineering course. At the beginning, the project looked massive and intimidating, and to be honest, I used to procrastinate whenever a task felt too big. About halfway through, we hit a serious obstacle: our database queries were painfully slow and the frontend kept crashing right before our demo week. Instead of panicking, we broke the problem into tiny daily checkpoints—fixing one bug at a time and syncing up for fifteen minutes every night. I took charge of optimizing the backend API and writing automated tests, and after five intense days, everything ran smoothly in front of our professor. When we received one of the highest grades in the class, I felt an incredible sense of relief and confidence. More importantly, it taught me that breaking daunting goals into tiny daily steps actually beats relying on willpower alone.',
        part3: [
          { q: 'Why do many people fail to achieve the goals they set at the start of the year?', tip: '目标定得太大太模糊、只靠三分钟热度（motivation）而不靠拆小步习惯（tiny habits）。' },
          { q: 'Is it better to reward yourself along the way or only at the very end?', tip: '强烈赞成阶段性小奖励（milestone rewards），因为长周期目标如果缺乏及时反馈大脑很容易放弃！' },
          { q: 'How important is teamwork in the technology industry?', tip: '现代软件系统极其复杂，单打独斗几乎不可能，沟通与代码规范和写代码本身一样关键。' }
        ]
      }
    ]
  };

  return {
    READING_PASSAGES,
    LISTENING_UNITS,
    VOCAB_DECKS,
    WRITING_LESSONS,
    SPEAKING_2026
  };
})();
