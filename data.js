/* =====================================================================
   CONTEÚDO DO SITE  ·  É AQUI QUE VOCÊ EDITA
   ---------------------------------------------------------------------
   Regra do projeto: só entram dados que constam das fontes aprovadas
   (planilha de extração). Campos vazios aparecem como "a preencher"
   enquanto `modoRascunho` for true; com `modoRascunho: false` os blocos
   vazios simplesmente desaparecem da página.
   ===================================================================== */

(function () {
  /* ---------- Configuração geral ---------- */
  var config = {
    titulo: "Manejo nutricional para usuários de GLP1/GIP-RAs no tratamento da obesidade",
    subtitulo: "Website informativo para nutricionistas e profissionais da saúde",
    // ABNT: confirme o formato do nome (ex.: MOLAN, Laura Pereira) conforme o modelo da instituição
    autorABNT: "MOLAN, Laura Pereira",
    autorNome: "Laura Pereira Molan",
    instituicao: "Centro Universitário Sagrado Coração (UNISAGRADO)",
    instituicaoCurta: "UNISAGRADO",
    local: "Bauru",
    ano: 2026,
    url: "[inserir URL após a publicação]",
    atualizacao: "2026-10-15",          // AAAA-MM-DD
    orientacao: "Dra. Mariane Róvero Costa",
    contato: "laurapereiramolan@gmail.com",
    modoRascunho: true
  };

  /* ---------- Referências (usar id nas páginas) ---------- */
  var referencias = [
    {
    id: "alnajim2025",
    autores: "AL-NAJIM et al.",
    ano: 2025,
    titulo: "Unintended Consequences of Obesity Pharmacotherapy: A Nutritional Approach to Ensuring Better Patient Outcomes",
    periodico: "Nutrients",
    doi: "10.3390/nu17111934"
  },
  {
    id: "arslan2026",
    autores: "ARSLAN",
    ano: 2026,
    titulo: "Medical nutrition in the glucagon-like peptide-1 (GLP-1) era: protein strategies, micronutrient monitoring, and lean mass preservation",
    periodico: "Clinical Nutrition ESPEN",
    doi: "10.1016/j.clnesp.2026.103305"
  },
  {
    id: "christensen2024",
    autores: "CHRISTENSEN et al.",
    ano: 2024,
    titulo: "Dietary intake by patients taking GLP-1 and dual GIP/GLP-1 receptor agonists: a narrative review and discussion of research needs",
    periodico: "Obesity Pillars",
    doi: "10.1016/j.obpill.2024.100121"
  },
  {
    id: "dias2025",
    autores: "DIAS et al.",
    ano: 2025,
    titulo: "Nutritional Approaches to Enhance GLP-1 Analogue Therapy in Obesity: A Narrative Review",
    periodico: "Obesities",
    doi: "10.3390/obesities5040088"
  },
  {
    id: "dobbie2026",
    autores: "DOBBIE et al.",
    ano: 2026,
    titulo: "Nutritional, functional, and psychological considerations for incretin-based therapies in adults—an EASO, EFAD, and ECPO Consensus Statement",
    periodico: "The Lancet Diabetes & Endocrinology",
    doi: "10.1016/S2213-8587(26)00122-1"
  },
  {
    id: "guo2025",
    autores: "GUO et al.",
    ano: 2025,
    titulo: "Comparative efficacy and safety of GLP-1 receptor agonists for weight reduction: A model-based meta-analysis of placebo-controlled trials",
    periodico: "Obesity Pillars",
    doi: "10.1016/j.obpill.2025.100162"
  },
  {
    id: "korus2026",
    autores: "KORUS et al.",
    ano: 2026,
    titulo: "Dietary intake patterns and nutritional adequacy among adults with overweight or obesity treated with GLP-1 or dual GIP/GLP-1 receptor agonists: preliminary study",
    periodico: "Journal of Translational Medicine",
    doi: "10.1186/s12967-026-07702-4"
  },
  {
    id: "mcguane2026",
    autores: "MCGUANE et al.",
    ano: 2026,
    titulo: "Nutritional Care for Adults With Obesity Treated With Glucagon-Like Peptide (GLP)-1 and Dual Glucose-Dependent Insulinotropic Polypeptide (GIP)/GLP-1 Receptor Agonists: A Review of Evidence, Gaps, and Clinical Implications",
    periodico: "Cureus",
    doi: "10.7759/cureus.109731"
  },
  {
    id: "memel2025",
    autores: "MEMEL et al.",
    ano: 2025,
    titulo: "Impact of GLP-1 receptor agonist therapy in patients high risk for sarcopenia",
    periodico: "Current Nutrition Reports",
    doi: "10.1007/s13668-025-00649-w"
  },
  {
    id: "mozaffarian2025",
    autores: "MOZAFFARIAN et al.",
    ano: 2025,
    titulo: "Nutritional priorities to support GLP-1 therapy for obesity: A joint Advisory from the American College of Lifestyle Medicine, the American Society for Nutrition, the Obesity Medicine Association, and The Obesity Society",
    periodico: "Obesity (Silver Spring)",
    doi: "10.1002/oby.24336"
  },
  {
    id: "pardali2026",
    autores: "PARDALI et al.",
    ano: 2026,
    titulo: "New Drugs on the Block: Dietary Management and Nutritional Considerations During the Use of Anti-Obesity Medication",
    periodico: "Nutrients",
    doi: "10.3390/nu18060962"
  },
  {
    id: "paulo2026",
    autores: "PAULO et al.",
    ano: 2026,
    titulo: "Dietary strategies and nutritional management in patients receiving GLP-1 and dual GIP/GLP-1 receptor agonists as adjuncts to lifestyle interventions: a systematic review of randomised clinical trials",
    periodico: "Diabetes, Obesity and Metabolism",
    doi: "10.1111/dom.70779"
  },
  {
    id: "saha2025",
    autores: "SAHA; KAMALUMPUNDI; CODIPILLY",
    ano: 2025,
    titulo: "GLP1 and GIP receptor agonists: effects on the gastrointestinal tract and management strategies for primary care physicians",
    periodico: "Mayo Clinic Proceedings",
    doi: "10.1016/j.mayocp.2025.09.017"
  },
  {
    id: "santic2026",
    autores: "ŠANTIĆ et al.",
    ano: 2026,
    titulo: "Lean mass and musculoskeletal preservation in GLP-1-based obesity treatment: nutrition, exercise, supplementation, and monitoring strategies",
    periodico: "Metabolites",
    doi: "10.3390/metabo16060364"
  },
  {
    id: "santos2025",
    autores: "SANTOS; CASTRO",
    ano: 2025,
    titulo: "Efeitos adversos dos análogos do GLP-1: uma revisão sistemática",
    periodico: "Research, Society and Development",
    doi: "10.33448/rsd-v14i1.47981"
  },
  {
    id: "sawickagutaj2026",
    autores: "SAWICKA-GUTAJ et al.",
    ano: 2026,
    titulo: "GLP-1 agonists and changes in body mass and composition in adults with overweight or obesity with or without type 2 diabetes mellitus: a systematic review and meta-analysis",
    periodico: "International Journal of Obesity",
    doi: "10.1038/s41366-026-02088-1"
  },
  {
    id: "sibal2025",
    autores: "SIBAL et al.",
    ano: 2025,
    titulo: "Macronutrient, micronutrient supplementation and monitoring for patients on GLP-1 agonists: can we learn from metabolic and bariatric surgery?",
    periodico: "Nutrients",
    doi: "10.3390/nu17233659"
  },
  {
    id: "simancas2026",
    autores: "SIMANCAS-RACINES et al.",
    ano: 2026,
    titulo: "Micronutrient risk with GLP-1 receptor and dual incretin agonists in obesity: mechanistic pathways, clinical signals, and a monitoring framework",
    periodico: "Obesity Pillars",
    doi: "10.1016/j.obpill.2026.100290"
  },
  {
    id: "urbina2026",
    autores: "URBINA et al.",
    ano: 2026,
    titulo: "Micronutrient and nutritional deficiencies associated with GLP-1 receptor agonist therapy: a narrative review",
    periodico: "Clinical Obesity",
    doi: "10.1111/cob.70070"
  },
  {
    id: "wharton2022",
    autores: "WHARTON et al.",
    ano: 2022,
    titulo: "Managing the gastrointestinal side effects of GLP-1 receptor agonists in obesity: recommendations for clinical practice",
    periodico: "Postgraduate Medicine",
    doi: "10.1080/00325481.2021.2002616"
  },
  {
    id: "zambranovillacres2026",
    autores: "ZAMBRANO-VILLACRES et al.",
    ano: 2026,
    titulo: "Nutrition-First Support for GLP-1 and Dual Incretin Therapy in Obesity: A Practical Framework for Dietary Management, Symptom Tolerability, and Long-Term Weight Maintenance",
    periodico: "Nutrients",
    doi: "10.3390/nu18111751"
  }
];

  /* ---------- Figura de exemplo (SVG) ----------
     Mapa de leitura do site: esquema organizacional, sem dado clínico. */
  var mapaSVG =
    '<svg viewBox="0 0 720 300" role="img" aria-labelledby="mapa-t" xmlns="http://www.w3.org/2000/svg">' +
    '<title id="mapa-t">Mapa de leitura das cinco seções do site</title>' +
    '<g font-family="Figtree, system-ui, sans-serif" font-size="16" text-anchor="middle">' +
    '<rect x="12" y="110" width="150" height="80" fill="#c9d6ea"/><text x="87" y="146" fill="#3c362a" font-weight="700">1</text><text x="87" y="168" fill="#3c362a">GLP-1 e GIP</text>' +
    '<rect x="192" y="30" width="170" height="80" fill="#b8c4bb"/><text x="277" y="66" fill="#3c362a" font-weight="700">2</text><text x="277" y="88" fill="#3c362a">Avaliação nutricional</text>' +
    '<rect x="192" y="190" width="170" height="80" fill="#c9d6ea"/><text x="277" y="226" fill="#3c362a" font-weight="700">3</text><text x="277" y="248" fill="#3c362a">Massa muscular</text>' +
    '<rect x="392" y="95" width="170" height="110" fill="#663f46"/><text x="477" y="143" fill="#e8f7ee" font-weight="700">4</text><text x="477" y="167" fill="#e8f7ee">Terapia nutricional</text>' +
    '<rect x="592" y="110" width="116" height="80" fill="#b8c4bb"/><text x="650" y="146" fill="#3c362a" font-weight="700">5</text><text x="650" y="168" fill="#3c362a">Sintomas GI</text>' +
    '<g stroke="#3c362a" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M162 140 L192 90"/><path d="M162 160 L192 220"/>' +
    '<path d="M362 85 L392 125"/><path d="M362 215 L392 175"/><path d="M562 150 L592 150"/></g>' +
    '</g></svg>';

  /* ---------- Seções e subtópicos ----------
     it(id, título, escopo, palavras-chave, [vejaTambém], [referências])
     Palavras-chave alimentam a busca inteligente (sinônimos, termos
     populares, nomes comerciais). Não são afirmações clínicas. */
  function it(id, titulo, escopo, chaves, ver, refs) {
    return {
      id: id,
      titulo: titulo,
      escopo: escopo,
      chaves: chaves || "",
      ver: ver || [],
      refs: refs || [],
      pontos: [],        // ["frase curta com um achado (fonte)", ...]
      corpo: [],         // [{ titulo: "...", paragrafos: ["...", "..."] }]
      lacunas: [],       // ["...", ...]
      divergencias: [],  // ["...", ...]
      figura: null       // { svg: "<svg…>" ou src: "img/arquivo.png", alt, legenda, fonte }
    };
  }

  var secoes = [
    {
      id: "1",
      titulo: "Agonistas de GLP-1 e GIP",
      curto: "GLP-1 e GIP",
      descricao: "Aspectos fisiológicos dos receptores de GLP-1 e GIP, mecanismos de ação e características de liraglutida, semaglutida e tirzepatida.",
      itens: [
        it("1.1", "Aspectos fisiológicos", "Reúne o papel fisiológico dos hormônios GLP-1 e GIP (polipeptídeo insulinotrópico dependente de glicose) e de seus receptores.", "incretinas, hormônios intestinais, GLP-1R, GIPR, fisiologia, receptor, glucagon, insulina", [["1.2", "Segue para o mecanismo de ação"]]),
        it("1.2", "Mecanismos de ação", "Descreve como os agonistas dos receptores de GLP-1 e GIP atuam no organismo.", "mecanismo, farmacologia, agonista, receptor, esvaziamento gástrico, ação central", [["1.1", "Base fisiológica dos receptores"], ["1.6", "Efeitos sobre apetite e saciedade"]]),
        it("1.3", "Liraglutida", "Características da liraglutida, agonista do receptor de GLP-1.", "Saxenda, Victoza, medicamento, fármaco, diária", [["1.4", "Outro agonista de GLP-1"], ["1.5", "Agonista dual GLP-1/GIP"]], ["guo2025"]),
        it("1.4", "Semaglutida", "Características da semaglutida, agonista do receptor de GLP-1.", "Ozempic, Wegovy, Rybelsus, medicamento, fármaco, semanal", [["1.3", "Outro agonista de GLP-1"], ["1.5", "Agonista dual GLP-1/GIP"]], ["guo2025"]),
        it("1.5", "Tirzepatida", "Características da tirzepatida, agonista dos receptores de GLP-1 e GIP.", "Mounjaro, Zepbound, dual, incretina, medicamento, fármaco, semanal", [["1.3", "Agonista de GLP-1"], ["1.4", "Agonista de GLP-1"]], ["guo2025"]),
        it("1.6", "Efeitos sobre apetite, saciedade e ingestão alimentar", "Reúne os achados sobre apetite, saciedade e ingestão alimentar durante o tratamento.", "fome, apetite, saciedade, ingestão alimentar, consumo, comer menos, redução da ingestão, comportamento alimentar", [["2.2", "Como avaliar o consumo alimentar"], ["5.5", "Saciedade precoce como sintoma"]], ["korus2026"])
      ],
    },
    {
      id: "2",
      titulo: "Avaliação nutricional",
      curto: "Avaliação",
      descricao: "Parâmetros para avaliar o estado nutricional do usuário antes e durante o tratamento.",
      itens: [
        it("2.1", "Antropometria e composição corporal", "Medidas antropométricas e métodos de avaliação da composição corporal.", "peso, IMC, circunferência, cintura, bioimpedância, DEXA, massa magra, massa gorda, medidas, balança", [["3.1", "Alterações da composição durante o tratamento"]]),
        it("2.2", "Consumo alimentar", "Instrumentos e achados sobre o consumo alimentar de usuários.", "recordatório, diário alimentar, frequência alimentar, dieta, calorias, energia, ingestão", [["2.3", "Ingestão de proteína"], ["1.6", "Efeitos sobre a ingestão"]], ["korus2026"]),
        it("2.3", "Ingestão proteica", "Avaliação da ingestão de proteína.", "proteína, proteica, aminoácidos, g/kg, whey, carne, ovos, laticínios", [["3.4", "Proteína e distribuição ao longo do dia"], ["4.1", "Conduta com macro e micronutrientes"]]),
        it("2.4", "Hidratação", "Avaliação do estado de hidratação e da ingestão de líquidos.", "água, líquidos, desidratação, sede, ingestão hídrica, urina", [["4.2", "Conduta de hidratação"]]),
        it("2.5", "Sinais e sintomas gastrointestinais", "Como investigar sinais e sintomas gastrointestinais na avaliação.", "sintomas, náusea, constipação, diarreia, refluxo, anamnese, triagem, GI", [["5.6", "Sintomas GI em geral"]], ["gorgojo2023"]),
        it("2.6", "Risco de inadequações nutricionais", "Identificação do risco de inadequações de nutrientes durante o tratamento.", "deficiência, micronutrientes, vitaminas, minerais, ferro, vitamina D, B12, cálcio, inadequação, risco nutricional", [["4.1", "Conduta com macro e micronutrientes"], ["4.4", "Suplementação"]], ["simancas2026"]),
        it("2.7", "Exercício físico", "Avaliação da prática de exercício físico e do nível de atividade.", "atividade física, treino, musculação, sedentarismo, resistido, aeróbico, condicionamento", [["3.5", "Exercício e preservação da massa muscular"]])
      ]
    },
    {
      id: "3",
      titulo: "Composição corporal e massa muscular",
      curto: "Massa muscular",
      descricao: "Alterações da composição corporal durante o tratamento, com foco na massa muscular e nas estratégias para preservá-la.",
      itens: [
        it("3.1", "Alterações da composição corporal durante o tratamento", "Reúne as mudanças de massa gorda e massa magra observadas durante o uso.", "massa magra, massa gorda, composição corporal, perda de peso, DEXA, bioimpedância", [["2.1", "Como medir a composição corporal"], ["3.2", "Perda de massa muscular"]]),
        it("3.2", "Perda de massa muscular", "Achados sobre a perda de massa muscular e seu impacto.", "sarcopenia, músculo, massa magra, perda muscular, força, funcionalidade, obesidade sarcopênica", [["3.3", "Estratégias nutricionais"], ["3.5", "Exercício e preservação"]]),
        it("3.3", "Estratégias nutricionais para preservar massa muscular", "Estratégias nutricionais para preservar a massa muscular.", "preservar músculo, dieta, estratégia, intervenção dietética, nutrição, plano alimentar", [["3.4", "Proteína e distribuição proteica"], ["4.1", "Terapia nutricional"]], ["paulo2026"]),
        it("3.4", "Proteína e distribuição proteica", "Quantidade e distribuição da proteína ao longo do dia.", "proteína, refeições, distribuição, g/kg, leucina, whey, aminoácidos, café da manhã", [["2.3", "Avaliação da ingestão proteica"], ["4.1", "Terapia nutricional"]], ["paulo2026"]),
        it("3.5", "Exercício e preservação da massa muscular", "Papel do exercício físico na preservação da massa muscular.", "treino de força, musculação, resistido, atividade física, exercício, hipertrofia", [["2.7", "Avaliação do exercício físico"], ["3.2", "Perda de massa muscular"]])
      ]
    },
    {
      id: "4",
      titulo: "Terapia nutricional",
      curto: "Terapia nutricional",
      destaque: true,
      descricao: "A leitura central do trabalho: conduta nutricional com macro e micronutrientes, hidratação, fibras, suplementação e outras estratégias.",
      itens: [
        it("4.1", "Macronutrientes e micronutrientes", "Orientações sobre macro e micronutrientes na terapia nutricional.", "carboidrato, proteína, gordura, lipídios, vitaminas, minerais, dieta, plano alimentar, calorias, energia, nutrientes, ferro, cálcio, vitamina D, B12", [["2.6", "Risco de inadequações"], ["3.4", "Proteína e distribuição"], ["4.4", "Suplementação"]], ["simancas2026", "korus2026", "paulo2026"]),
        it("4.2", "Hidratação", "Orientações de hidratação durante o tratamento.", "água, líquidos, desidratação, ingestão hídrica, sede, bebidas", [["2.4", "Avaliação da hidratação"]]),
        it("4.3", "Fibras", "Orientações sobre fibras alimentares.", "fibra alimentar, fibras solúveis, intestino, frutas, verduras, grãos integrais, psyllium, prisão de ventre", [["5.2", "Constipação e diarreia"]]),
        it("4.4", "Suplementação", "Orientações sobre suplementação nutricional.", "suplemento, polivitamínico, whey protein, vitamina D, B12, ferro, cálcio, multivitamínico, cápsulas", [["2.6", "Risco de inadequações"], ["4.1", "Macro e micronutrientes"]], ["simancas2026"]),
        it("4.5", "Outros", "Outras estratégias de terapia nutricional que não se enquadram nos tópicos anteriores.", "outros, fracionamento, textura, tamanho das porções, comportamento alimentar, educação nutricional, adesão", [["4.1", "Macro e micronutrientes"], ["5.5", "Saciedade precoce"]])
      ]
    },
    {
      id: "5",
      titulo: "Sintomas gastrointestinais",
      curto: "Sintomas GI",
      descricao: "Sintomas gastrointestinais associados ao tratamento e seu manejo nutricional.",
      itens: [
        it("5.1", "Náuseas e vômitos", "Reúne os achados sobre náuseas e vômitos e seu manejo nutricional.", "enjoo, vômito, náusea, êmese, mal-estar, enjoos, ânsia", [["1.6", "Efeitos sobre apetite e ingestão"], ["5.6", "Sintomas GI em geral"], ["5.7", "Sintomas graves"]], ["gorgojo2023"]),
        it("5.2", "Constipação e diarreia", "Reúne os achados sobre constipação e diarreia e seu manejo nutricional.", "prisão de ventre, intestino preso, evacuação, fezes, intestino solto, trânsito intestinal, laxante", [["4.3", "Fibras"], ["4.2", "Hidratação"]], ["gorgojo2023"]),
        it("5.3", "Dispepsia e refluxo gastroesofágico", "Reúne os achados sobre dispepsia e refluxo e seu manejo nutricional.", "azia, queimação, má digestão, DRGE, pirose, estômago, empachamento, regurgitação", [["5.4", "Dor e desconforto abdominal"]], ["gorgojo2023"]),
        it("5.4", "Dor e desconforto abdominais", "Reúne os achados sobre dor e desconforto abdominal e seu manejo nutricional.", "cólica, distensão, inchaço, gases, flatulência, barriga, dor de barriga, desconforto", [["5.7", "Sintomas graves"], ["5.3", "Dispepsia e refluxo"]], ["gorgojo2023"]),
        it("5.5", "Saciedade precoce", "Reúne os achados sobre saciedade precoce e seu manejo nutricional.", "plenitude, empachamento, comer pouco, estufamento, fome, apetite, porções pequenas", [["1.6", "Efeitos sobre apetite e saciedade"], ["4.5", "Outras estratégias"]], ["gorgojo2023"]),
        it("5.6", "Sintomas graves", "Sinais e sintomas gastrointestinais graves e critérios para encaminhamento.", "alerta, sinais de alarme, encaminhamento, pancreatite, vesícula, obstrução, gastroparesia, desidratação grave, emergência", [["5.4", "Dor e desconforto abdominal"], ["5.1", "Náuseas e vômitos"]], ["gorgojo2023"])
      ]
    }
  ];

  // Figuras ilustrativas //
  secoes[0].figura = {
  src: "Imagens/Imagem Seção 1.jpg",
  alt: "Infográfico comparando hormônios nativos GLP-1 e GIP (degradação rápida pela DPP-4, meia-vida curta) com agonistas de GLP-1/GIP (semaglutida, tirzepatida, liraglutida) modificados com ácido graxo e albumina, que resistem à DPP-4 e têm meia-vida prolongada.",
  legenda: "Comparação entre hormônios nativos e agonistas de GLP-1/GIP. Enquanto os hormônios naturais (GLP-1 e GIP) são rapidamente degradados pela enzima DPP-4, os medicamentos agonistas (ex.: semaglutida, tirzepatida, liraglutida) possuem uma cadeia de ácido graxo ligada à albumina, o que confere maior estabilidade e meia-vida prolongada no organismo.",
  fonte: "elaboração própria com base em Memel et al. (2025), Dias et al. (2025) e McGuane et al. (2026)."
};

secoes[1].figura = {
  src: "Imagens/Imagem Seção 2.png",
  alt: "Infográfico em formato de mapa mental com o tema central 'Avaliação nutricional de usuários de receptores de GLP-1 e/ou GIP'. A partir do centro, seis ramificações detalham os itens a avaliar: 1) Antropometria e composição corporal (peso, IMC, circunferência da cintura, trajetória ponderal, composição corporal); 2) Atividade física (nível atual, comorbidades e fragilidades, teste de força/funcional); 3) Hidratação (ingestão diária de 2 a 2,5 L, perdas por vômitos/diarreia, sinais de depleção); 4) Sinais e sintomas colaterais (náusea, vômito, diarreia, constipação, plenitude, refluxo, eructação; rastrear frequência, intensidade e origem; sinais graves como dor abdominal, sangramento e perda de peso inexplicada); 5) Inadequações nutricionais (grupos de risco como idosos e pós-bariátricos; exames de ferro, vitamina D, B12, cálcio, magnésio, zinco, tiamina, folato e potássio; triagem PG-SGA SF); 6) Consumo alimentar (ingestão habitual, padrão de refeições, aversões/intolerâncias/alergias e histórico gastrointestinal).",
  legenda: "Mapa mental da avaliação nutricional de usuários de receptores de GLP-1 e/ou GIP. O infográfico detalha seis eixos essenciais da anamnese clínica: antropometria e composição corporal, atividade física, hidratação, sinais e sintomas colaterais, inadequações nutricionais e consumo alimentar, com orientações específicas sobre o que avaliar em cada tópico.",
  fonte: "elaboração própria com base em Arslan (2026), Dobbie et al. (2026), Memel et al. (2025), Santic et al. (2026), Simancas-Racines et al. (2026), Urbina et al. (2026) e Zambrano-Villacres et al. (2026)."
};

secoes[2].figura = {
  src: "Imagens/Imagem Seção 3.png",
  alt: "Ilustração esquemática sobre preservação de massa muscular. No centro, um corpo estilizado mostra tecido adiposo e massa muscular. À esquerda, o bloco Avaliação exibe exames DXA, BIA, fita métrica, prancheta e uma balança de proporção 3:1. À direita, o bloco Nutrição mostra um prato com proteínas e uma molécula de leucina. Abaixo, o bloco Exercício Físico exibe faixa elástica, halteres, dinamômetro e o teste de sentar e levantar. No topo, um quadro destaca os grupos de risco.",
  legenda: "Preservação de massa muscular em usuários de GLP1/GIP-RA. O esquema integra os eixos de avaliação (DXA, BIA e circunferência da cintura), nutrição (priorização proteica e leucina) e exercício físico (treino resistido e testes funcionais), com alerta para grupos de risco.",
  fonte: "elaboração própria com base em Arslan (2026), Dobbie et al. (2026), Korus et al. (2025), McGuane et al. (2026), Memel et al. (2025), Mozaffarian et al. (2025), Paulo et al. (2026), Santic et al. (2026), Sawicka-Gutaj et al. (2026) e Zambrano-Villacres et al. (2026)."
};

secoes[3].figura = {
  src: "Imagens/Imagem Seção 4.png",
  alt: "Infográfico em formato de roda dividido em cinco fatias. A fatia azul destaca Macro e micronutrientes com um prato equilibrado. A fatia rosa mostra Hidratação com garrafa de água e eletrólitos. A fatia verde-clara aponta para Suplementação terapêutica com frascos de vitaminas. A fatia roxa detalha Outros cuidados com ícones de sono, estresse, entrevista motivacional e calendário. A fatia amarela exibe Fibras com frutas, aveia e psyllium. O centro contém o título do infográfico.",
  legenda: "Terapia nutricional em usuários de GLP1/GIP-RA. A roda integra os cinco pilares do suporte nutricional: macro e micronutrientes, hidratação, suplementação terapêutica, fibras e outros cuidados (sono, estresse, aconselhamento e reavaliações).",
  fonte: "elaboração própria com base em Al-Najim et al. (2025), Arslan (2026), Dias et al. (2025), Dobbie et al. (2026), Korus et al. (2025), McGuane et al. (2026), Memel et al. (2025), Mozaffarian et al. (2025), Pardali et al. (2026), Santic et al. (2026), Sibal et al. (2025), Simancas-Racines et al. (2026) e Zambrano-Villacres et al. (2026)."
};

secoes[4].figura = {
  src: "Imagens/Imagem Seção 5.png",
  alt: "Fluxograma dividido em três blocos. O bloco superior esquerdo lista Medidas Gerais como refeições pequenas e ingestão lenta. O bloco inferior esquerdo destaca Sinais de Alarme em vermelho, como vômitos persistentes e desidratação. O grande bloco à direita detalha o Manejo Específico por Sintoma para náusea, constipação, dispepsia, dor abdominal e saciedade precoce.",
  legenda: "Manejo nutricional de sintomas gastrointestinais em usuários de GLP1/GIP-RA. O quadro divide-se em medidas gerais, manejo específico por sintoma (náusea, constipação, refluxo, dor e saciedade precoce) e sinais de alarme que exigem encaminhamento médico.",
  fonte: "elaboração própria com base em Al-Najim et al. (2025), Dias et al. (2025), Dobbie et al. (2026), McGuane et al. (2026), Mozaffarian et al. (2025), Pardali et al. (2026), Paulo et al. (2026), Saha, Kamalumpundi e Codipilly (2025), Santos e Castro (2025), Wharton et al. (2022) e Zambrano-Villacres et al. (2026)."
};

/* ============================================================
   CONTEÚDO DA SEÇÃO 1 — AGONISTAS DE GLP-1 E GIP
   ============================================================ */

/* ---------- 1.1 Aspectos fisiológicos ---------- */
secoes[0].itens[0].corpo = [
  {
    paragrafos: [
      "O peptídeo semelhante ao glucagon-1 (GLP-1) é um hormônio incretínico de 30 aminoácidos, produzido pelas células L do intestino. O polipeptídeo insulinotrópico dependente de glicose (GIP) é secretado pelas células K do intestino delgado proximal [4,9]. Ambos são liberados em resposta à ingestão de nutrientes e potencializam a secreção de insulina pelas células β-pancreáticas quando a glicemia está elevada [13]. A ligação ao receptor de GLP-1 (GLP-1R) inibe a secreção de glucagon, retarda o esvaziamento gástrico e reduz o apetite [9,13].",
      "A variedade de efeitos do GLP-1 decorre da ampla distribuição de seus receptores, presentes no intestino, no hipotálamo, nos nervos vagos aferentes e no tronco encefálico; a presença no fígado segue incerta. No músculo esquelético, o GLP-1 eleva a expressão de GLUT4, a captação de glicose e a síntese de glicogênio e, em estudos pré-clínicos, foi relacionado à biogênese mitocondrial e à maior tolerância ao exercício [9]. O GIP tem ações parcialmente sobrepostas, com atividade glucagonotrópica durante a hipoglicemia, maior sensibilidade à insulina nos adipócitos e participação na remodelação óssea [13]; também atua na redução da lipogênese, na oxidação de ácidos graxos e na regulação do tecido adiposo [4,8].",
      "Os agonistas terapêuticos diferem do hormônio nativo por cadeias laterais de ácidos graxos e pela ligação à albumina. Essas características conferem resistência à degradação pela dipeptidil peptidase-4 (DPP-4) e meias-vidas prolongadas, o que viabiliza doses diárias (liraglutida) ou semanais (semaglutida e tirzepatida). A aplicação subcutânea leva os fármacos à circulação sistêmica sem passar pelo trato gastrointestinal (TGI) [8]. Por isso, produzem efeitos mais intensos e duradouros que a secreção fisiológica."    ]
  }
]
secoes[0].itens[0].pontos = [
  "GLP-1 (células L) e GIP (células K) são incretinas liberadas após a ingestão de nutrientes [4,9].",
  "O GLP-1 inibe o glucagon, retarda o esvaziamento gástrico e reduz o apetite; o GIP tem ações parcialmente sobrepostas e atua no tecido adiposo e ósseo [9,13].",
  "Os agonistas resistem à DPP-4, o que permite doses diárias ou semanais [8]."
];

secoes[0].itens[0].lacunas = [
  "A presença de GLP-1R no tecido hepático segue incerta [9].",
  "Os efeitos musculares do GLP-1 (biogênese mitocondrial, tolerância ao exercício) provêm de estudos pré-clínicos [9]."
];
secoes[0].itens[0].divergencias = [];

/* ---------- 1.2 Mecanismos de ação ---------- */
secoes[0].itens[1].corpo = [
  {
    paragrafos: [
      "A redução de peso resulta, primariamente, da menor ingestão energética, provocada por ações centrais e por ações periféricas no intestino que se sobrepõem [8,10]. No sistema nervoso central, a ativação de receptores no hipotálamo e no tronco encefálico reduz os sinais de fome e amplia a saciedade. A ligação no núcleo do trato solitário eleva a atividade serotoninérgica e diminui a alimentação hedônica, enquanto o hipotálamo aumenta os peptídeos anorexígenos, diminui os orexígenos e libera hormônio liberador de corticotropina (CRH), hormônio liberador de tirotropina (TRH) e ocitocina [8]. Em neuroimagem, ínsula, amígdala, putame e córtex orbitofrontal, regiões ligadas ao apetite e à recompensa, apresentaram alterações, em linha com a menor preocupação com comida descrita pelos usuários [10].",
      "No TGI, o principal efeito é o retardo do esvaziamento gástrico, mediado por neurônios aferentes vagais e centrais (área postrema e núcleo do trato solitário), com reflexo vago-vagal que inibe a motilidade e eleva o tônus pilórico [8,11]. A plenitude pós-prandial prolongada reduz a fome e o tamanho das refeições. A magnitude desse efeito é discutível e depende da técnica usada: com cintilografia, a meia-vida de esvaziamento foi de cerca de 138 minutos contra 95 minutos no placebo; com paracetamol, não houve atraso significativo [8]. Há ainda possibilidade de taquifilaxia, e o impacto na perda de peso a longo prazo é incerto. Os fármacos também modulam grelina, peptídeo YY (PYY) e colecistoquinina (CCK); a supressão da CCK reduz a contratilidade da vesícula biliar e pode contribuir para colelitíase [8].",
      "Há, ainda, efeitos metabólicos: maior secreção de insulina dependente de glicose, supressão de glucagon, redução modesta de triglicerídeos e de lipoproteína de baixa densidade (LDL), menor lipogênese hepática e atenuação de processos inflamatórios. A tirzepatida soma a ativação do receptor de GIP, com efeitos complementares na secreção de insulina, no metabolismo do tecido adiposo e na perda de peso [8]. A eficácia aumenta com o número de receptores incretínicos envolvidos: 7,03 kg com monoagonistas e 11,07 kg com duplo-agonistas em 52 semanas [8]. Como o agonismo adicional do GIP não eliminou os eventos gastrointestinais, o manejo digestivo continua necessário, embora a hipótese de ampliação da resposta emética central ainda se apoie em evidência pré-clínica [11,13]. O GIP não inibe fortemente o esvaziamento gástrico [21].",
      "A resposta varia entre indivíduos. Reduções de cerca de 300 kcal/dia na ingestão energética são relatadas, com grande variabilidade [5]. O efeito máximo é menor com a idade (queda de 26,2% na redução ponderal ao avançar de 40 para 50 anos) [6]. Sexo feminino, menor hemoglobina glicada (HbA1c) e ausência de hipertensão arterial sistêmica (HAS) predizem maior resposta à tirzepatida; sexo feminino, idade mais jovem e IMC basal mais elevado predizem maior resposta à semaglutida [10]. A composição da dieta modula as incretinas endógenas, mas não há comprovação de que altere a resposta aos fármacos [11]."
    ]
  }
];
secoes[0].itens[1].pontos = [
  "A perda de peso decorre, sobretudo, da menor ingestão energética, por ações centrais (hipotálamo, tronco encefálico) e intestinais [8,10].",
  "O retardo do esvaziamento gástrico reduz o tamanho das refeições e explica boa parte dos sintomas gastrointestinais [8,11].",
  "Duplo-agonistas superam monoagonistas em 52 semanas (11,07 kg contra 7,03 kg) [8]."
];
secoes[0].itens[1].lacunas = [
  "A magnitude do retardo gástrico varia conforme a técnica (cintilografia contra paracetamol), e a taquifilaxia pode limitar o efeito a longo prazo [8].",
  "Não está comprovado que a composição da dieta altere a resposta aos fármacos [11]."
];
secoes[0].itens[1].divergencias = [];

/* ---------- 1.3 Liraglutida ---------- */
secoes[0].itens[2].corpo = [
  {
    paragrafos: [
      "A liraglutida, de aplicação diária, ocupa o extremo inferior de eficácia entre os agonistas abordados. Na modelagem de Guo et al. [6], o efeito máximo foi de 4,25 kg, com redução de 4,03 kg em relação ao placebo em 52 semanas. Em contrapartida, teve o início de ação mais rápido do grupo: 80% do efeito máximo foi atingido na semana 17. O efeito foi sensível à idade, com perda estimada de 10,1 kg aos 30 anos contra 3,31 kg aos 60 [6]. Em termos percentuais, a redução chega a 5,8% do peso corporal com 3,0 mg/dia, resultado inferior ao da semaglutida e da tirzepatida [8].",
      "Na composição corporal, observa-se redução da massa adiposa total e da gordura visceral, subcutânea e hepática, mesmo em ensaios curtos (12 semanas, até 1,8 mg) com perda de peso inferior a 5%. Com 3,0 mg, associada à dieta hiperproteica de muito baixa caloria e a exercícios físicos, a perda se aproximou de 24% do peso corporal, valor próximo ao da gastrectomia vertical, porém com massa magra melhor preservada. A liraglutida obteve maior redução individual de peso aos 12 meses, mas também se associou a queda mais acentuada de massa magra em um estudo de longo prazo, o que pode justificar monitoramento mais rigoroso [16]. Em ressonância magnética da coxa, o fármaco reduziu a infiltração gordurosa muscular apesar da menor massa tecidual, o que desloca a leitura do achado do volume para a qualidade do músculo [14]. A inclusão de exercício foi associada à preservação óssea e à melhora da aptidão física [14,16].",
      "Quanto à ingestão, observou-se queda de 30% em comparação à restrição calórica isolada, em ensaio de 14 semanas com diários alimentares com pesagem dos alimentos [17]. A incidência de eventos gastrointestinais foi relevante, com risco relativo de náusea de 2,72 [6]. A descontinuação por esses eventos varia de 3% a 10%, com predomínio de dor abdominal [11]; entre os eventos graves constam cálculos biliares e gastroenterite, o que justifica monitoramento clínico durante a titulação [15]. Após a suspensão, o reganho médio em meta-análise de ensaios clínicos randomizados (ECRs) foi de 2,20 kg, menor que o observado com semaglutida ou tirzepatida, o que acompanha a menor perda inicial [8]."
    ]
  }
];
secoes[0].itens[2].pontos = [
  "Menor eficácia (até 5,8% do peso corporal) e início de ação mais rápido que semaglutida e tirzepatida [6,8].",
  "Reduz massa adiposa e infiltração gordurosa muscular; exercício favorece a preservação óssea e a aptidão física [14,16].",
  "Descontinuação por eventos adversos de 3% a 10%; reganho médio de 2,20 kg após a suspensão [8,11]."
];
secoes[0].itens[2].lacunas = [
  "A comparação entre fármacos deriva de modelos farmacodinâmicos e de revisões, sem ensaios diretos entre eles [6].",
  "As evidências sobre composição corporal vêm de estudos pequenos, nos quais dieta e exercício pesam tanto quanto o medicamento [16]."
];
secoes[0].itens[2].divergencias = [];

/* ---------- 1.4 Semaglutida ---------- */
secoes[0].itens[3].corpo = [
  {
    paragrafos: [
      "A semaglutida situa-se entre a liraglutida e a tirzepatida em desempenho. A forma injetável mostrou relação dose-resposta clara: com 1,0 mg, a redução foi de 5,77 kg em 26 semanas e de 7,57 kg em 52 semanas (49,3% e 64,7% do efeito máximo), e a perda em 52 semanas variou de 1,21 kg a 9,05 kg conforme a dose. A formulação oral teve menor efeito, de 4 a 7 kg [6]. Em percentual, a perda média máxima é de 14,8% [8], e o ensaio Semaglutide Treatment Effect in People With Obesity (STEP-1) registrou redução de cerca de 15% em 68 semanas, reproduzida em pessoas com diabetes, na manutenção e no seguimento de 104 semanas [14].",
      "Na distribuição da perda entre compartimentos, a análise exploratória do STEP-1 por densitometria por dupla emissão de raios X (DXA) apontou queda de 19,3% da massa adiposa total, de 27,4% da gordura visceral e de 9,7% da massa magra, com aumento de 3 pontos percentuais na proporção de massa magra no peso corporal [14]. Estudos menores convergem: em 24 semanas, a semaglutida oral (14 mg/dia) e a subcutânea (1 mg/semana) reduziram cerca de 10% do peso, com perda de massa adiposa de 8,0 e 8,5 kg e de massa magra de 0,7 e 1,7 kg; em análise retrospectiva, a massa gorda caiu mais de três vezes a magra e a força de preensão permaneceu estável; e, em ensaio piloto de 12 semanas, a semaglutida isolada rendeu perda de cerca de 6 kg, enquanto a dieta de muito baixa caloria, isolada ou combinada, rendeu cerca de 13 kg, sem diferença significativa na massa magra entre os grupos [16]. Houve também estudos com alterações mínimas de composição, o que reforça a heterogeneidade do conjunto [16].",
      "A melhor resposta individual foi associada ao sexo feminino (perda 48% maior em kg), à idade inferior a 55 anos (24% maior do que em ≥ 75 anos) e ao IMC basal ≥ 40 kg/m² (23% maior do que < 30 kg/m²) em análises brutas [10]. Contudo, outra meta-análise não encontrou efeito significativo de peso e IMC basais, o que mostra que os resultados dependem do método e da população [6]. Quanto à ingestão, a redução média é de aproximadamente 284 kcal/dia [5], e formulações orais ou doses maiores chegaram, no curto prazo, a quedas próximas de um quarto do consumo basal [2].",
      "Sobre segurança, a semaglutida associou-se mais a náusea, vômito, constipação e diarreia, com descontinuação de 1% a 7% [11] ou de 4,5% a 16,6% em ensaios agrupados [15]. O risco relativo de náusea foi de 5,34 na forma oral e de 2,55 na injetável, e o de abandono foi o maior do grupo na forma oral [6]. Eventos graves foram raros, com casos isolados de insuficiência renal aguda (IRA) e pancreatite [15]. Em farmacovigilância, a semaglutida teve o maior risco de eventos ligados à perda de fluidos [1]. A suspensão gerou reganho médio de 11,6 pontos percentuais na extensão do STEP-1 [21] e de 9,69 kg em meta-análise que agrupou semaglutida e tirzepatida [8]."
    ]
  }
];
secoes[0].itens[3].pontos = [
  "Há relação dose-resposta clara; a perda média máxima é de 14,8% do peso, e a forma oral tem menor efeito (4 a 7 kg) [6,8].",
  "No STEP-1 (DXA), a perda foi predominantemente de massa adiposa (19,3%), com 9,7% de massa magra [14].",
  "Atenção à hidratação: a semaglutida teve o maior risco de eventos ligados à perda de fluidos [1]."
];
secoes[0].itens[3].lacunas = [
  "O conjunto de estudos sobre composição corporal é pequeno e usa métodos distintos (DXA e bioimpedância elétrica [BIA]); os ensaios raramente relatam gordura e massa magra separadamente [5,16].",
  "A relação dose-resposta sugere ajustar as expectativas à dose em uso [6]."
];
secoes[0].itens[3].divergencias = [];

/* ---------- 1.5 Tirzepatida ---------- */
secoes[0].itens[4].corpo = [
  {
    paragrafos: [
      "A tirzepatida, agonista duplo de GLP-1R e GIPR, apresentou o maior efeito sobre o peso entre os fármacos analisados, embora com início de ação mais lento. Estimou-se redução superior a 13 kg em 52 semanas (doses de 5 a 15 mg), com tempo até metade do efeito de 19,5 semanas e platô apenas na semana 46 [6]. Nos ensaios descritos, a perda foi de 15% a 21% do peso em 72 semanas, conforme a dose [14], chegando a 17,8% com 15 mg [8]; a perda máxima média é de 20,8%, com redução de cerca de 348 kcal/dia na ingestão [5]. Em meta-análise em rede de 76 ensaios, a tirzepatida registrou a maior redução ponderal (até 14,03 kg) [21]. Entre os preditores de melhor resposta estão o sexo feminino (2,4 vezes mais chances de atingir 20% de perda ponderal), HbA1c basal mais baixa, ausência de HAS e alanina aminotransferase (ALT) mais baixa [10]. Em estudo retrospectivo com apoio estruturado ao estilo de vida, a perda em três meses foi de 8,8%, com mais de um terço dos pacientes ultrapassando 15% [16].",
      "A maior magnitude da perda coloca a composição corporal no centro da análise. Na subanálise por DXA dos Studies of Tirzepatide in Participants with Obesity (SURMOUNT-1), cerca de três quartos da perda de peso foram de gordura (aproximadamente 15,9 kg) e um quarto de tecido mole magro (próximo de 5,6 kg), proporção coerente com outras intervenções de emagrecimento, mas que, em valor absoluto, pode ser clinicamente relevante em idosos e em fenótipos de alto risco [14]. Outras fontes atribuem 25,7% da perda ponderal à massa magra [1] e relatam queda absoluta de 8,5% da massa magra total [11]. Dados de ressonância do ensaio SURPASS-3 indicaram menos gordura hepática e abdominal e, em análise posterior, menor volume muscular com melhora da infiltração gordurosa, o que indica que a redução de volume não equivale, necessariamente, a pior qualidade muscular [14].",
      "A tolerabilidade pede leitura cuidadosa. A tirzepatida teve os maiores riscos relativos de vômito, constipação e diarreia, mas o menor risco de abandono [6]. Há menor tolerância nas doses de 10 a 15 mg, principalmente no escalonamento [15], e descontinuação de cerca de 10% com 15 mg, com frequências	de náusea, diarreia e vômito próximas às da semaglutida no SURPASS-2 [11]. O agonismo	de GIP não eliminou os eventos digestivos, e a retirada do fármaco levou a reganho substancial no SURMOUNT-4 [11,21].",
      "Duas implicações merecem destaque. Primeiro, a maior eficácia amplia a necessidade	de proteína,	de exercício resistido	e	de monitoramento funcional,	pois	a mesma proporção	de massa magra representa mais quilos perdidos [14]. Segundo,	não há comparação direta	de desfechos	de micronutrientes entre monoagonistas	e agonistas duais, de modo que	a escolha do fármaco não pode, por ora, ser orientada por esse critério [18]." ]
  }
];
secoes[0].itens[4].pontos = [
  "Maior eficácia entre os fármacos analisados (15% a 21% do peso em 72 semanas) e início de ação mais lento [6,14].",
  "Cerca de três quartos da perda são de gordura e um quarto de massa magra (SURMOUNT-1) [14].",
  "O agonismo de GIP não elimina os eventos gastrointestinais, e a suspensão leva a reganho substancial [11,21]."
];
secoes[0].itens[4].lacunas = [
  "Os estudos divergem quanto à fração de massa magra na perda (25,7% da perda ponderal em uma fonte; queda absoluta de 8,5% da massa magra total em outra) [1,11].",
  "Não há comparação direta de micronutrientes entre monoagonistas e agonistas duais [18]."
];
secoes[0].itens[4].divergencias = [];

/* ---------- 1.6 Efeitos sobre apetite, saciedade e ingestão alimentar ---------- */
secoes[0].itens[5].corpo = [
  {
    paragrafos: [
      "A redução da ingestão energética total é estimada em 16% a 39% em relação ao placebo [3,10,14,17]. Outras revisões apontam intervalos de cerca de 16% a 40% [18] e de 15% a 30%, com valores até 40% em outros estudos [21]. Estudos de buffet mostraram menos calorias por ocasião e melhor controle alimentar com semaglutida e liraglutida [2]. Em termos absolutos, cita-se redução de cerca de 300 kcal/dia [5] e queda de 30% da ingestão com liraglutida em comparação à restrição calórica isolada [17]; alguns pacientes podem consumir menos de 800 kcal/dia no início do tratamento [1].",
      "O efeito sobre o comportamento alimentar inclui menor preocupação com comida (food noise, ou ruído alimentar), menor alimentação emocional em resposta a estímulos externos, menor compulsão alimentar e menor desejo por doces, salgados, alimentos ricos em amido e em gordura [3,10]. Há também menor desinibição alimentar, sem aumento da restrição cognitiva, e maior atenção aos sinais de fome e saciedade [5]. As mudanças de preferências alimentares são menos documentadas e variam entre estudos; a náusea pode despertar desejo por alimentos de conforto com açúcares ou carboidratos refinados. Com a fome reduzida, alguns indivíduos passam várias horas sem comer, o que pode levar à ingestão insuficiente de nutrientes ou à escolha compensatória por carboidratos refinados [10]. Em dados de compras, os usuários economizaram cerca de 5,3% com alimentos em seis meses, sobretudo em produtos calóricos e palatáveis, e os padrões voltaram ao anterior após a suspensão do fármaco, o que sugere efeito farmacológico, e não mudança duradoura de preferência [11].",
      "Quanto aos macronutrientes, há estudos sem diferença entre grupos e outros com reduções de gorduras, carboidratos e proteínas [3], além de mudanças pequenas, porém favoráveis, na densidade energética [2]. Em uma coorte, usuários de agonistas duais consumiram menos carboidratos e fibras, mesmo com maior ingestão proteica [7]. Para o consenso de especialistas, a ingestão de todos os macronutrientes diminui, e a proteína adequada segue essencial para a massa muscular [5]. O aconselhamento nutricional modificou esse cenário em um dos estudos descritos: houve maior redução de açúcares adicionados e maior aumento da ingestão de proteínas do que com o fármaco isolado [10].",
      "As estimativas devem ser lidas com prudência: recordatórios de 24 horas, diários alimentares relatados e questionários de apetite são vulneráveis à subnotificação, enquanto diários pesados e verificados por nutricionista são mais confiáveis [17]. A média de 753 kcal/dia e 33,4 g de proteína em uma coorte, obtida por diários de 48 horas em voluntários, é bem inferior ao esperado pelas reduções relativas dos ensaios, e os autores reconhecem viés de relato e de seleção [7]. Ainda assim, as fontes convergem quanto à queda da ingestão, ao risco de proteína e micronutrientes insuficientes e à pobreza qualitativa da dieta, o que sustenta a prioridade da densidade nutricional e da distribuição proteica ao longo do dia [11]."
    ]
  }
];
secoes[0].itens[5].pontos = [
  "A ingestão energética cai entre 16% e 39% em relação ao placebo (cerca de 300 kcal/dia), com grande variabilidade [3,5,10,14,17].",
  "O efeito inclui menos \"ruído alimentar\", menor compulsão e menor desejo por alimentos palatáveis, mas pode haver ingestão insuficiente de nutrientes [3,10].",
  "Aconselhamento nutricional pode melhorar a qualidade da dieta em relação ao fármaco isolado [10]."
];
secoes[0].itens[5].lacunas = [
  "Apenas dois dos estudos revisados sobre ingestão envolveram nutricionistas [3].",
  "Faltam ensaios que mostrem se estratégias nutricionais específicas melhoram a persistência, reduzem eventos adversos ou preservam a massa livre de gordura [21].",
  "As orientações sobre apetite e saciedade não podem ser consideradas comprovadas [21]."
];
secoes[0].itens[5].divergencias = [];

/* ============================================================
   CONTEÚDO DA SEÇÃO 2 — AGONISTAS DE GLP-1 E GIP
   ============================================================ */

  window.SITE = { config: config, secoes: secoes, referencias: referencias };
})();
