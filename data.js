/* =====================================================================
   CONTEÚDO DO SITE 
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
      pontos: [],
      corpo: [],
      lacunas: [],
      divergencias: [],
      figura: null,
      quadro: null,
    };
  }

  var secoes = [
    {
      id: "1",
      titulo: "Agonistas de GLP-1 e GIP",
      curto: "GLP-1 e GIP",
      descricao: "Aspectos fisiológicos dos receptores de GLP-1 e GIP, mecanismos de ação e características de liraglutida, semaglutida e tirzepatida.",
      itens: [
        it("1.1", "Aspectos fisiológicos", "Reúne o papel fisiológico dos hormônios GLP-1 e GIP (polipeptídeo insulinotrópico dependente de glicose) e de seus receptores.", "incretinas, hormônios intestinais, GLP-1R, GIPR, fisiologia, receptor, glucagon, insulina", [["1.2", "Segue para o mecanismo de ação"]], ["dias2025", "memel2025", "saha2025", "mcguane2026"]),
        it("1.2", "Mecanismos de ação", "Descreve como os agonistas dos receptores de GLP-1 e GIP atuam no organismo.", "mecanismo, farmacologia, agonista, receptor, esvaziamento gástrico, ação central", [["1.1", "Base fisiológica dos receptores"], ["1.6", "Efeitos sobre apetite e saciedade"]], ["mcguane2026", "mozaffarian2025", "pardali2026", "saha2025", "dobbie2026", "guo2025", "zambranovillacres2026"]),
        it("1.3", "Liraglutida", "Características da liraglutida, agonista do receptor de GLP-1.", "Saxenda, Victoza, medicamento, fármaco, diária", [["1.4", "Outro agonista de GLP-1"], ["1.5", "Agonista dual GLP-1/GIP"]], ["guo2025", "mcguane2026", "sawickagutaj2026", "santic2026", "sibal2025", "pardali2026", "santos2025"]),
        it("1.4", "Semaglutida", "Características da semaglutida, agonista do receptor de GLP-1.", "Ozempic, Wegovy, Rybelsus, medicamento, fármaco, semanal", [["1.3", "Outro agonista de GLP-1"], ["1.5", "Agonista dual GLP-1/GIP"]], ["guo2025", "mcguane2026", "santic2026", "sawickagutaj2026", "mozaffarian2025", "dobbie2026", "arslan2026", "pardali2026", "santos2025", "alnajim2025", "zambranovillacres2026"]),
        it("1.5", "Tirzepatida", "Características da tirzepatida, agonista dos receptores de GLP-1 e GIP.", "Mounjaro, Zepbound, dual, incretina, medicamento, fármaco, semanal", [["1.3", "Agonista de GLP-1"], ["1.4", "Agonista de GLP-1"]], ["guo2025", "santic2026", "mcguane2026", "dobbie2026", "zambranovillacres2026", "mozaffarian2025", "sawickagutaj2026", "alnajim2025", "pardali2026", "simancas2026"]),
        it("1.6", "Efeitos sobre apetite, saciedade e ingestão alimentar", "Reúne os achados sobre apetite, saciedade e ingestão alimentar durante o tratamento.", "fome, apetite, saciedade, ingestão alimentar, consumo, comer menos, redução da ingestão, comportamento alimentar", [["2.2", "Como avaliar o consumo alimentar"], ["5.5", "Saciedade precoce como sintoma"]], ["christensen2024", "mozaffarian2025", "santic2026", "sibal2025", "simancas2026", "zambranovillacres2026", "arslan2026", "dobbie2026", "alnajim2025", "pardali2026", "korus2026"])
      ],
    },
    {
      id: "2",
      titulo: "Avaliação nutricional",
      curto: "Avaliação",
      descricao: "Parâmetros para avaliar o estado nutricional do usuário antes e durante o tratamento.",
      itens: [
        it("2.1", "Antropometria e composição corporal", "Medidas antropométricas e métodos de avaliação da composição corporal.", "peso, IMC, circunferência, cintura, bioimpedância, DEXA, massa magra, massa gorda, medidas, balança", [["3.1", "Alterações da composição durante o tratamento"]], ["santic2026", "dobbie2026", "mozaffarian2025", "memel2025", "mcguane2026", "arslan2026"]),
        it("2.2", "Consumo alimentar", "Instrumentos e achados sobre o consumo alimentar de usuários.", "recordatório, diário alimentar, frequência alimentar, dieta, calorias, energia, ingestão", [["2.3", "Ingestão de proteína"], ["1.6", "Efeitos sobre a ingestão"]], ["zambranovillacres2026", "mcguane2026", "dobbie2026", "christensen2024", "korus2026", "pardali2026"]),
        it("2.3", "Ingestão proteica", "Avaliação da ingestão de proteína.", "proteína, proteica, aminoácidos, g/kg, whey, carne, ovos, laticínios", [["3.4", "Proteína e distribuição ao longo do dia"], ["4.1", "Conduta com macro e micronutrientes"]], ["santic2026", "korus2026", "urbina2026", "arslan2026", "zambranovillacres2026"]),
        it("2.4", "Hidratação", "Avaliação do estado de hidratação e da ingestão de líquidos.", "água, líquidos, desidratação, sede, ingestão hídrica, urina", [["4.2", "Conduta de hidratação"]], ["alnajim2025", "dobbie2026", "mozaffarian2025", "urbina2026"]),
        it("2.5", "Sinais e sintomas gastrointestinais", "Como investigar sinais e sintomas gastrointestinais na avaliação.", "sintomas, náusea, constipação, diarreia, refluxo, anamnese, triagem, GI", [["5.6", "Sintomas GI em geral"]], ["mcguane2026", "mozaffarian2025", "saha2025", "zambranovillacres2026", "pardali2026", "paulo2026", "dobbie2026"]),
        it("2.6", "Risco de inadequações nutricionais", "Identificação do risco de inadequações de nutrientes durante o tratamento.", "deficiência, micronutrientes, vitaminas, minerais, ferro, vitamina D, B12, cálcio, inadequação, risco nutricional", [["4.1", "Conduta com macro e micronutrientes"], ["4.4", "Suplementação"]], ["mozaffarian2025", "arslan2026", "alnajim2025", "mcguane2026", "pardali2026", "sibal2025", "urbina2026", "santic2026", "simancas2026", "zambranovillacres2026"]),
        it("2.7", "Exercício físico", "Avaliação da prática de exercício físico e do nível de atividade.", "atividade física, treino, musculação, sedentarismo, resistido, aeróbico, condicionamento", [["3.5", "Exercício e preservação da massa muscular"]], ["dobbie2026", "santic2026", "mozaffarian2025", "memel2025"])
      ]
    },
    {
      id: "3",
      titulo: "Composição corporal e massa muscular",
      curto: "Massa muscular",
      descricao: "Alterações da composição corporal durante o tratamento, com foco na massa muscular e nas estratégias para preservá-la.",
      itens: [
        it("3.1", "Alterações da composição corporal durante o tratamento", "Reúne as mudanças de massa gorda e massa magra observadas durante o uso.", "massa magra, massa gorda, composição corporal, perda de peso, DEXA, bioimpedância", [["2.1", "Como medir a composição corporal"], ["3.2", "Perda de massa muscular"]], ["sawickagutaj2026", "arslan2026", "santic2026", "mcguane2026"]),
        it("3.2", "Perda de massa muscular", "Achados sobre a perda de massa muscular e seu impacto.", "sarcopenia, músculo, massa magra, perda muscular, força, funcionalidade, obesidade sarcopênica", [["3.3", "Estratégias nutricionais"], ["3.5", "Exercício e preservação"]], ["christensen2024", "korus2026", "dobbie2026", "zambranovillacres2026", "dias2025", "mozaffarian2025", "mcguane2026", "alnajim2025", "santic2026", "arslan2026", "pardali2026", "sibal2025", "paulo2026"]),
        it("3.3", "Estratégias nutricionais para preservar massa muscular", "Estratégias nutricionais para preservar a massa muscular.", "preservar músculo, dieta, estratégia, intervenção dietética, nutrição, plano alimentar", [["3.4", "Proteína e distribuição proteica"], ["4.1", "Terapia nutricional"]], ["paulo2026", "korus2026", "arslan2026", "memel2025", "santic2026"]),
        it("3.4", "Proteína e distribuição proteica", "Quantidade e distribuição da proteína ao longo do dia.", "proteína, refeições, distribuição, g/kg, leucina, whey, aminoácidos, café da manhã", [["2.3", "Avaliação da ingestão proteica"], ["4.1", "Terapia nutricional"]], ["mozaffarian2025", "arslan2026", "dias2025", "santic2026", "paulo2026", "memel2025"]),
        it("3.5", "Exercício e preservação da massa muscular", "Papel do exercício físico na preservação da massa muscular.", "treino de força, musculação, resistido, atividade física, exercício, hipertrofia", [["2.7", "Avaliação do exercício físico"], ["3.2", "Perda de massa muscular"]], ["dobbie2026", "santic2026", "mozaffarian2025", "mcguane2026", "memel2025", "paulo2026", "pardali2026"])
      ]
    },
    {
      id: "4",
      titulo: "Terapia nutricional",
      curto: "Terapia nutricional",
      destaque: true,
      descricao: "A leitura central do trabalho: conduta nutricional com macro e micronutrientes, hidratação, fibras, suplementação e outras estratégias.",
      itens: [
        it("4.1", "Macronutrientes e micronutrientes", "Orientações sobre macro e micronutrientes na terapia nutricional.", "carboidrato, proteína, gordura, lipídios, vitaminas, minerais, dieta, plano alimentar, calorias, energia, nutrientes, ferro, cálcio, vitamina D, B12", [["2.6", "Risco de inadequações"], ["3.4", "Proteína e distribuição"], ["4.4", "Suplementação"]], ["mozaffarian2025", "arslan2026", "korus2026", "simancas2026", "mcguane2026", "alnajim2025", "zambranovillacres2026", "santic2026"]),
        it("4.2", "Hidratação", "Orientações de hidratação durante o tratamento.", "água, líquidos, desidratação, ingestão hídrica, sede, bebidas", [["2.4", "Avaliação da hidratação"]], ["mozaffarian2025", "alnajim2025", "saha2025", "zambranovillacres2026"]),
        it("4.3", "Fibras", "Orientações sobre fibras alimentares.", "fibra alimentar, fibras solúveis, intestino, frutas, verduras, grãos integrais, psyllium, prisão de ventre", [["5.2", "Constipação e diarreia"]], ["alnajim2025", "korus2026", "mozaffarian2025", "zambranovillacres2026", "santic2026", "dias2025", "pardali2026"]),
        it("4.4", "Suplementação", "Orientações sobre suplementação nutricional.", "suplemento, polivitamínico, whey protein, vitamina D, B12, ferro, cálcio, multivitamínico, cápsulas", [["2.6", "Risco de inadequações"], ["4.1", "Macro e micronutrientes"]], ["arslan2026", "dias2025", "memel2025", "mozaffarian2025", "paulo2026", "santic2026", "sibal2025", "simancas2026", "urbina2026", "zambranovillacres2026"]),
        it("4.5", "Outros", "Outras estratégias de terapia nutricional que não se enquadram nos tópicos anteriores.", "outros, fracionamento, textura, tamanho das porções, comportamento alimentar, educação nutricional, adesão", [["4.1", "Macro e micronutrientes"], ["5.5", "Saciedade precoce"]], ["mozaffarian2025", "zambranovillacres2026", "christensen2024", "mcguane2026", "dobbie2026", "arslan2026"])
      ]
    },
    {
      id: "5",
      titulo: "Sintomas gastrointestinais",
      curto: "Sintomas GI",
      descricao: "Sintomas gastrointestinais associados ao tratamento e seu manejo nutricional.",
      itens: [
        it("5.1", "Náuseas e vômitos", "Reúne os achados sobre náuseas e vômitos e seu manejo nutricional.", "enjoo, vômito, náusea, êmese, mal-estar, enjoos, ânsia", [["1.6", "Efeitos sobre apetite e ingestão"], ["5.6", "Sintomas GI em geral"], ["5.7", "Sintomas graves"]], ["zambranovillacres2026", "saha2025", "mozaffarian2025", "paulo2026", "dobbie2026", "pardali2026", "wharton2022", "santic2026"]),
        it("5.2", "Constipação e diarreia", "Reúne os achados sobre constipação e diarreia e seu manejo nutricional.", "prisão de ventre, intestino preso, evacuação, fezes, intestino solto, trânsito intestinal, laxante", [["4.3", "Fibras"], ["4.2", "Hidratação"]], ["zambranovillacres2026", "paulo2026", "wharton2022", "mozaffarian2025", "pardali2026", "arslan2026", "mcguane2026", "saha2025", "dobbie2026"]),
        it("5.3", "Dispepsia e refluxo gastroesofágico", "Reúne os achados sobre dispepsia e refluxo e seu manejo nutricional.", "azia, queimação, má digestão, DRGE, pirose, estômago, empachamento, regurgitação", [["5.4", "Dor e desconforto abdominal"]], ["mozaffarian2025", "pardali2026", "wharton2022", "saha2025", "dobbie2026"]),
        it("5.4", "Dor e desconforto abdominais", "Reúne os achados sobre dor e desconforto abdominal e seu manejo nutricional.", "cólica, distensão, inchaço, gases, flatulência, barriga, dor de barriga, desconforto", [["5.7", "Sintomas graves"], ["5.3", "Dispepsia e refluxo"]], ["mozaffarian2025", "paulo2026", "wharton2022", "saha2025", "zambranovillacres2026"]),
        it("5.5", "Saciedade precoce", "Reúne os achados sobre saciedade precoce e seu manejo nutricional.", "plenitude, empachamento, comer pouco, estufamento, fome, apetite, porções pequenas", [["1.6", "Efeitos sobre apetite e saciedade"], ["4.5", "Outras estratégias"]], ["pardali2026", "mcguane2026", "wharton2022", "saha2025", "zambranovillacres2026"]),
        it("5.6", "Sintomas graves", "Sinais e sintomas gastrointestinais graves e critérios para encaminhamento.", "alerta, sinais de alarme, encaminhamento, pancreatite, vesícula, obstrução, gastroparesia, desidratação grave, emergência", [["5.4", "Dor e desconforto abdominal"], ["5.1", "Náuseas e vômitos"]], ["saha2025", "mozaffarian2025", "wharton2022", "zambranovillacres2026"])
      ]
    }
  ];

  // Figuras ilustrativas //
  secoes[0].figura = {
  src: "Imagens/Imagem Seção 1.png",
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

secoes[3].quadro = {
  id: "quadro-sintese",
  titulo: "Quadro-síntese - Terapia nutricional em usuários de GLP1/GIP-RAs",
  intro: "Resumo dos componentes da terapia nutricional e das recomendações reunidas nesta seção.",
  colunas: ["Componente", "Recomendação"],
  linhas: [
    ["Energia",
      "Piso energético individualizado: cerca de 1.200 kcal/dia (mulheres) e 1.500 kcal/dia (homens). Ajustar por idade, medidas antropométricas, nível de atividade física, velocidade de perda de peso e comorbidades. Déficit energético demasiado elevado indica risco de deficiência de micronutrientes e justifica considerar suplementação."],
    ["Proteína",
      "1,0 a 1,5 g/kg/dia de peso ajustado na perda de peso (mínimo de 60 g/dia); 1,6 g/kg/dia com treinamento estruturado ou déficit energético alto; 1,2 a 1,5 g/kg/dia em idosos. Realizar de 3 a 4 refeições com 0,3 a 0,4 g/kg; concentrar na primeira refeição; iniciar cada refeição pela proteína. Priorizar proteínas de alta qualidade e considerar suplementação oral quando apetite estiver muito reduzido."],
    ["Carboidratos",
      "Sem meta numérica; priorizar grãos integrais e alimentos minimamente processados e reduzir carboidratos refinados e bebidas açucaradas. Restrição moderada (< 130 g/dia) pode auxiliar nos níveis glicêmicos, mas reduz a fibra e aumenta o risco de constipação. Monitorar para evitar cetose, sobretudo em pessoas com diabetes."],
    ["Lipídios",
      "Sem meta numérica; evitar alimentos gordurosos durante náusea e preferir gorduras líquidas insaturadas; evitar frituras. Consumo elevado de gordura retarda o esvaziamento gástrico e piora náusea e plenitude."],
    ["Fibras",
      "≥ 25 g/dia (cerca de 12,6 g/1.000 kcal), com aumento gradual e líquidos adequados. Se constipação persistente, considerar prescrição de psyllium titulado."],
    ["Hidratação",
      "2,0 a 2,5 L/dia de líquidos, priorizando a água; evitar bebidas açucaradas, gaseificadas e alcóolicas."],
    ["Padrão alimentar",
      "Priorizar a densidade de nutrientes: frutas, vegetais, grãos integrais, leguminosas, proteínas magras, castanhas, sementes e óleos vegetais; reduzir ultraprocessados, carnes vermelhas e processadas."]
  ],
  fonte: "elaboração própria, a partir de [1,2,4,5,7,8,9,10,12,14,18,21]."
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
   SEÇÃO 2 — AVALIAÇÃO E MONITORAMENTO NUTRICIONAL
   ============================================================ */

/* ---------- 2.1 Antropometria e composição corporal ---------- */
secoes[1].itens[0].corpo = [
  {
    paragrafos: [
      "O acompanhamento deve incluir, além de peso corporal, IMC e circunferência da cintura (CC), a evolução do peso, a ingestão proteica, a variedade da dieta, os sintomas gastrointestinais, a atividade física, a força ou mobilidade, as comorbidades, a função renal e as deficiências nutricionais prévias. Medidas de composição corporal ajudam a reconhecer baixa massa magra ou obesidade sarcopênica [14]. O consenso de especialistas inclui a adiposidade central e a função muscular junto ao IMC, mas ressalva que acompanhar a composição corporal não é necessário para todos: BIA ou DXA ficariam como ferramentas de escalonamento. Como meta pragmática, propõe uma relação de cerca de 3:1 entre perda de gordura e de massa livre de gordura (a cada 4 kg perdidos, ao menos 3 kg de gordura e no máximo 1 kg de massa livre de gordura), com evidência limitada [5].",
      "Quanto ao método, a BIA é uma opção pragmática, de baixo custo e adequada a medidas repetidas; a pletismografia por deslocamento de ar pode ser alternativa para usuários de marca-passo ou desfibrilador implantado; a DXA é o padrão-ouro, porém mais cara e realizada, em geral, a cada um ou dois anos, intervalo que pode retardar a identificação da perda muscular. Nenhum desses métodos mede a qualidade ou a função do músculo, e, entre os testes de força, a preensão manual é menos sensível a mudanças [10]. A BIA é considerada a melhor ferramenta de acompanhamento longitudinal de menor ônus, mas a evidência direta com esses fármacos é majoritariamente observacional, e os resultados devem ser lidos como tendências em condições comparáveis, pois hidratação, aparelho e equações alteram a estimativa. A DXA fica reservada para situações em que a massa magra regional ou a densidade mineral óssea mudariam a conduta (idosos, mulheres na pós-menopausa, risco de fratura, suspeita de obesidade sarcopênica ou queda funcional sem explicação); ressonância magnética e tomografia ficam para pesquisa ou casos selecionados [14]. Na falta de DXA, equações antropométricas validadas ou a BIA podem estimar a massa magra, com menor confiabilidade quando o IMC ultrapassa 35 kg/m² [8].",
      "Para a periodicidade, propõe-se avaliação basal com DXA, se disponível, repetida entre 6 e 12 meses (ou antes, diante de declínio muscular importante), ou BIA inicial e, quando necessário, a cada 4 a 8 semanas, somada à força de preensão e a uma bateria curta de desempenho físico ou velocidade de marcha, com DXA anual, se viável. Diante de queda repetida da massa magra, da preensão ou do desempenho, deve-se revisar a ingestão de proteína, a distribuição das refeições, o exercício, a energia e as barreiras de tolerância [2]. A redução da massa livre de gordura ou do ângulo de fase pede reavaliação nutricional e funcional, e não o rótulo automático de sarcopenia [14]."
    ]
  }
];
secoes[1].itens[0].pontos = [
  "Combinar uma medida de composição corporal com uma medida funcional [2,5,14].",
  "A BIA é a opção mais pragmática para o seguimento; a DXA fica reservada a situações em que mudaria a conduta [10,14].",
  "Manter o mesmo método, com os mesmos instrumentos e sob condições semelhantes, é mais importante que escolher um método único e ideal [8,14]."
];
secoes[1].itens[0].lacunas = [
  "Apenas 22 de 46 estudos sobre massa magra usaram DXA, o que dificulta a comparação de resultados [8].",
  "Os intervalos de reavaliação são opinião de especialistas, sem ensaio que os compare [8]."
];
secoes[1].itens[0].divergencias = [];

/* ---------- 2.2 Consumo alimentar ---------- */
secoes[1].itens[1].corpo = [
  {
    paragrafos: [
      "O consumo alimentar é o ponto em que o efeito farmacológico sobre o apetite se traduz em risco nutricional. A ingestão habitual, o padrão de refeições, as aversões, as intolerâncias e o histórico gastrointestinal devem ser levantados antes do início do tratamento, para que a equipe tenha uma linha de base. Sem essa referência, a redução do apetite pode ser confundida com intercorrência clínica ou, ao contrário, uma ingestão insuficiente pode passar despercebida [21].",
      "Os dados quantitativos indicam redução expressiva e heterogênea. Em uma síntese, as reduções médias agrupadas foram de cerca de 17% para proteínas, 22,7% para lipídios e 12,2% para carboidratos, e a ingestão energética diária foi 524,6 kcal menor que a do placebo [8]. O consenso de especialistas refere diminuição de aproximadamente 300 kcal/dia, valor bem inferior ao anterior [5], e outra revisão cita faixa de 16% a 39% [3]. A magnitude do efeito depende, portanto, da população, do fármaco, da dose e do desenho dos estudos.",
      "A qualidade da dieta parece se alterar junto com a quantidade. Em uma coorte de usuários, a ingestão média foi de 753 kcal/dia, com 33,4 g de proteína e 7,2 g de fibras, com oscilação entre dias úteis e fins de semana [7]. Observa-se piora do padrão alimentar, com índices de qualidade mais baixos e menor aporte de micronutrientes, o que acompanha a redução do volume total [7]. A restrição não incide de forma uniforme: alimentos ricos em gordura e açúcar tendem a ser rejeitados, mas o mesmo ocorre com carnes e outros alimentos proteicos, de maior saciedade e mastigação mais demorada [11]. Na prática, o nutricionista deve acompanhar a ingestão longitudinalmente e de maneira individualizada."
    ]
  }
];
secoes[1].itens[1].pontos = [
  "Levantar o consumo habitual antes do início do tratamento, para ter linha de base [21].",
  "A redução da ingestão é expressiva e heterogênea (cerca de 300 a 525 kcal/dia, ou 16% a 39%) [3,5,8].",
  "A restrição pode atingir também fontes proteicas, e não apenas alimentos ricos em gordura e açúcar [11]."
];
secoes[1].itens[1].lacunas = [
  "Faltam estudos com amostras maiores e homogêneas para um acompanhamento mais seguro do consumo alimentar [3,5,7,8]."
];
secoes[1].itens[1].divergencias = [];

/* ---------- 2.3 Ingestão proteica ---------- */
secoes[1].itens[2].corpo = [
  {
    paragrafos: [
      "A redução da ingestão energética total coloca o usuário em risco de não atingir as metas de proteína. Em diferentes estudos, 43% dos usuários alcançaram 1,2 g/kg de proteína [14], menos de 10% atingiram a meta [7] e 58% ficaram abaixo do recomendado [19]. Esses dados divergem consideravelmente pelos critérios de cada fonte: o peso de referência variou entre peso atual, ajustado ou alvo, e, em valores absolutos, as metas proteicas podem ser discrepantes entre si.",
      "Por essa razão, a avaliação deve definir um peso de referência e registrar a ingestão absoluta em gramas por dia e por refeição, e não apenas em gramas por quilograma de peso atual, já que a ingestão tende a se concentrar no jantar [2,21]."
    ]
  }
];
secoes[1].itens[2].pontos = [
  "O déficit proteico é frequente, mas sua magnitude varia conforme o critério usado [7,14,19].",
  "Definir o peso de referência (atual, ajustado ou alvo) e registrar g/dia e g/refeição [2,21]."
];
secoes[1].itens[2].lacunas = [
  "Faltam estudos que padronizem a avaliação do consumo proteico e dietético."
];
secoes[1].itens[2].divergencias = [];

/* ---------- 2.4 Hidratação ---------- */
secoes[1].itens[3].corpo = [
  {
    paragrafos: [
      "A hidratação também merece atenção, pois a desidratação é um dos riscos nutricionais do tratamento [1]. Dois fatores se somam: a redução da sede e do apetite [1,5] e a perda de líquidos por êmese e diarreia [5,10]. Como referência prática, sugere-se o consumo de 2 a 2,5 litros de líquidos por dia, de maneira distribuída [5].",
      "O acompanhamento da hidratação deve fazer parte da rotina de avaliação: em uma amostra de 461.382 usuários, a depleção de volume subiu de 1,8% para 3,5% após o início do tratamento. Em termos absolutos é uma frequência baixa, porém quase dobrou, o que sustenta a importância de seu monitoramento [19]."
    ]
  }
];
secoes[1].itens[3].pontos = [
  "Sede e apetite reduzidos, vômitos e diarreia aumentam o risco de desidratação [1,5,10].",
  "Referência prática: 2 a 2,5 L de líquidos por dia, distribuídos ao longo do dia [5]."
];
secoes[1].itens[3].lacunas = [];
secoes[1].itens[3].divergencias = [];

/* ---------- 2.5 Sinais e sintomas colaterais ---------- */
secoes[1].itens[4].corpo = [
  {
    paragrafos: [
      "Os sintomas gastrointestinais são os eventos adversos mais frequentes e o principal elo entre o fármaco e a ingestão inadequada. As estimativas de prevalência variam conforme a fonte e o desenho do estudo, o que reflete diferenças de definição, dose e tempo de seguimento. Náusea, vômito, diarreia, constipação, plenitude, refluxo e eructação são os mais descritos, em geral de intensidade leve a moderada e concentrados no início e nos aumentos de dose [8,10].",
      "Idade avançada, uso de medicações como a metformina, sexo feminino, gastroparesia preexistente ou íleo paralítico associam-se a pior tolerância [13]. Isso justifica a avaliação prévia do histórico gastrointestinal basal (constipação, refluxo, síndrome do intestino irritável), de costumes alimentares (comer rápido, fazer grandes refeições noturnas, consumir muita gordura) e de sinais de alarme (vômitos persistentes, dor abdominal grave, distensão progressiva, desidratação, incapacidade de manter a ingestão), situações em que o encaminhamento médico precede qualquer ajuste dietético [21].",
      "A comparação entre fármacos é divergente: há relato de sintomas em cerca de 75% dos usuários de semaglutida contra 30% a 40% dos de tirzepatida [8], enquanto outras fontes apresentam risco relativo mais alto para a tirzepatida [6,12]. A discordância impede afirmar que um fármaco é mais bem tolerado que o outro; dose, velocidade de titulação e definição do evento provavelmente explicam a diferença. A queda de cabelo merece registro como possível sinal de déficit nutricional associado à perda de peso rápida e à deficiência de ferro, zinco, folato ou proteína, embora as fontes não estabeleçam causalidade específica com o fármaco [5]. O acompanhamento deve incluir frequência, intensidade e relação dos sintomas com as refeições e com os dias após a aplicação."
    ]
  }
];
secoes[1].itens[4].pontos = [
  "Identificar previamente fatores de risco e sinais de alarme [13,21].",
  "Registrar frequência, intensidade e relação dos sintomas com as refeições e com os dias após a aplicação.",
  "Sinais de alarme exigem encaminhamento médico antes de qualquer ajuste dietético [21]."
];
secoes[1].itens[4].lacunas = [
  "A queda de cabelo não tem causalidade estabelecida com o fármaco [5]."
];
secoes[1].itens[4].divergencias = [
  "Não é possível afirmar qual fármaco é mais bem tolerado: as fontes divergem [6,8,12]."
];

/* ---------- 2.6 Risco de inadequações nutricionais ---------- */
secoes[1].itens[5].corpo = [
  {
    paragrafos: [
      "O risco de inadequações decorre da combinação entre menor volume e variedade alimentar e o estado nutricional inicial: na obesidade, o excesso de adiposidade costuma coexistir com carências de micronutrientes, por baixa qualidade da dieta, metabolismo alterado e polifarmácia [5]. A obesidade, por si, associa-se a níveis subótimos de vitamina D e ferro, com déficits variáveis de folato, vitamina B12 e zinco; o fármaco não está estabelecido como causa independente, mas pode ampliar o risco em usuários suscetíveis [2]. Estudos transversais pequenos apontam consumo abaixo das recomendações para fibra, cálcio, ferro, magnésio, potássio, colina e vitaminas A, C, D e E [1,8,11,17], com fibra média de 14,5 g/dia (cerca da metade do recomendado) e vitamina D de apenas 4 µg/dia [1].",
      "A fonte quantitativa de maior peso é uma coorte retrospectiva com cerca de 461.382 adultos (aproximadamente 80% com DM2), dos quais 90% não tiveram contato com nutricionista antes do início. Deficiências nutricionais foram registradas em 12,7% aos 6 meses e 22,4% em 1 ano; a vitamina D foi a mais comum (7,5% e 13,6%), seguida de anemia ferropriva (2,1% e 4%) e vitaminas do complexo B (1,5% e 2,6%), com limitações por falta de dados dietéticos, de suplementos, de atividade física e de composição corporal [8,17,19]. Estudos mecanísticos menores sugerem plausibilidade biológica para o ferro: a semaglutida reduziu de modo acentuado a absorção intestinal do mineral (pico sérico de cerca de 7 a 10 µg/dL contra 28 a 35 µg/dL em não usuários de incretinomiméticos), provavelmente pelo retardo do esvaziamento e pela alteração da motilidade gástrica [19]. Relatos de vômitos prolongados ou ingestão muito baixa motivam atenção precoce à tiamina, pelo risco de sequelas neurológicas rápidas, como a encefalopatia de Wernicke [2,5,14].",
      "Quanto aos limiares energéticos, alguns usuários chegam a ingerir menos de 800 kcal/dia no início do tratamento [8], e propõem-se pisos de cerca de 1.200 kcal/dia para muitas mulheres e 1.500 kcal/dia para muitos homens, o que dá base para considerar a ingestão absoluta ao avaliar o risco [2]. Como os instrumentos convencionais de triagem dependem de IMC ou de perda de peso involuntária e o Global Leadership Initiative on Malnutrition (GLIM) tem aplicabilidade restrita, a Patient-Generated Subjective Global Assessment Short Form (PG-SGA SF) pode ser preferível, embora não exista ferramenta validada específica para usuários desses fármacos [5]. Também são sugeridos checklists breves, como Rapid Eating Assessment for Participants Short Version (REAP-S), adesão à dieta mediterrânea, consumo proteico, hábito intestinal, sintomas gastrointestinais, hidratação e Sick, Control, One Stone, Fat, Food (SCOFF), quando indicado, para triagem, aconselhamento e acompanhamento, e não como critério de elegibilidade [21].",
      "Uma abordagem individualizada e baseada em risco parece mais adequada que a triagem universal. Os grupos prioritários são idosos, pessoas após cirurgia bariátrica, com doenças gastrointestinais ou deficiências prévias, com dieta de baixa qualidade, com perda de peso rápida e com náuseas ou vômitos prolongados [18,19]. A interpretação dos exames exige cuidado durante a perda de peso: a ferritina é um reagente de fase aguda e pode estar dentro da referência enquanto mascara depleção de ferro na inflamação crônica da obesidade, e a vitamina B12 sérica tem sensibilidade limitada em sua faixa limítrofe [18]."
    ]
  }
];

secoes[1].itens[5].quadro = {
  id: "quadro-exames-laboratoriais",
  titulo: "Exames laboratoriais propostos na avaliação nutricional de usuários de GLP1/GIP-RAs",
  firstColWidth: "24%",
  colunas: ["Exame", "Periodicidade", "Observações"],
  linhas: [
    ["Ferro (ferritina e saturação de transferrina)", "Basal e reavaliação no 1º ano",
      "Principal. Diferencia remodelação tecidual favorável de adaptação nutricionalmente pobre."],
    ["Vitamina D", "Basal e reavaliação no 1º ano",
      "Principal. Interpretar com cautela; ajustar a suplementação ao resultado."],
    ["Vitamina B12", "Basal e reavaliação no 1º ano",
      "Principal. Individualizar conforme risco (vegetarianos, idosos, uso de metformina)."],
    ["Folato", "Basal e anual",
      "Principal. Incluído nos painéis ampliados; apoia a interpretação da B12."],
    ["Hemograma", "Basal e aos 6 meses",
      "Suporte. Apoia a interpretação de ferro, B12 e folato."],
    ["Glicemia e função renal", "Basal e anual",
      "Suporte. Acompanhamento metabólico longitudinal."],
    ["Cálcio", "Basal, aos 6 meses e anual",
      "Conforme contexto. Individualizar por risco; priorizar fontes alimentares antes de suplementar."],
    ["Magnésio", "Basal e aos 6 meses",
      "Conforme contexto. Atenção a perdas por sintomas gastrointestinais."],
    ["Zinco", "Aos 6 meses",
      "Conforme contexto. Integra o painel ampliado em grupos de maior risco."],
    ["Tiamina", "Basal e aos 6 meses",
      "Conforme contexto. Prioridade em pós-bariátricos, idosos e vômitos persistentes."],
    ["Potássio e eletrólitos", "Basal, conforme sintomas",
      "Conforme contexto. Atenção a perdas por vômitos e diarreia."],
    ["Albumina ou pré-albumina", "Junto à avaliação nutricional",
      "Conforme contexto. Complementa a avaliação; interpretar no contexto clínico."],
    ["Paratormônio (PTH)", "Anual",
      "Conforme contexto. Avaliação do metabolismo ósseo e do cálcio."]
  ],
  fonte: "elaboração pela autora, a partir de Arslan (2026); Dobbie et al. (2026); McGuane et al. (2026); Simancas-Racines et al. (2026); Urbina et al. (2026); Zambrano-Villacres et al. (2026)."
};
secoes[1].itens[5].pontos = [
  "A obesidade já pode coexistir com carências de micronutrientes antes do tratamento [2,5].",
  "Em uma grande coorte, deficiências nutricionais foram registradas em 12,7% aos 6 meses e em 22,4% em 1 ano, sobretudo de vitamina D [8,17,19].",
  "Preferir abordagem individualizada por risco; priorizar idosos, pós-bariátrica, doenças gastrointestinais, perda rápida de peso e vômitos prolongados [18,19].",
  "Atenção precoce à tiamina em vômitos prolongados ou ingestão muito baixa [2,5,14]."
];
secoes[1].itens[5].lacunas = [
  "A base de dados é observacional e de opinião de especialistas: não há ECR que ligue diretamente os incretinomiméticos à desnutrição proteico-energética [5].",
  "Não há ferramenta de triagem validada para usuários desses fármacos [5]."
];
secoes[1].itens[5].divergencias = [];

/* ---------- 2.7 Prática de exercícios físicos ---------- */
secoes[1].itens[6].corpo = [
  {
    paragrafos: [
      "A atividade física integra a avaliação nutricional porque determina, em parte, o destino da energia e da proteína ingeridas. Na avaliação basal, inclui-se o histórico de atividade física, a força de preensão e um teste funcional, como a Short Physical Performance Battery (SPPB) ou a velocidade de marcha [2], além de força ou mobilidade [14]. Para idosos e pessoas de alto risco (baixa massa ou função muscular, pré-fragilidade ou fragilidade, sarcopenia ou desnutrição prévias, perda rápida de peso ou preocupações funcionais persistentes), sugere-se avaliar em conjunto o peso, a CC e a função (força de preensão ajustada e/ou teste de sentar e levantar cinco vezes), com pergunta breve sobre fraqueza ou dificuldade nas atividades diárias e avaliação adicional diante de declínio [5].",
      "As recomendações de duração e frequência variam entre as fontes. O consenso de especialistas cita 150 a 300 minutos semanais de atividade aeróbica moderada (ou 75 a 150 minutos de vigorosa), mais fortalecimento muscular em ao menos dois dias por semana, como objetivos de longo prazo e com progressão gradual [5]. Outra proposta é de duas a três sessões semanais de treinamento resistido com grandes grupos musculares para a maioria dos adultos [2]. Há ainda a ponderação de que essas metas podem não ser viáveis para muitos pacientes e de que os \"exercise snacks\" (períodos curtos de exercício) melhoram a aptidão e são mais acessíveis a quem é pouco ativo [9]. A conclusão prática é que a avaliação deve ser individualizada e identificar o nível atual de atividade física, as comorbidades cardiovasculares, pulmonares e articulares e a fragilidade [9]. O papel do exercício na preservação da massa muscular é detalhado no tópico 3.5."
    ]
  }
];
secoes[1].itens[6].pontos = [
  "Avaliar histórico de atividade física, força de preensão e um teste funcional (SPPB ou velocidade de marcha) [2].",
  "Em idosos e pessoas de alto risco, incluir avaliação funcional simples e pergunta sobre fraqueza [5].",
  "Individualizar a avaliação: nível atual, comorbidades e fragilidade [9]."
];
secoes[1].itens[6].lacunas = [
  "Não há ensaio que avalie qual é a prescrição ideal de exercício para usuários desses fármacos [2,5,9]."
];
secoes[1].itens[6].divergencias = [];

/* ============================================================
SEÇÃO 3 — COMPOSIÇÃO CORPORAL E MASSA MUSCULAR
============================================================ */

/* ---------- 3.1 Alterações da composição corporal durante o tratamento ---------- */
secoes[2].itens[0].corpo = [
  {
    paragrafos: [
      "Durante o tratamento, as medidas antropométricas melhoram de forma consistente: há redução significativa de peso corporal, IMC e CC aos 3, 6 e 12 meses, com perdas ponderais de aproximadamente 9%, 5% e 4%, respectivamente. A atenuação ao longo do tempo pode ser explicada pela maior dificuldade de adesão e por respostas fisiológicas adaptativas. Aos 3 meses, a redução média de peso foi de 8,3% com semaglutida, 8,8% com tirzepatida e 7% com liraglutida, com média global de 8,5% [16].",
      "O percentual de massa magra pode aumentar mesmo durante a perda de peso intensa. Em estudos com DXA, a tirzepatida apresentou cerca de três quartos da perda de peso como massa adiposa e aproximadamente um quarto como massa magra, com força de preensão estável [2,16]. A semaglutida mostra padrão semelhante nas formas oral e subcutânea: em 24 semanas, a massa magra diminuiu 0,7 kg e 1,7 kg, respectivamente, frente a reduções de massa adiposa de 8,0 e 8,5 kg. Nenhum fármaco preservou a massa magra de modo consistentemente melhor que os demais, embora a liraglutida tenha se associado à redução mais acentuada em um estudo de longo prazo [2,16].",
      "Desfechos funcionais frequentemente importam mais que a composição corporal isolada: uma queda modesta de massa magra pode coexistir com melhora da força de preensão ou do desempenho físico. A redução da massa magra por DXA ou da massa livre de gordura por BIA não deve ser interpretada como sarcopenia sem contexto funcional [14]. Reduções do volume muscular podem ser compatíveis com a magnitude da perda de peso e coexistir com melhora adaptativa da qualidade muscular; além disso, massa magra não equivale a músculo esquelético, pois inclui órgãos, água corporal e outros compartimentos [2]."
    ]
  }
];

secoes[2].itens[0].pontos = [
  "A redução de peso é maior nos primeiros 3 meses (cerca de 9%) e se atenua aos 6 e 12 meses [16].",
  "Em geral, cerca de três quartos da perda são de massa adiposa e um quarto de massa magra [2,16].",
  "Interpretar a massa magra junto com desfechos funcionais, e não de forma isolada [2,14]."
];
secoes[2].itens[0].lacunas = [];
secoes[2].itens[0].divergencias = [];

/* ---------- 3.2 Perda de massa muscular ---------- */
secoes[2].itens[1].corpo = [
  {
    paragrafos: [
      "A perda de massa muscular durante a redução de peso é bem documentada e integra a perda de massa magra, que inclui o músculo esquelético [3]. Com os incretinomiméticos, a preocupação central é a proporção do músculo na perda ponderal e se ela traz alterações clínicas ao usuário. Perdas de peso rápidas e de grande magnitude, seja com agonistas, cirurgia bariátrica ou dietas de muito baixa caloria, costumam reduzir massa gorda, massa magra e densidade óssea [10]. Os valores variam amplamente entre as revisões (Quadro 3). Como a massa magra inclui órgãos e água corporal e não equivale a músculo esquelético [2], os percentuais do quadro devem ser lidos como indicadores indiretos de perda de massa muscular.",
      "Preservar a função do músculo esquelético, incluindo força e capacidade metabólica, é uma meta terapêutica crítica para os desfechos de longo prazo. Embora a perda de massa magra pareça menos pronunciada que a de massa adiposa, a significância clínica de reduções musculares, mesmo modestas, permanece incerta, em especial em idosos e pessoas com risco de sarcopenia. O tecido magro tem maior taxa metabólica que o adiposo, o que torna sua preservação relevante para a saúde metabólica, a função física e a manutenção do peso [16]. Uma revisão sistemática de ECRs relatou reduções pequenas de massa magra, em geral proporcionais à perda de peso total [12]. Ainda assim, a função muscular e os desfechos de longo prazo não são avaliados de modo consistente nos ensaios, e os grupos de maior risco precisam de maior exploração. Destaca-se a obesidade sarcopênica (adiposidade excessiva com menor massa e função muscular) como agravante das limitações físicas e dos desfechos adversos em idosos e pré-frágeis [5].",
      "Os mecanismos da redução de massa muscular são compartilhados: supressão do apetite e consequente déficit energético sustentado, menor ingestão proteica, saciedade precoce, esvaziamento gástrico lentificado, náusea, vômito, constipação, mudanças no paladar e nas preferências alimentares e menor carga mecânica, quando a perda de peso ocorre sem exercício resistido que sinalize a retenção musculoesquelética. Parte da remodelação pode ser adaptativa, com redução de gordura ectópica, de lipídio intramuscular, de inflamação e de estoques de fluido e glicogênio [14]. A distinção entre perda muscular adaptativa e maladaptativa é essencial para compreender a qualidade, e não só a quantidade, da perda de peso [16]. A proteína estimula a síntese proteica muscular ao fornecer sinalização anabólica e precursores de aminoácidos [4]; já a restrição calórica intensa, com ingestão proteica abaixo do recomendado e sem atividade física adequada, pode exacerbar a perda muscular [7].",
      "O grau da redução é influenciado pela gravidade do déficit calórico, pela rapidez da perda ponderal, pela ingestão proteica inadequada, pela idade avançada, pela perimenopausa ou menopausa, pela baixa testosterona, pelo sedentarismo e pela ausência de exercício resistido. Entre as consequências da depleção de massa muscular e óssea estão incapacidade ou deficiência física, quedas, fraturas, complicações cirúrgicas, redução da qualidade de vida e menor sobrevida [10]. A perda de massa magra pode ser maior com incretinomiméticos do que com dieta isolada e semelhante à da cirurgia metabólico-bariátrica, mas ECRs não estabeleceram que seja danosa em nível populacional; o significado para força, função e saúde óssea permanece incerto e possivelmente mais relevante em idosos, em pessoas com baixa massa e função muscular e em pré-fragilidade ou fragilidade [5]."
    ]
  }
];
secoes[2].itens[1].quadro = {
  id: "quadro-perda-massa-muscular",
  titulo: "Quadro - Percentual da perda de peso correspondente a compartimentos magros",
  intro: "Proporção da perda de peso atribuída à massa magra, à massa livre de gordura e à massa muscular em diferentes contextos clínicos.",
  firstColWidth: "24%",
  colunas: [
    "Contexto",
    {
      label: "Percentual da perda de peso (%)",
      subs: ["Massa magra", "Massa livre de gordura", "Massa muscular"]
    }
  ],
  linhas: [
    ["Redução de peso, em geral", "11 a 50", "–", "25 a 30"],
    ["Obesidade sarcopênica",      "24 a 30", "–", "–"],
    ["Terapia com GLP1/GIP-RA",    "40 a 60", "20 a 40",
      "~20\n10 a 15 em mulheres\n20 a 25 em homens"]
  ],
  fonte: "elaboração pela autora, a partir de Christensen et al. (2024); Korus et al. (2025); Dobbie et al. (2026); Zambrano-Villacres et al. (2026); Dias et al. (2025); Mozaffarian et al. (2025); McGuane et al. (2026); Al-Najim et al. (2025); Santic et al. (2026); Arslan (2026)."
};
secoes[2].itens[1].pontos = [
  "Massa magra não equivale a músculo esquelético; os percentuais do Quadro 3 são indicadores indiretos [2].",
  "Déficit calórico intenso, proteína insuficiente e ausência de exercício resistido agravam a perda muscular [7].",
  "O risco é maior em idosos, pessoas com baixa massa ou função muscular, pré-fragilidade ou fragilidade [5]."
];
secoes[2].itens[1].lacunas = [
  "A significância clínica da perda de massa magra permanece incerta; ECRs não mostraram dano em nível populacional [5].",
  "A função muscular e os desfechos de longo prazo não são avaliados de modo consistente nos ensaios [5]."
];
secoes[2].itens[1].divergencias = [];

/* ---------- 3.3 Estratégias nutricionais para preservar massa muscular ---------- */
secoes[2].itens[2].corpo = [
  {
    paragrafos: [
      "As fontes convergem em que a preservação muscular deve ser tratada como prioridade do cuidado nutricional, e não como efeito colateral a ser apenas observado. Uma dieta bem planejada, com ingestão proteica adequada, pode mitigar a perda de massa magra durante a redução de peso [12]. Por outro lado, a restrição energética intensa, se não equilibrada por proteína e atividade física adequadas, pode agravar a perda muscular, e o efeito anorexígeno dos fármacos pode levar a ingestão proteica abaixo da recomendada [7].",
      "Para garantir consumo energético suficiente, propõem-se pisos pragmáticos de cerca de 1.200 kcal/dia para mulheres e 1.500 kcal/dia para homens, de maneira individualizada, considerando idade, tamanho corporal, atividade física, velocidade de perda de peso e comorbidades [2].",
      "Para assegurar ingestão proteica adequada, recomenda-se priorizar proteínas em cada refeição, antes dos carboidratos; distribuí-las ao longo do dia, de forma relativamente igual entre as refeições, para estimular a síntese proteica muscular; variar entre fontes magras animais (aves, peixes, ovos, laticínios com baixa gordura) e vegetais (leguminosas, tofu, feijões); e recorrer a suplementos nutricionais orais (bebidas proteicas ou smoothies) quando o apetite estiver reduzido [9]. A abordagem food-first prioriza a proteína alimentar e usa suplementos orais apenas quando necessário, com refeições menores, alimentação mais lenta, alimentos macios ou menos gordurosos durante a náusea e separação dos líquidos das refeições quando há saciedade precoce intensa [14]."
    ]
  }
];
secoes[2].itens[2].pontos = [
  "Tratar a preservação muscular como prioridade do cuidado nutricional [12].",
  "Garantir piso energético (cerca de 1.200 kcal/dia para mulheres e 1.500 kcal/dia para homens, individualizado) [2].",
  "Priorizar proteína em cada refeição e usar suplementos orais quando o apetite estiver reduzido [9,14]."
];
secoes[2].itens[2].lacunas = [];
secoes[2].itens[2].divergencias = [];

/* ---------- 3.4 Proteína e distribuição proteica ---------- */
secoes[2].itens[3].corpo = [
  {
    paragrafos: [
      "As metas proteicas divergem entre as fontes por dois motivos. O primeiro é a base do cálculo: na obesidade, não está definido se a meta deve se basear no peso real, no peso corrigido (ajustado ou ideal) ou na massa livre de gordura, pois o peso real pode superestimar a necessidade [10]. O peso ajustado é proposto como base padrão para a prescrição em g/kg, com o peso ideal como alternativa conservadora [2], ao passo que a faixa de 1,2 a 1,5 g/kg/dia é expressa em peso real nos consensos atuais sobre agonistas de GLP-1R e GIPR [14]. O segundo motivo é a população e o objetivo: a faixa de 1,0 a 1,3 g/kg/dia refere-se à preservação da massa muscular na obesidade sarcopênica [4], enquanto outras propostas sugerem de 1,5 a 2,0 g/kg/dia [9,12]. As metas atuais derivam de consensos, e a evidência direta de dose específica para esses fármacos é limitada [14]. As metas por fonte estão reunidas na seção 4.1.",
      "Deve-se comunicar ao paciente que o aumento isolado do consumo proteico não basta para preservar a massa muscular na ausência de treinamento resistido estruturado e que, quando acima da necessidade de reparo e crescimento muscular, o excesso de proteína pode ser convertido em gordura pelo fígado e aumentar a adiposidade visceral [10].",
      "A distribuição da proteína ao longo do dia é importante, pois o baixo apetite costuma deslocar a ingestão para uma única grande refeição noturna: em uma coorte de usuários, cerca de 40% da proteína diária foi consumida no jantar. Em idosos, distribuir a proteína entre as refeições aumenta a chance de que cada ocasião atinja o limiar anabólico [14]. Recomenda-se dividi-la em três ou quatro ocasiões de 0,3 a 0,4 g/kg, de modo a alcançar cerca de 2,5 a 3,0 g de leucina por refeição; concentrá-la na primeira refeição, para contornar a anorexia matinal; e considerar a caseína antes de dormir em pacientes fisicamente ativos ou em risco de sarcopenia [2]. O lanche proteico noturno é indicado em populações específicas, como pessoas com doença hepática [9]. Consumir os alimentos proteicos no início da refeição aumenta a probabilidade de ingestão suficiente, e fontes líquidas ou semissólidas auxiliam nas fases de titulação com menor tolerância a sólidos [10]. O reforço das metas proteicas deve ser longitudinal, idealmente com o envolvimento de um nutricionista [14].",
      "Como ressalva, para pacientes com doença renal crônica (DRC) nos estágios G3 a G5 não dialíticos, a recomendação proteica se aproxima de 0,8 g/kg/dia e deve ser avaliada individualmente com nefrologista; a ingestão sustentada acima de 1,3 g/kg/dia deve ser evitada, salvo indicação específica [2].",
      "Quanto aos tipos de proteína, incentivam-se feijões, ervilhas, lentilhas, grãos integrais, laticínios, frutos do mar, ovos e aves magras, com moderação ou redução de carnes vermelhas e processadas. Alimentos de menor volume e densos em nutrientes, como peixe, ovos, iogurte grego, queijo cottage, castanhas e sementes, incluindo suas pastas (manteiga de amendoim ou de amêndoa), são opções práticas quando o apetite está reduzido [10]. Em padrões vegetarianos e veganos, enfatizam-se fontes vegetais densas em leucina, como a soja, com alimentos fortificados ou suplementos de aminoácidos essenciais, quando necessário. Em qualquer caso, devem ser prescritas proteínas de alto valor biológico, sem comprometer a qualidade global da dieta [2]."
    ]
  }
];
secoes[2].itens[3].pontos = [
  "A meta proteica depende do peso de referência (real, ajustado, ideal ou massa livre de gordura) e do objetivo clínico [2,4,10].",
  "Distribuir a proteína em três ou quatro refeições de 0,3 a 0,4 g/kg (cerca de 2,5 a 3,0 g de leucina), começando a refeição pela proteína [2,10].",
  "Na DRC G3 a G5 não dialítica, a meta se aproxima de 0,8 g/kg/dia, com avaliação do nefrologista [2]."
];
secoes[2].itens[3].lacunas = [
  "A evidência direta de dose proteica específica para esses fármacos é limitada [14].",
  "Proteína isolada, sem treinamento resistido estruturado, não basta para preservar o músculo [10]."
];
secoes[2].itens[3].divergencias = [];

/* ---------- 3.5 Exercício físico e preservação da massa muscular ---------- */
secoes[2].itens[4].corpo = [
  {
    paragrafos: [
      "O treinamento resistido é a intervenção mais consistentemente indicada para atenuar a perda de massa magra durante a perda de peso [5]. O treinamento resistido e o combinado reduzem de forma consistente a perda de massa livre de gordura sob restrição calórica, sem prejudicar a redução de gordura, e superam o aeróbico isolado; maior frequência de atividade física associa-se, de modo independente, à melhor preservação muscular [14]. Por isso, o treinamento resistido é componente central, e não opcional, do cuidado nutricional, sobretudo quando associado à ingestão proteica adequada [2], e deve integrar o manejo da obesidade [16]. A elevação isolada da ingestão proteica tende a ser insuficiente na ausência de treinamento resistido estruturado [10]. Essas recomendações se apoiam em evidência indireta, de contextos de restrição dietética, e a resposta específica à terapia depende de ensaios dedicados [14].",
      "Na prescrição, as fontes convergem em um mínimo de duas a três sessões semanais envolvendo grandes grupos musculares, com progressão gradual conforme aptidão basal, sintomas e tolerância [2,5,14]. Em adultos com obesidade, recomendam-se exercícios multiarticulares com cargas moderadas, tempo controlado e descanso adequado, mantendo volume semanal de ao menos 6 a 10 séries por grupo muscular e acompanhamento por educador físico [8]. O treinamento resistido de moderada a alta intensidade, estruturado pelo modelo Frequência, Intensidade, Tempo, Tipo, Volume e Progressão (FITT-VP), é a base geral proposta, com treinamento intervalado de alta intensidade (HIIT) supervisionado, quando apropriado, e treino de potência reservados a pacientes selecionados [5]. Como as metas das diretrizes muitas vezes não são atingíveis, os \"exercise snacks\" (curtos períodos de exercício) são recomendados para melhorar a aptidão de modo mais acessível aos menos ativos, como exercícios com faixas elásticas duas vezes ao dia por cinco minutos ou levantar pesos durante os comerciais de televisão [9]. No início do tratamento, diante de fadiga ou náusea, a conduta é começar com caminhadas leves e curtas e resistência leve, progredindo conforme a tolerância; o exercício com sustentação de peso, associado a cálcio e vitamina D, contribui para reduzir o risco de osteoporose [11].",
      "O exercício aeróbico e a atividade habitual têm papel complementar: melhoram a aptidão cardiorrespiratória, a sensibilidade à insulina e a manutenção do peso [14], e a combinação com o resistido otimiza aptidão e força, atenuando o duplo risco da obesidade sarcopênica [5].",
      "A adesão é o principal obstáculo, limitada por fadiga, efeitos gastrointestinais e menor disponibilidade energética, principalmente na titulação; em idosos e em pessoas com DM2 há barreiras adicionais (mobilidade, medo de lesão, neuropatia e comorbidades ortopédicas). Sem supervisão profissional, duas sessões semanais são mais factíveis que protocolos idealizados, e as recomendações devem ser individualizadas, realistas e sensíveis à fase do tratamento [14]. Em pessoas com DM2 em uso de outras terapias hipoglicemiantes, é preciso atenção a variações glicêmicas e à hipoglicemia; recomenda-se ainda distribuir a proteína ao longo do dia, fazer uma refeição proteica de boa qualidade após os treinos e recorrer a suplementos hiperproteicos em dias de apetite reduzido [2]."
    ]
  }
];
secoes[2].itens[4].pontos = [
  "O treinamento resistido é componente central do cuidado, em associação à proteína adequada [2,5].",
  "Mínimo de duas a três sessões semanais com grandes grupos musculares e progressão gradual [2,5,14].",
  "Para quem é pouco ativo, \"exercise snacks\" são uma alternativa acessível [9]."
];
secoes[2].itens[4].lacunas = [
  "As recomendações se apoiam em evidência indireta e em raciocínio fisiológico; faltam ensaios com os fármacos que comparem frequência, volume e supervisão [14]."
];
secoes[2].itens[4].divergencias = [];

/* ============================================================
CONTEÚDO DA SEÇÃO 4 — TERAPIA NUTRICIONAL
============================================================ */

/* ---------- 4.1 Macronutrientes e micronutrientes ---------- */
secoes[3].itens[0].corpo = [
  {
    paragrafos: [
      "Energia. As terapias com incretinas reduzem a ingestão de todos os macronutrientes [5]. A redução espontânea é dose-dependente e decorre de vias centrais do apetite e, ao menos transitoriamente, do esvaziamento gástrico retardado; há mudanças pequenas, porém favoráveis, na seleção de macronutrientes (menor densidade energética e menos alimentos discricionários) [2]. Como a adequação de micronutrientes depende da energia total consumida, a restrição calórica agressiva eleva o risco de inadequação quando não há seleção alimentar cuidadosa ou suplementação. Por isso, recomendam-se pisos energéticos pragmáticos de cerca de 1.200 kcal/dia para muitas mulheres e 1.500 kcal/dia para muitos homens, individualizados por idade, tamanho corporal, atividade física, velocidade de perda de peso e comorbidades [2]. O consenso de especialistas usa limiares semelhantes para classificar o risco: ingestão inferior a 1.500 kcal/dia indicaria risco elevado de deficiência, e inferior a 1.200 kcal/dia justificaria considerar suplementação [5].",
      "Proteína. As metas variam entre as fontes. Parte da diferença decorre do peso de referência adotado (ajustado ou alvo) e não apenas de divergência clínica [2,7]. Recomenda-se priorizar fontes de proteína de alta qualidade, com metas de 0,3 a 0,4 g/kg por refeição, de modo a alcançar de 2,5 a 3,0 g de leucina, e concentrar o consumo na primeira refeição, para contornar a anorexia matinal [2]. Também se sugere distribuir a proteína entre as refeições e iniciar cada refeição por uma pequena porção proteica, para otimizar a saciedade e a síntese proteica muscular [5]. Uma coorte relatou que maior proporção de proteína vegetal se correlacionou a maior perda de peso e a menor perda de massa magra, e os autores supõem que o efeito desfavorável da proteína animal possa refletir o consumo simultâneo de ultraprocessados ricos em sódio e gordura saturada, o que requer mais investigação [7].",
      "Demais macronutrientes e padrão alimentar. As fontes oferecem orientações sobre a qualidade do padrão alimentar, e não metas numéricas. Aconselha-se priorizar a densidade de nutrientes, e não apenas a redução calórica, com alimentos que combinem proteína e micronutrientes (laticínios ou alternativas fortificadas, ovos, leguminosas, pescados, carnes magras, oleaginosas e vegetais); quem faz apenas uma ou duas refeições pequenas ao dia pode precisar de aconselhamento explícito para priorizar alimentos ricos em nutrientes [18]. O padrão deve envolver ampla variedade de alimentos minimamente processados (frutas, vegetais, grãos integrais, leguminosas, proteínas magras, castanhas, sementes e óleos vegetais), com redução de ultraprocessados, carboidratos refinados, bebidas açucaradas e carnes vermelhas e processadas, em refeições porcionadas e em intervalos regulares; padrões restritivos, como o cetogênico e o jejum intermitente, devem ser monitorados para não agravar deficiências [8]. O padrão mediterrâneo tem forte base cardiometabólica e é compatível com o menor apetite e volume das refeições, com variante hiperproteica potencialmente vantajosa para manter a massa magra. A restrição moderada de carboidratos (< 130 g/dia) pode auxiliar a glicemia em pessoas com DM2, mas o risco de baixa ingestão de fibras e de constipação exige atenção, e abordagens híbridas cetogênico-mediterrâneas têm efeitos metabólicos de curto prazo heterogêneos e dados de longo prazo limitados [21]. Recomenda-se monitorar os carboidratos para evitar complicações relacionadas à cetose, sobretudo em pessoas com diabetes [1], e um plano alimentar individualizado que minimize as oscilações entre dias úteis e fins de semana [7]. Quanto aos lipídios, não há metas: a orientação se restringe a evitar alimentos gordurosos durante a náusea [2] e a optar por gorduras líquidas insaturadas [5].",
      "Micronutrientes. Pessoas com obesidade frequentemente têm estado micronutricional basal subótimo, sobretudo de vitaminas D, A e E e de ferro, além de folato, vitamina B12, zinco, magnésio, cálcio, potássio, fibra e colina [1,2,8]. A terapia não está estabelecida como causa direta independente, embora a menor ingestão, a náusea, a saciedade precoce e os vômitos possam reduzir a qualidade da dieta e elevar o risco nos indivíduos suscetíveis [2]. O declínio calórico costuma durar de três a seis meses, e reservas nutricionais prévias podem compensá-lo, de modo que é importante identificar pacientes vulneráveis antes do início do tratamento [1]. Propõe-se monitoramento liderado por nutricionista [2].",
      "Dietas vegetarianas e veganas exigem planejamento prévio de suplementação de B12 e de alimentos fortificados; na DRC não dialítica de estágios 3 a 5, a suplementação indiscriminada deve ser evitada, com decisões coordenadas com nefrologista [2]."
    ]
  }
];
secoes[3].itens[0].pontos = [
  "Todos os macronutrientes diminuem; a adequação de micronutrientes depende da energia total consumida [2,5].",
  "Pisos energéticos pragmáticos: cerca de 1.200 kcal/dia (mulheres) e 1.500 kcal/dia (homens), individualizados [2].",
  "Metas de proteína variam de 1,0 a 2,0 g/kg/dia conforme a base de cálculo e o objetivo; priorizar proteína de alta qualidade, distribuída entre as refeições [2,4,5].",
  "Identificar pacientes vulneráveis a deficiências antes do início do tratamento [1]."
];
secoes[3].itens[0].lacunas = [
  "Faltam estudos prospectivos com avaliação sistemática de micronutrientes e comparação direta entre monoagonistas e agonistas duais; os delineamentos disponíveis não permitem estimar incidência nem causalidade [18].",
  "Há lacuna sobre quais nutrientes exigem monitoramento regular nesse tipo de tratamento [17]."
];
secoes[3].itens[0].divergencias = [];

/* ---------- 4.2 Hidratação ---------- */
secoes[3].itens[1].corpo = [
  {
    paragrafos: [
      "Os incretinomiméticos retardam a motilidade intestinal e aumentam o risco de constipação, e vômitos ou diarreia elevam o risco de desidratação, agravado pela supressão do apetite e da sede [5]. Entre as prioridades do suporte nutricional clínico está a prevenção da desidratação e do desequilíbrio eletrolítico, por meio de orientação regular sobre a ingestão de líquidos [1]. Contudo, não há evidência suficiente de que aumentar apenas a ingestão hídrica beneficie a constipação crônica [5].",
      "A meta de líquidos se apoia em recomendações de especialistas e em plausibilidade fisiológica. Recomenda-se equilíbrio hídrico de 2,0 a 2,5 L/dia, com ajuste para clima quente ou atividade física intensa e individualização em situações de restrição hídrica, como insuficiência cardíaca e DRC. Orienta-se priorizar a água, usar outros líquidos sem calorias como adjuvantes e evitar cafeína e álcool, em razão da diurese aguda [5]. A meta diária pode ser atingida com a distribuição de, no mínimo, 11 a 15 copos de água por dia [13].",
      "Em pessoas com DRC, os eventos adversos gastrointestinais e a baixa ingestão hídrica consequente podem predispor à desidratação e à lesão renal aguda (LRA), o que exige atenção à hidratação e à função renal durante o escalonamento da dose [21]. Falta evidência direta ligando esses fármacos à LRA por desidratação, embora eventos gastrointestinais graves ou ingestão muito reduzida possam, plausivelmente, aumentar o risco por depleção volêmica [5]."
    ]
  }
];
secoes[3].itens[1].pontos = [
  "Referência: 2,0 a 2,5 L/dia de líquidos, com ajustes para calor, atividade física intensa e restrição hídrica [5].",
  "Priorizar água; evitar cafeína e álcool [5].",
  "Em DRC, vigiar hidratação e função renal durante o escalonamento [21]."
];
secoes[3].itens[1].lacunas = [
  "A meta hídrica se apoia em opinião de especialistas e plausibilidade fisiológica [5].",
  "Não há evidência direta ligando esses fármacos à LRA por desidratação [5]."
];
secoes[3].itens[1].divergencias = [];

/* ---------- 4.3 Fibras ---------- */
secoes[3].itens[2].corpo = [
  {
    paragrafos: [
      "A ingestão de fibras tende a ser baixa em usuários de incretinomiméticos: foram relatadas médias de 14,5 g/dia, cerca de metade dos 28 g/dia de referência [1], e de 7,2 g/dia [7]. A supressão do apetite pode reduzir o consumo de fibras e contribuir para a constipação. Recomenda-se meta de ≥ 25 g/dia, individualizada pela terapia nutricional (densidade de 12,6 g/1.000 kcal), reconhecendo que alcançá-la é difícil com ingestão inferior a 1.500 kcal/dia [5] ou com restrição a menos de 130 g de carboidratos por dia [21].",
      "Para a constipação, indica-se como primeira linha o aumento gradual das fibras alimentares, com líquidos adequados, movimentação regular e alimentos-fonte específicos, como kiwi ou ameixa; se o quadro persistir, propõe-se suplemento de psilio, titulado de forma gradual, com líquidos e monitoramento, de maneira complementar à estratégia alimentar [5]. As fibras solúveis e prebióticas são uma opção prática para a constipação e a baixa ingestão de fibras, avaliando-se a tolerância individual pelo risco de plenitude, distensão e náusea [14]. Fibras insolúveis podem auxiliar na constipação, enquanto as solúveis (psilio, pectina, polidextrose e goma guar parcialmente hidrolisada) têm ação antidiarreica; o psilio em dose superior a 10 g/dia por, no mínimo, quatro semanas melhorou a frequência e a consistência das evacuações na constipação crônica, com maior eficácia entre 20 e 25 g/dia e cerca de 500 mL de líquidos [4].",
      "A fermentação das fibras gera ácidos graxos de cadeia curta, que estimulam a secreção de GLP-1 e de PYY, e as fibras são consideradas adjuvantes potenciais da terapia [4]. Em estudos pré-clínicos e clínicos, os metabólitos da fermentação estimulam o GLP-1 por receptores acoplados à proteína G (GPR41 e GPR43) [11]. Contudo, os benefícios da combinação com os agonistas ainda não foram demonstrados, e o excesso de fibras pode agravar o retardo do esvaziamento gástrico e o desconforto gastrointestinal, de modo que o aumento deve ser gradual [4]. A microbiota é um elo mecanístico emergente, sem causalidade humana estabelecida, e não deve ser alvo clínico específico [21]. Na prática, as fontes convergem em elevar a ingestão para cerca de 25 g/dia, de modo progressivo, acompanhando a tolerância e com ingestão hídrica adequada."
    ]
  }
];
secoes[3].itens[2].pontos = [
  "A ingestão de fibras costuma ser baixa (7,2 a 14,5 g/dia); meta de ≥ 25 g/dia, com aumento gradual [1,5,7].",
  "Constipação: primeiro, fibras alimentares com líquidos (kiwi, ameixa); depois, psilio titulado [5].",
  "O excesso de fibras pode agravar o retardo gástrico e o desconforto [4]."
];
secoes[3].itens[2].lacunas = [
  "Os benefícios da combinação de fibras com os agonistas ainda não foram demonstrados [4].",
  "A microbiota não deve ser alvo clínico específico, pois não há causalidade humana estabelecida [21]."
];
secoes[3].itens[2].divergencias = [];

/* ---------- 4.4 Suplementação ---------- */
secoes[3].itens[3].corpo = [
  {
    paragrafos: [
      "A suplementação deve ser individualizada e guiada por exames e sintomas. As doses acima são as descritas nas fontes, e a maior parte da evidência é indireta, extraída de restrição calórica, de idosos e de nutrição bariátrica, sem ensaios clínicos randomizados específicos para usuários de incretinomiméticos."
    ]
  }
];
secoes[3].itens[3].quadro = {
  id: "quadro-suplementacao",
  titulo: "Suplementos descritos na literatura para usuários de GLP1/GIP-RA",
  firstColWidth: "20%",
  colunas: ["Suplemento", "Dose descrita", "Quando considerar", "Base de evidência"],
  linhas: [
    ["Proteína (alimentação e suplementos orais)",
      "1,2 a 1,5 g/kg/dia, podendo chegar a 1,6 a 2,0 g/kg/dia em pessoas fisicamente ativas; 0,3 a 0,4 g/kg por refeição (cerca de 25 a 35 g) [2,12]",
      "Alimentação habitual não supre a meta: saciedade precoce severa, náuseas, aversão a carnes, prevenção da perda de massa magra e sarcopenia [2,12,14]",
      "Sem ECRs específicos; evidência indireta de restrição calórica, idosos e cirurgia bariátrica [14]"],
    ["Leucina e β-hidroxi-β-metilbutirato (HMB)",
      "2,5 a 3,0 g de leucina por refeição ou cerca de 3 g/dia de HMB [2,14]",
      "Preservar massa magra [2,14]",
      "Sem evidência clínica direta [14]"],
    ["Vitamina D e cálcio",
      "Vitamina D: 1.000 a 2.000 UI/dia (ou posologia individualizada para corrigir déficit); cálcio: 1.000 a 1.200 mg/dia [14]",
      "Deficiência sérica comprovada, consumo insuficiente de laticínios ou alto risco de redução da densidade mineral óssea com emagrecimento rápido [2,14,21]",
      "Evidência direta limitada e observacional; deficiência de vitamina D em até 13,6% aos 12 meses; esquemas adaptados de protocolos nutricionais e bariátricos [14,17,19]"],
    ["Ferro",
      "Individualizada, guiada por ferritina, saturação de transferrina e hemograma [2,14,19]",
      "Estoques reduzidos, anemia ferropriva, ingestão muito baixa de fontes animais ou perdas sanguíneas [2,14,19]",
      "Evidência observacional limitada: ferritina 26% a 30% menor em usuários que em outros tratamentos; sem ECRs de intervenção [19]"],
    ["Vitamina B12 e folato",
      "Ajustada à dosagem sérica e a marcadores de anemia macrocítica ou megaloblástica [2,14,17,19]",
      "Uso de metformina, histórico de cirurgia bariátrica, dietas vegetarianas ou veganas, anemia macrocítica ou sintomas neuropáticos [2,14,17,19]",
      "Evidência direta limitada e observacional (declínios de B12 em coortes de alto risco e usuários de metformina) [17]"],
    ["Tiamina",
      "Reposição empírica e imediata, por via oral ou parenteral, conforme o quadro clínico [2,18]",
      "Urgência em vômitos persistentes, náuseas refratárias, restrição calórica extrema (< 800 kcal/dia) ou suspeita de encefalopatia de Wernicke [2,18]",
      "Evidência direta limitada, de farmacovigilância e relatos de caso [2,18]"],
    ["Zinco e magnésio",
      "Zinco: 15 a 25 mg/dia (limite de 25 mg, para evitar inibição da absorção de cobre); magnésio: 300 a 400 mg/dia [4,14]",
      "Zinco: dietas restritas, eflúvio telógeno (queda acentuada de cabelo) e dificuldade de cicatrização; magnésio: dieta de baixa qualidade, constipação, cãibras ou suporte neuromuscular [18]",
      "Sem ensaios diretos; evidência indireta de baixa ingestão e de menores níveis séricos em coortes e na prática nutricional [14,18]"],
    ["Creatina monoidratada",
      "3 a 5 g/dia, de forma contínua [9,12,14]",
      "Treinamento resistido, idosos ou obesidade sarcopênica, para preservar força e massa muscular no déficit calórico [9,12,14]",
      "Sem evidência direta com incretinomiméticos; forte evidência indireta na população geral e idosa que pratica exercício resistido [9,12,14]"],
    ["Ômega-3 (EPA e DHA)",
      "2 a 4 g/dia de óleo de peixe [9]",
      "Suporte anti-inflamatório, mitigação do catabolismo proteico e estímulo à via mTOR de síntese muscular na restrição calórica [4]",
      "Sem evidência clínica direta; evidência indireta e limitada [14]"],
    ["Fibras solúveis (psilio)",
      "Fibras totais de 25 a 38 g/dia, introduzidas gradualmente e com ingestão hídrica adequada [14]",
      "Constipação decorrente do retardo do esvaziamento gástrico e melhora da tolerabilidade digestiva [4,14]",
      "Evidência direta limitada, apoiada em consensos e diretrizes para manejo sintomático; sem efeito direto na massa muscular [4,14]"],
    ["Gengibre, probióticos, colostro bovino e L-glutamina",
      "Variáveis e individualizadas",
      "Gengibre: náuseas; probióticos, colostro e L-glutamina: diarreia persistente, disbiose ou comprometimento da integridade da mucosa [4]",
      "Evidência direta muito limitada: estudos-piloto pontuais (colostro e gengibre) e recomendações de especialistas [4]"],
    ["Polivitamínico",
      "1 dose diária formulada para atender a 100% das necessidades diárias recomendadas (DRIs) [10,14]",
      "Ingestão calórica persistentemente abaixo do piso energético ou extrema monotonia alimentar [10,14]",
      "Sem evidência direta; apoia-se na nutrição bariátrica e em protocolos de déficits calóricos intensos [2,14]"]
  ],
  fonte: "elaboração própria com base nas referências citadas em cada linha."
};
secoes[3].itens[3].pontos = [
  "Individualizar a suplementação por exames, sintomas e risco; a conduta é, em geral, sustentada por evidência indireta [14].",
  "Tiamina é urgência diante de vômitos persistentes, restrição calórica extrema ou suspeita de encefalopatia de Wernicke [2,18].",
  "Ferro, vitamina D, B12 e folato devem acompanhar os exames laboratoriais [2,14,19]."
];
secoes[3].itens[3].lacunas = [
  "Nenhuma das condutas do Quadro 6 tem ensaio clínico randomizado de intervenção direta em usuários desses fármacos [14]."
];
secoes[3].itens[3].divergencias = [];

/* ---------- 4.5 Outros aspectos da terapia nutricional ---------- */
secoes[3].itens[4].corpo = [
  {
    paragrafos: [
      "Papel do nutricionista e seguimento. O nutricionista tem papel central na terapia nutricional de apoio às terapias de estilo de vida, farmacológica e cirúrgica. A associação da terapia medicamentosa ao aconselhamento dietético deve favorecer a adesão, prevenir e manejar os efeitos gastrointestinais, sobretudo no início e no aumento de dose, e promover a adequação nutricional, abordando automonitoramento, escolhas alimentares, horários, tipos de alimentos, preparo, porções e resolução de problemas. O início do tratamento deve ser individualizado, com foco na saúde física e mental e não apenas no peso, garantindo que a velocidade de titulação e a restrição calórica respondam às necessidades de cada pessoa: alguns precisam perder peso mais rapidamente (por exemplo, para elegibilidade cirúrgica), enquanto outros se beneficiam de titulação mais gradual. A avaliação dos determinantes sociais da saúde ajuda a identificar barreiras de acesso e de adesão [10]. Programas multidisciplinares que integram médicos especialistas em obesidade, nutricionistas e profissionais de saúde comportamental parecem melhor posicionados para abordar os determinantes fisiológicos, nutricionais e comportamentais do sucesso do tratamento, e o suporte nutricional é fator crítico no escalonamento inicial e nas transições de dose para a manutenção ou a descontinuação. Na ausência de ensaios comparativos, a frequência do seguimento deve ser individualizada por fase de escalonamento, sintomas, risco nutricional, comorbidades e acesso, podendo ser espaçada para cada 3 a 6 meses após dose de manutenção estável [21]. Sempre que possível, o paciente deve ser encaminhado a acompanhamento especializado; em casos limitados, recorre-se à educação simplificada, com foco na adequação de micronutrientes, na preservação de massa magra por distribuição proteica e treinamento resistido e no monitoramento agendado para detectar problemas precocemente [2].",
      "Estilo de vida e educação. Sono, manejo do estresse, redução do uso de substâncias e conexões sociais positivas são estratégias adjuvantes. O sono prejudicado associa-se a resistência à insulina, aumento da fome e ganho de peso e pode reduzir os benefícios dos agonistas; o estresse crônico favorece o ganho de peso e o desejo por ultraprocessados; e o encaminhamento para terapia cognitivo-comportamental ou intervenções baseadas em mindfulness pode auxiliar a manutenção da perda de peso e o controle do estresse [10]. Pacientes podem interpretar erroneamente os incretinomiméticos como substitutos da alimentação saudável e da atividade física, o que torna essencial a educação alimentar e nutricional (EAN) pelo nutricionista. Entrevista motivacional, estratégias focadas em sintomas, estruturas simples de refeição e metas práticas baseadas em hábitos podem ampliar a adesão, enquanto suporte profissional frequente, orientação antecipatória e manejo dos efeitos colaterais auxiliam a reduzir a descontinuação [8]. Com semaglutida, a adição de aconselhamento dietético com exercício foi associada a menor alimentação emocional e em resposta a estímulos externos e a menos episódios de compulsão alimentar; com liraglutida, a terapia comportamental intensiva se associou a menos relatos de fome e de preocupação com comida [3].",
      "Comportamento alimentar e saúde mental. Pessoas com obesidade apresentam taxas maiores de comportamentos alimentares transtornados e de transtornos alimentares (TA). Embora a evidência com incretinas seja escassa e heterogênea, a perda de peso e a supressão do apetite podem mimetizar comportamentos semelhantes aos desses transtornos, o que justifica breve investigação de rotina, na linha de base e no seguimento, com escalonamento para avaliação especializada quando indicado. Indica-se o uso de instrumentos validados pela equipe multidisciplinar, como Dutch Eating Behavior Questionnaire, Binge-Eating Scale, Binge-Eating Disorder Screener-7 e Sick, Control, One Stone, Fat, Food [5]. Podem surgir dificuldades emocionais inesperadas, como medo de perder o acesso ao tratamento, expectativas não atendidas, perda de identidade, perda de estratégias alimentares de enfrentamento e preocupações com estigma; quando o nutricionista tem treinamento adequado, pode considerar entrevista motivacional, aconselhamento centrado na pessoa e abordagens de terapia de aceitação e compromisso e terapia cognitivo-comportamental, com comunicação respeitosa e inclusiva quanto ao peso [5]. Diante de doença mental grave, sintomas de TA, uso de substâncias ou álcool, instabilidade psicossocial ou sofrimento emergente, deve-se escalonar para suporte psicológico ou psiquiátrico. Ensaios e dados observacionais não indicam aumento de suicídio, mas a evidência em doença mental grave ainda é escassa, o que exige monitoramento estratificado por risco, e a evidência de substituição de recompensa pelo álcool é limitada [5]. Pessoas com histórico de TA devem ser encaminhadas a especialistas em obesidade e TA, e quadros restritivos são contraindicações gerais ao uso desses fármacos [10].",
      "Manutenção e suspensão. Em meta-análise de oito ensaios com 2.372 participantes, o reganho foi proporcional ao peso perdido, com média de 2,20 kg após a suspensão da liraglutida e de 9,69 kg após a de semaglutida ou tirzepatida; a suspensão também reverteu melhorias metabólicas, como HbA1c e lipídios. Por isso, esses fármacos devem ser vistos como tratamentos crônicos, e não como auxiliares de curto prazo, com intervenção nutricional e comportamental sustentada, programas estruturados de manutenção e seguimentos regulares [8]. Na manutenção após 6 a 12 meses, propõe-se revisar os pisos energéticos e a distribuição proteica, adotar quantidade proteica de manutenção (frequentemente ≥ 1,2 g/kg/dia), manter treinamento resistido de duas a três vezes por semana e checar anualmente a composição corporal, os exames laboratoriais e os testes funcionais [2]."
    ]
  }
];
secoes[3].itens[4].pontos = [
  "O nutricionista atua no início e no escalonamento, na adesão, no manejo dos sintomas e na adequação nutricional, preferencialmente em equipe multidisciplinar [10,21].",
  "Rastrear comportamento alimentar transtornado na linha de base e no seguimento; escalonar para suporte psicológico ou psiquiátrico quando indicado [5].",
  "Tratar como terapia crônica: a suspensão leva a reganho, e a manutenção exige intervenção nutricional e comportamental sustentada [8]."
];
secoes[3].itens[4].lacunas = [
  "Não há ensaios comparativos sobre a frequência ideal de seguimento [21].",
  "A evidência sobre incretinas e comportamentos alimentares transtornados é escassa e heterogênea; em doença mental grave, também é escassa [5]."
];
secoes[3].itens[4].divergencias = [];

/* ============================================================
   CONTEÚDO DA SEÇÃO 5 — SINTOMAS GASTROINTESTINAIS
   ============================================================ */

/* ---------- 5.1 Náuseas e vômitos ---------- */
secoes[4].itens[0].corpo = [
  {
    paragrafos: [
      "A náusea é o evento adverso mais comum da terapia com incretinas e associa-se de forma estreita ao esvaziamento gástrico retardado e à sinalização de distensão gástrica. Manifesta-se com maior intensidade nos primeiros dias após a aplicação ou o aumento de dose; comer além da primeira sensação de plenitude pode precipitar náusea e vômito, por reduzir a depuração e favorecer a retenção gástrica [21]. Os episódios de vômito são mais prováveis após refeições volumosas [10].",
      "O manejo nutricional se concentra no controle de volume, ritmo e composição da refeição. Recomenda-se parar de comer ao surgir a saciedade e priorizar refeições menores e estruturadas, em vez de poucas refeições volumosas [13,21]. Alguns pacientes deixam de se alimentar por causa da náusea, o que agrava os sintomas e reduz a ingestão; nesses casos, orienta-se um café da manhã leve e pequenas refeições a cada três ou quatro horas, com hidratação adequada [10]. Refeições com menor teor de gordura costumam ser mais bem toleradas, pois a gordura retarda ainda mais o esvaziamento gástrico. Nos períodos sintomáticos, preparações com menos gordura e carboidratos de fácil digestão são preferíveis a alimentos gordurosos e muito temperados, e é recomendado evitar frituras, alimentos gordurosos e odores fortes. Alimentos frios ou em temperatura ambiente tendem a causar menos náusea do que pratos quentes e aromáticos [8,21].",
      "A dieta branda, composta de alimentos macios, bem cozidos, pobres em fibras e sem especiarias, pode ser usada por períodos mais prolongados, e a dieta Banana, Rice, Applesauce and Toast (BRAT) pode aliviar episódios agudos de náusea e vômito. No início do tratamento e durante o escalonamento, podem-se considerar alimentos líquidos ou dieta de baixo resíduo [11]. Gengibre, maçã e hortelã são indicados como medidas conservadoras, sobretudo nos 30 minutos seguintes à aplicação do medicamento [13], e os chás de gengibre e de hortelã podem beneficiar alguns pacientes [10,11]. O uso de canudo deve ser evitado, para reduzir a deglutição de ar [11], e álcool e bebidas gaseificadas devem ser moderados quando há náusea ou dispepsia [20].",
      "A hidratação é prioridade nesse quadro, pois a menor ingestão de líquidos agrava náusea, fadiga e constipação e, em indivíduos vulneráveis, pode levar a complicações renais. Recomendam-se pequenos goles frequentes entre as refeições [21], e, na ocorrência de êmese, é essencial manter a hidratação e o equilíbrio eletrolítico [12]. Vômitos persistentes, com tontura, confusão ou fadiga, exigem atendimento de urgência e avaliação médica quanto à redução ou suspensão do tratamento, pois podem causar desidratação, distúrbios eletrolíticos e encefalopatia de Wernicke por deficiência de tiamina [5,20]."
    ]
  }
];
secoes[4].itens[0].pontos = [
  "Parar de comer ao surgir a saciedade; refeições menores, estruturadas e com menos gordura [8,13,21].",
  "Priorizar hidratação, em pequenos goles frequentes [21].",
  "Gengibre, maçã e hortelã são medidas conservadoras; evitar canudo [11,13].",
  "Vômitos persistentes com tontura, confusão ou fadiga exigem atendimento de urgência [5,20]."
];
secoes[4].itens[0].lacunas = [];
secoes[4].itens[0].divergencias = [];

/* ---------- 5.2 Constipação e diarreia ---------- */
secoes[4].itens[1].corpo = [
  {
    paragrafos: [
      "Constipação. A constipação é frequente durante o uso desses fármacos e pode persistir por mais tempo que a náusea, em razão do esvaziamento gástrico lento, da menor ingestão alimentar, da redução do bolo luminal e da baixa ingestão hídrica [21]. O manejo deve ser proativo, pois a constipação prolongada pode evoluir para diarreia reativa [10]. A primeira medida é avaliar o hábito intestinal anterior ao tratamento e corrigir previamente a constipação existente [20]. Durante o tratamento, recomenda-se a titulação gradual da fibra, e não o aumento abrupto, com meta individualizada de aproximadamente 25 g a 35 g por dia, priorizando fontes solúveis, como o psilio, associadas à hidratação adequada e à atividade física [21]. Também são indicados ingestão hídrica de pelo menos 2 litros por dia e o consumo de frutas como kiwi e ameixa, frutas secas, vegetais e grãos integrais, quando toleradas [11]; o aumento gradual de fibras solúveis e insolúveis favorece o trânsito intestinal [10]. A atividade física moderada a intensa contribui para a motilidade intestinal e reduz o risco de constipação [11]. Alimentos de menor viscosidade, com menos calorias, menor índice glicêmico e mais água, como certas frutas e vegetais, facilitam o esvaziamento gástrico, ao passo que alimentos ricos em proteínas ou gorduras o retardam e podem agravar a constipação, o que justifica sua limitação temporária em períodos de quadro agudo [10]. Essa recomendação deve ser conciliada com a necessidade de proteína para a preservação da massa muscular (seções 3.4 e 4.1). Quando as estratégias alimentares são insuficientes, a literatura descreve citrato de magnésio em pó, fibras em cápsulas ou pós e polietilenoglicol 3350 (macrogol) [10]. Laxantes e amolecedores fecais, quando necessários, são prescrições adjuvantes de competência médica [8,13,20].",
      "Diarreia e distensão. São menos comuns e ocorrem sobretudo no início do tratamento ou no escalonamento rápido da dose, podendo refletir alterações do trânsito intestinal, dos ácidos biliares ou sensibilidade à gordura. A conduta nutricional inclui evitar refeições volumosas ou ricas em gordura, alimentos picantes, excesso de cafeína, álcool e polióis, como sorbitol, manitol e xilitol, comuns em doces, gomas de mascar e refrigerantes sem açúcar [8,10,13,21]. Em relação às fibras, as fontes divergem: orienta-se evitar temporariamente alimentos ricos em fibras, principalmente os com grãos e sementes [8,13], ou, em alternativa, usar fibra solúvel de forma temporária para dar volume às fezes [10,21]. A hidratação generosa é essencial, pois a desidratação por diarreia pode causar LRA, com ou sem doença renal preexistente [8,10]. Quando o quadro for persistente ou comprometer a ingestão alimentar ou a hidratação, sugere-se ajuste médico da dose [21]. O uso de probióticos no manejo da diarreia é divergente: uma revisão os aponta como possível adjuvante, principalmente quando a causa são antibióticos [11], enquanto outra indica que não há suporte de ECRs de alta qualidade nem consenso [8]."
    ]
  }
];
secoes[4].itens[1].pontos = [
  "Constipação: aumento gradual de fibras (cerca de 25 a 35 g/dia), com pelo menos 2 L de líquidos e atividade física [11,21].",
  "Quando a dieta não basta, há opções como citrato de magnésio, fibras em pó e macrogol; laxantes são de competência médica [8,10,13,20].",
  "Diarreia: evitar refeições volumosas ou gordurosas, picantes, cafeína, álcool e polióis; hidratar generosamente [8,10,13,21]."
];
secoes[4].itens[1].lacunas = [
  "Fibras na diarreia: as fontes divergem entre evitar temporariamente e usar fibra solúvel [8,10,13,21]."
];
secoes[4].itens[1].divergencias = [
  "Probióticos: sem suporte de ECRs de alta qualidade nem consenso [8,11]."
];

/* ---------- 5.3 Dispepsia e refluxo gastroesofágico ---------- */
secoes[4].itens[2].corpo = [
  {
    paragrafos: [
      "A dispepsia e o refluxo gastroesofágico estão entre os eventos adversos gastrointestinais menos comuns do tratamento [10]. Ainda assim, o uso associa-se a risco duas vezes maior de doença do refluxo gastroesofágico (DRGE) [11], o que torna relevante o manejo alimentar desses sintomas.",
      "Na dispepsia e na plenitude pós-prandial, a conduta atua sobre a composição e o horário das refeições: em exacerbações, alimentos leves, com baixo teor de gordura e de fibras, como sopas e preparações brandas, são mais bem tolerados. Rotineiramente, recomenda-se fracionar as refeições, evitar jantares volumosos e tardios, comer devagar, finalizar a refeição ao atingir a saciedade e evitar refeições gordurosas, fritas, picantes ou de grande volume, além de limitar álcool e bebidas gaseificadas [11,20].",
      "Para mitigar o refluxo, recomendam-se porções menores, limitação de alimentos gordurosos ou picantes e permanência em posição ereta por duas a três horas após as refeições, evitando o decúbito pós-prandial [8,13]. Na DRGE, o manejo consiste em refeições pequenas e frequentes, eliminação dos alimentos gatilho, redução do volume alimentar à noite e minimização do álcool [10,11].",
      "Para a eructação e a distensão abdominal, orienta-se limitar alimentos formadores de gases, como feijão, repolho e crucíferas, e bebidas gaseificadas, além de comer devagar [11,12]. A dieta com baixo teor de oligossacarídeos, dissacarídeos, monossacarídeos e polióis fermentáveis (FODMAP) pode ser considerada nos casos de distensão ou gases persistentes [11]. Quando os sintomas são persistentes ou graves, cabe à equipe médica a investigação diagnóstica, que inclui a DRGE, e a intervenção medicamentosa com agentes supressores de acidez gástrica [20]."
    ]
  }
];
secoes[4].itens[2].pontos = [
  "Fracionar as refeições, evitar jantares volumosos e tardios e comer devagar [11,20].",
  "Refluxo: porções menores, evitar gordura e picantes e manter posição ereta por duas a três horas após comer [8,13].",
  "Sintomas persistentes ou graves: investigação e tratamento médicos [20]."
];
secoes[4].itens[2].lacunas = [];
secoes[4].itens[2].divergencias = [];

/* ---------- 5.4 Dor e desconforto abdominal ---------- */
secoes[4].itens[3].corpo = [
  {
    paragrafos: [
      "A dor abdominal acomete de 9% a 20% dos usuários desses fármacos. Em sua maioria, trata-se de desconforto leve, relacionado ao retardo do esvaziamento gástrico, à distensão e à plenitude abdominais [10].",
      "O manejo nutricional da dor e do desconforto de intensidade leve a moderada baseia-se em refeições leves, pequenas e pouco temperadas [12]. Recomenda-se ainda limitar alimentos açucarados, bebidas adoçadas e preparações ricas em gordura, a fim de reduzir a carga osmótica das refeições [13], além de comer devagar e evitar alimentos que produzem gases [12]. A distensão abdominal acompanhada de dor pode ser atenuada com dieta de baixo teor de FODMAP, principalmente quando há suspeita de supercrescimento bacteriano no intestino delgado (SIBO): a literatura a recomenda por quatro a seis semanas, com espaçamento entre as refeições e evitando grandes quantidades de comida à noite [11]. A confirmação do diagnóstico, contudo, deve ser feita por profissional médico.",
      "A dor abdominal deve ser avaliada conforme seu padrão, pois pode indicar diagnósticos que exigem condutas alternativas, como DRGE, colelitíase ou pancreatite [20]. Sintomas persistentes, graves ou progressivos são sinais de alarme e exigem reavaliação médica, com ajuste dietoterápico, ajuste de dose da terapia farmacológica e investigação de diagnósticos alternativos [21]."
    ]
  }
];
secoes[4].itens[3].pontos = [
  "Refeições leves, pequenas e pouco temperadas; reduzir açúcares e gordura [12,13].",
  "Dieta com baixo teor de FODMAP por quatro a seis semanas pode ser considerada em distensão com dor, com diagnóstico confirmado por médico [11].",
  "Dor persistente, grave ou progressiva é sinal de alarme [21]."
];
secoes[4].itens[3].lacunas = [];
secoes[4].itens[3].divergencias = [];

/* ---------- 5.5 Saciedade precoce ---------- */
secoes[4].itens[4].corpo = [
  {
    paragrafos: [
      "A saciedade precoce decorre do retardo do esvaziamento gástrico e da ação central desses fármacos sobre o apetite [11] e, por ser um efeito esperado da terapia, o objetivo do manejo nutricional é assegurar ingestão suficiente de energia, macronutrientes, micronutrientes e líquidos. Nas primeiras semanas, ela pode levar à desidratação, o que exige que esta seja priorizada [8].",
      "Os usuários devem ser orientados a respeitar os sinais de plenitude e a finalizar a refeição ao sentir plenitude confortável, a optar por porções menores e mais frequentes, priorizando as proteínas, com ingestão desacelerada, e a fazer refeições quando houver fome, o que auxilia a adaptação do padrão alimentar à menor capacidade de ingestão [13,20,21]. A inclusão de alimentos ricos em água em refeições menores e a oferta de líquidos entre as refeições contribuem para a hidratação sem aumentar o volume das refeições [11,21].",
      "Nos casos de perda de apetite ou de ingestão alimentar muito baixa, é essencial garantir proativamente a adequação de micronutrientes, com consideração de suplementação de vitamina D, cálcio e multivitamínicos, com ênfase em vitaminas do complexo B e lipossolúveis, magnésio, ferro e zinco, para prevenir deficiências durante períodos de ingestão calórica reduzida. Como a obesidade também pode cursar com deficiências decorrentes de alterações metabólicas e da excreção de nutrientes, a suplementação oral deve ser avaliada de maneira individualizada [11]."
    ]
  }
];
secoes[4].itens[4].pontos = [
  "Respeitar a plenitude; porções menores e mais frequentes, com prioridade para a proteína [13,20,21].",
  "Alimentos ricos em água em refeições menores e líquidos entre as refeições [11,21].",
  "Em ingestão muito baixa, avaliar suplementação individualizada de micronutrientes [11]."
];
secoes[4].itens[4].lacunas = [];
secoes[4].itens[4].divergencias = [];

/* ---------- 5.6 Sintomas graves ---------- */
secoes[4].itens[5].corpo = [
  {
    paragrafos: [
      "Os eventos adversos graves são raros, mas exigem monitoramento clínico durante o tratamento, sobretudo na titulação da dose [15]. O papel do nutricionista consiste em reconhecer os sinais de alarme, orientar o paciente a procurar atendimento e manter a hidratação e a ingestão enquanto o encaminhamento é realizado, pois o diagnóstico e a conduta cabem à equipe médica. Antes do início da terapia, o paciente deve ser orientado a entrar em contato imediato caso os sintomas gastrointestinais apareçam [10]. Constituem sinais de alarme vômitos persistentes, dor abdominal grave, distensão progressiva, desidratação e incapacidade de manter a ingestão oral [21]; vômitos excessivos acompanhados de tontura, confusão e fadiga demandam cuidado emergencial [20].",
      "Desidratação e distúrbios eletrolíticos. A desidratação por náusea intensa, vômitos ou diarreia pode ocasionar palpitações e LRA, com ou sem doença renal preexistente, em geral por hipovolemia [10], o que torna a prevenção da desidratação a principal medida nutricional. Também pode resultar em distúrbios eletrolíticos (como hiponatremia e hipocalemia) e em deficiência de tiamina, com risco de encefalopatia de Wernicke, o que requer revisão clínica da terapia, hidratação e avaliação nutricional [1,5].",
      "Doenças biliares. São o evento grave de maior relevância: em meta-análise, os fármacos associaram-se a maior risco de colelitíase, colecistite e doença biliar. Esses eventos ocorreram em 1,6% dos pacientes, e os fatores de risco incluem doses elevadas e uso prolongado (superior a 26 semanas). O mecanismo é incerto e pode envolver a perda rápida de peso e o esvaziamento retardado da vesícula biliar, secundário à supressão da secreção de colecistoquinina [13]. A literatura refere aumento de 50% no risco de colelitíase, e a dor abdominal deve ser investigada quanto a essa possibilidade, principalmente se acompanhada de perda ponderal rápida [11,20].",
      "Pancreatite e obstrução intestinal. A associação com pancreatite aguda ou obstrução intestinal ainda é incerta [5,11,13]. Diante da suspeita de pancreatite, recomenda-se suspender a terapia farmacológica, sem reiniciá-la se o diagnóstico for confirmado [20]. Esses fármacos devem, em geral, ser evitados em pessoas com doença gastrointestinal grave preexistente, como a gastroparesia [20].",
      "Cetoacidose. A cetoacidose, incluindo a euglicêmica, foi raramente relatada e pode relacionar-se à supressão do apetite, ao retardo do esvaziamento gástrico e à elevada redução de calorias e carboidratos, sobretudo em pessoas com diabetes. O risco aumenta com baixa ingestão de carboidratos, êmese prolongada, desidratação e ingestão inferior a 800 kcal por dia com carboidratos insuficientes, o que reforça a importância do monitoramento da ingestão energética e do encaminhamento clínico precoce [1]."
    ]
  }
];
secoes[4].itens[5].pontos = [
  "Sinais de alarme: vômitos persistentes, dor abdominal grave, distensão progressiva, desidratação e incapacidade de manter a ingestão oral [21].",
  "Conduta do nutricionista: reconhecer os sinais, orientar a busca de atendimento e manter hidratação e ingestão durante o encaminhamento [15].",
  "Dor abdominal com perda de peso rápida deve ser investigada quanto a doenças biliares [11,20]."
];
secoes[4].itens[5].lacunas = [
  "A associação com pancreatite aguda e obstrução intestinal permanece incerta [5,11,13]."
];
secoes[4].itens[5].divergencias = [
];

window.SITE = { config: config, secoes: secoes, referencias: referencias };
})();