export interface SyllabusSubsection {
  subtitle: string;
  items: string[];
}

export interface SyllabusSection {
  heading: string;
  intro?: string;
  items?: string[];
  subsections?: SyllabusSubsection[];
}

export interface CourseSyllabus {
  overview?: string;
  scheme?: { label: string; value: string }[];
  sections: SyllabusSection[];
}

export const syllabusData: Record<string, CourseSyllabus> = {
  NDA: {
    overview:
      "The National Defence Academy (NDA) Examination is conducted by the UPSC for admission into the Army, Navy, and Air Force wings of NDA and the Naval Academy.",
    scheme: [
      { label: "Paper I — Mathematics", value: "150 mins · 300 marks" },
      { label: "Paper II — General Ability Test (GAT)", value: "150 mins · 600 marks" },
      { label: "Total (Written)", value: "900 marks" },
      { label: "SSB Interview", value: "900 marks" },
    ],
    sections: [
      {
        heading: "Paper I: Mathematics",
        subsections: [
          { subtitle: "Algebra", items: ["Sets, Venn diagrams, De Morgan laws", "Real & complex numbers", "Binary number system", "AP, GP, HP", "Quadratic equations & linear inequalities", "Permutations & combinations", "Binomial theorem", "Logarithms"] },
          { subtitle: "Matrices & Determinants", items: ["Types & operations", "Determinants & properties", "Adjoint, inverse", "Cramer's Rule & Matrix Method"] },
          { subtitle: "Trigonometry", items: ["Angles, ratios, identities", "Sum, difference, multiple angles", "Inverse trig functions", "Heights & distances"] },
          { subtitle: "Analytical Geometry (2D & 3D)", items: ["Cartesian system, distance formula", "Straight line, circle, conic sections", "Coordinates in space, direction cosines", "Plane, line, sphere"] },
          { subtitle: "Differential Calculus", items: ["Functions, limits, continuity", "Derivatives & applications", "Maxima & minima"] },
          { subtitle: "Integral Calculus & Differential Equations", items: ["Methods of integration", "Definite integrals, area under curves", "First-order differential equations"] },
          { subtitle: "Vector Algebra", items: ["Vectors in 2D & 3D", "Dot & cross product", "Applications"] },
          { subtitle: "Statistics & Probability", items: ["Mean, median, mode, variance", "Conditional probability, Bayes' theorem", "Binomial distribution"] },
        ],
      },
      {
        heading: "Paper II: General Ability Test (GAT)",
        subsections: [
          { subtitle: "Part A — English (200 marks)", items: ["Grammar & sentence structure", "Vocabulary, synonyms, antonyms", "Comprehension passages", "Error detection & sentence improvement"] },
          { subtitle: "Physics", items: ["Motion, force, laws of motion", "Work, energy, power", "Heat, sound, optics", "Electricity & magnetism"] },
          { subtitle: "Chemistry", items: ["Physical & chemical changes", "Atomic structure", "Acids, bases, salts", "Oxidation & reduction"] },
          { subtitle: "General Science", items: ["Living & non-living organisms", "Human body & health", "Solar system & space"] },
          { subtitle: "History & Freedom Movement", items: ["Ancient, Medieval, Modern India", "Indian Freedom Movement", "Constitution & governance", "World history"] },
          { subtitle: "Geography", items: ["Earth structure, climate", "Natural resources", "Indian agriculture & industry"] },
          { subtitle: "Current Affairs", items: ["National & international events", "Defence-related news", "Sports, awards, personalities"] },
        ],
      },
      {
        heading: "SSB Interview (Intelligence & Personality Test)",
        subsections: [
          { subtitle: "Stage I", items: ["Officer Intelligence Rating (OIR)", "Picture Perception & Description Test (PP&DT)"] },
          { subtitle: "Stage II", items: ["Psychological Tests", "Group Testing Officer (GTO) Tasks", "Personal Interview", "Conference"] },
          { subtitle: "Assessment Criteria", items: ["Officer Like Qualities (OLQs)", "Leadership & communication", "Decision-making", "Mental & physical robustness"] },
        ],
      },
    ],
  },

  CDS: {
    overview:
      "The Combined Defence Services (CDS) Examination is conducted by the UPSC for recruitment into IMA, INA, AFA and OTA.",
    scheme: [
      { label: "English (IMA/INA/AFA & OTA)", value: "2 hrs · 100 marks" },
      { label: "General Knowledge", value: "2 hrs · 100 marks" },
      { label: "Elementary Mathematics (IMA/INA/AFA only)", value: "2 hrs · 100 marks" },
      { label: "SSB Interview", value: "300 marks" },
    ],
    sections: [
      {
        heading: "Paper I: English",
        items: ["Grammar & usage", "Vocabulary (synonyms & antonyms)", "Sentence structure", "Comprehension passages", "Error detection", "Sentence improvement", "Ordering of words & sentences"],
      },
      {
        heading: "Paper II: General Knowledge",
        subsections: [
          { subtitle: "History", items: ["Ancient, Medieval, Modern India", "Indian Freedom Movement", "World history"] },
          { subtitle: "Geography", items: ["Physical & Indian geography", "Economic geography"] },
          { subtitle: "Polity", items: ["Indian Constitution", "Governance & political system", "Panchayati Raj"] },
          { subtitle: "Economy", items: ["Basic concepts", "Indian economy overview", "Budget, planning"] },
          { subtitle: "General Science", items: ["Physics, Chemistry, Biology basics", "Human body & diseases"] },
          { subtitle: "Current Affairs", items: ["National & international events", "Defence news, awards, sports"] },
        ],
      },
      {
        heading: "Paper III: Elementary Mathematics (IMA/INA/AFA only)",
        subsections: [
          { subtitle: "Arithmetic", items: ["Number system, HCF & LCM", "Ratio & proportion, percentage", "Profit & loss", "Time & work, speed & distance"] },
          { subtitle: "Algebra", items: ["Identities, simple equations", "Quadratic equations", "Logarithms"] },
          { subtitle: "Trigonometry", items: ["Ratios, identities", "Heights & distances"] },
          { subtitle: "Geometry & Mensuration", items: ["Lines, angles, triangles, circles", "Areas, volumes, surface areas"] },
          { subtitle: "Statistics", items: ["Mean, median, mode", "Data interpretation"] },
        ],
      },
      {
        heading: "SSB Interview",
        subsections: [
          { subtitle: "Stage I", items: ["OIR Test", "PP&DT"] },
          { subtitle: "Stage II", items: ["Psychological Tests", "GTO Tasks", "Personal Interview", "Conference"] },
        ],
      },
    ],
  },

  AFCAT: {
    overview:
      "AFCAT is conducted by the Indian Air Force for recruitment into the Flying Branch, Ground Duty (Technical) and Ground Duty (Non-Technical).",
    scheme: [
      { label: "AFCAT (All Branches)", value: "2 hrs · 100 Q · 300 marks" },
      { label: "EKT (Technical Branch only)", value: "45 mins · 50 Q · 150 marks" },
      { label: "AFSB Interview", value: "300 marks" },
    ],
    sections: [
      {
        heading: "AFCAT Syllabus",
        subsections: [
          { subtitle: "General Awareness", items: ["History, Geography, Polity", "Economy, General Science", "Defence, Current Affairs", "Sports, awards, personalities"] },
          { subtitle: "Verbal Ability in English", items: ["Comprehension", "Error detection", "Sentence completion", "Synonyms & antonyms", "Fill in the blanks"] },
          { subtitle: "Numerical Ability", items: ["Number system, ratio, percentage", "Profit & loss", "Time, work, speed, distance", "Simple & compound interest", "Average, basic algebra"] },
          { subtitle: "Reasoning & Military Aptitude", items: ["Verbal & non-verbal reasoning", "Analogy, classification", "Series, coding-decoding", "Spatial ability, data interpretation"] },
        ],
      },
      {
        heading: "EKT Syllabus (Technical Branch only)",
        subsections: [
          { subtitle: "Mechanical Engineering", items: ["Engineering Mechanics", "Strength of Materials", "Thermodynamics", "Fluid Mechanics", "Machine Design", "Production Engineering"] },
          { subtitle: "Electrical & Electronics", items: ["Basic Electrical Engineering", "Circuit Theory, Control Systems", "Electrical Machines, Power Systems", "Analog & Digital Electronics"] },
          { subtitle: "Computer Science", items: ["Programming concepts", "Data structures", "Computer networks", "Operating systems", "DBMS"] },
        ],
      },
      {
        heading: "AFSB Interview",
        subsections: [
          { subtitle: "Stage I", items: ["OIR Test", "PPDT"] },
          { subtitle: "Stage II", items: ["Psychological Tests", "GTO Tasks", "Personal Interview", "Conference"] },
        ],
      },
    ],
  },

  "Airforce X & Y": {
    overview:
      "Indian Air Force X & Y Group recruitment (Agniveer Vayu) selects candidates for Group X (Technical), Group Y (Non-Technical), and combined X & Y trades.",
    scheme: [
      { label: "Group X (Technical)", value: "60 mins · 60 Q · 60 marks" },
      { label: "Group Y (Non-Technical)", value: "45 mins · 50 Q · 50 marks" },
      { label: "Both X & Y", value: "85 mins · 100 Q · 100 marks" },
    ],
    sections: [
      {
        heading: "Group X Syllabus (Technical)",
        subsections: [
          { subtitle: "English", items: ["Comprehension", "Error detection & sentence correction", "Synonyms & antonyms", "Fill in the blanks"] },
          { subtitle: "Mathematics", items: ["Sets, relations, functions", "Trigonometry, quadratic equations", "Permutations & combinations", "Binomial theorem", "Coordinate & 3D geometry", "Calculus basics", "Probability & statistics"] },
          { subtitle: "Physics", items: ["Kinematics, laws of motion", "Work, energy, power, gravitation", "Thermodynamics, oscillations & waves", "Electrostatics, current electricity", "Magnetism & EMI, optics", "Modern physics"] },
        ],
      },
      {
        heading: "Group Y Syllabus (Non-Technical)",
        subsections: [
          { subtitle: "English", items: ["Grammar & usage", "Vocabulary", "Comprehension", "Sentence formation"] },
          { subtitle: "Reasoning", items: ["Verbal & non-verbal reasoning", "Analogy, coding-decoding", "Series completion, classification"] },
          { subtitle: "General Awareness", items: ["Current affairs", "General science", "Basic history & geography", "Sports, defence news"] },
        ],
      },
      {
        heading: "Selection Process",
        subsections: [
          { subtitle: "Phase II — PFT & Adaptability", items: ["1.6 km run", "Push-ups, sit-ups, squats", "Adaptability Tests I & II"] },
          { subtitle: "Phase III — Medical", items: ["General medical standards", "Vision & hearing", "Overall fitness"] },
        ],
      },
    ],
  },

  CLAT: {
    overview:
      "CLAT is a national-level law entrance conducted by the Consortium of NLUs for UG (BA LL.B etc.) and PG (LL.M) programs.",
    scheme: [
      { label: "Duration", value: "2 hrs" },
      { label: "Total Questions", value: "120 · 120 marks" },
      { label: "Marking", value: "+1 correct, −0.25 wrong" },
    ],
    sections: [
      {
        heading: "CLAT UG Syllabus",
        subsections: [
          { subtitle: "English Language", items: ["Reading comprehension", "Vocabulary (synonyms & antonyms)", "Grammar & usage", "Sentence correction", "Inference-based questions"] },
          { subtitle: "Current Affairs & GK", items: ["National & international current affairs", "Legal & constitutional developments", "Awards & honors", "Sports, personalities", "History, geography, culture"] },
          { subtitle: "Legal Reasoning", items: ["Legal principles & facts", "Application of law", "Constitution of India basics", "Important legal judgments", "Rights & duties"] },
          { subtitle: "Logical Reasoning", items: ["Arguments & conclusions", "Assumptions & inferences", "Analogies", "Critical reasoning passages"] },
          { subtitle: "Quantitative Techniques", items: ["Percentages, ratios", "Data interpretation", "Averages, profit & loss", "Time & work"] },
        ],
      },
      {
        heading: "CLAT PG Syllabus",
        items: ["Constitutional Law", "Jurisprudence", "Administrative Law", "Contract Law", "Torts", "Criminal Law", "International Law", "Family Law", "Property Law"],
      },
    ],
  },

  CUET: {
    overview:
      "CUET (UG) is conducted by the NTA for admission into UG programs across central, state, and participating universities.",
    scheme: [
      { label: "Section I — Language Test", value: "45 mins · 200 marks" },
      { label: "Section II — Domain Subjects", value: "45 mins · 200 marks" },
      { label: "Section III — General Test", value: "60 mins · 250 marks" },
      { label: "Marking", value: "+5 correct, −1 wrong" },
    ],
    sections: [
      {
        heading: "Section I: Language Test",
        items: ["Reading comprehension (factual, literary, narrative)", "Vocabulary — synonyms & antonyms", "Grammar & usage", "Verbal ability"],
      },
      {
        heading: "Section II: Domain Subjects",
        intro: "Based on Class 12 NCERT curriculum. Choose subjects per university requirement.",
        items: ["Physics", "Chemistry", "Mathematics", "Biology", "Accountancy", "Business Studies", "Economics", "History", "Political Science", "Geography"],
      },
      {
        heading: "Section III: General Test",
        subsections: [
          { subtitle: "GK & Current Affairs", items: ["National & international events", "Awards & honors", "Personalities, sports"] },
          { subtitle: "General Mental Ability", items: ["Logical & analytical reasoning", "Series, patterns", "Coding & decoding"] },
          { subtitle: "Numerical Ability", items: ["Percentages, ratios", "Profit & loss", "Time, speed, distance", "Simplification"] },
          { subtitle: "Quantitative Reasoning", items: ["Data interpretation", "Case-based numerical problems"] },
        ],
      },
    ],
  },

  "Sainik School": {
    overview:
      "AISSEE is conducted by the NTA for admission to Sainik Schools in Class VI and Class IX. Sainik Schools prepare students for entry into NDA and other defence services.",
    scheme: [
      { label: "Class VI", value: "150 mins · 300 marks" },
      { label: "Class IX", value: "180 mins · 400 marks" },
    ],
    sections: [
      {
        heading: "Class VI Syllabus",
        subsections: [
          { subtitle: "Mathematics", items: ["Number system, LCM & HCF", "Fractions & decimals", "Percentage, ratio & proportion", "Profit & loss, simple interest", "Geometry, perimeter & area", "Data handling"] },
          { subtitle: "General Knowledge", items: ["Current affairs", "Basic science", "History & culture", "Geography"] },
          { subtitle: "Language (English/Hindi)", items: ["Vocabulary", "Grammar", "Comprehension", "Sentence formation"] },
          { subtitle: "Intelligence", items: ["Analogy & classification", "Coding & decoding", "Series, pattern recognition"] },
        ],
      },
      {
        heading: "Class IX Syllabus",
        subsections: [
          { subtitle: "Mathematics", items: ["Algebra, linear equations", "Geometry, mensuration", "Statistics, probability"] },
          { subtitle: "English", items: ["Grammar & usage", "Vocabulary", "Comprehension", "Writing skills"] },
          { subtitle: "Intelligence", items: ["Verbal & non-verbal reasoning", "Logical & analytical thinking"] },
          { subtitle: "General Science", items: ["Physics, Chemistry, Biology basics", "Everyday science"] },
          { subtitle: "Social Science", items: ["History, Civics, Geography", "Indian culture & heritage"] },
        ],
      },
      {
        heading: "Selection Process",
        items: ["Written Examination", "Medical Examination", "Final Merit List"],
      },
    ],
  },

  RMS: {
    overview:
      "The Rashtriya Military Schools (RMS) Common Entrance Test (CET) is conducted by the Directorate General of Military Training for admission into Class VI and Class IX in CBSE-affiliated RMS institutions.",
    scheme: [
      { label: "Class VI", value: "150 mins · 200 marks" },
      { label: "Class IX", value: "180 mins · 300 marks" },
    ],
    sections: [
      {
        heading: "Class VI Syllabus",
        subsections: [
          { subtitle: "English", items: ["Vocabulary", "Grammar", "Comprehension", "Sentence formation"] },
          { subtitle: "Mathematics", items: ["Number system, HCF & LCM", "Fractions & decimals", "Percentage, ratio & proportion", "Profit & loss, basic geometry", "Time, speed & distance"] },
          { subtitle: "Intelligence Test", items: ["Verbal & non-verbal reasoning", "Analogy, classification", "Series, coding & decoding"] },
        ],
      },
      {
        heading: "Class IX Syllabus",
        subsections: [
          { subtitle: "English", items: ["Grammar & usage", "Vocabulary", "Comprehension", "Writing skills"] },
          { subtitle: "Mathematics", items: ["Algebra, linear equations", "Geometry, mensuration", "Statistics, probability"] },
          { subtitle: "General Science", items: ["Physics, Chemistry, Biology basics", "Everyday science"] },
          { subtitle: "Social Science", items: ["History, Civics, Geography", "Indian culture & heritage"] },
          { subtitle: "Intelligence Test", items: ["Logical reasoning", "Analytical ability", "Pattern recognition"] },
        ],
      },
      {
        heading: "Selection Process",
        items: ["Written Examination (CET)", "Interview", "Medical Examination", "Final Merit List"],
      },
    ],
  },

  RIMC: {
    overview:
      "The Rashtriya Indian Military College (RIMC) Entrance Exam is conducted for admission into Class VIII at RIMC, Dehradun. It is one of the premier institutions preparing students for entry into the NDA.",
    scheme: [
      { label: "English", value: "2 hrs · 125 marks" },
      { label: "Mathematics", value: "1 hr 30 mins · 200 marks" },
      { label: "General Knowledge", value: "1 hr · 75 marks" },
      { label: "Total Written", value: "400 marks" },
      { label: "Viva Voce", value: "50 marks" },
    ],
    sections: [
      {
        heading: "English",
        items: ["Reading comprehension", "Grammar & usage", "Vocabulary", "Sentence formation", "Essay writing", "Letter writing"],
      },
      {
        heading: "Mathematics",
        items: ["Number system, HCF & LCM", "Fractions & decimals", "Ratio & proportion, percentage", "Profit & loss, simple interest", "Algebra (basic equations)", "Geometry, mensuration", "Data interpretation"],
      },
      {
        heading: "General Knowledge",
        items: ["Current affairs", "History", "Geography", "General science", "Civics", "Important events & personalities"],
      },
      {
        heading: "Viva Voce & Medical",
        subsections: [
          { subtitle: "Viva Voce (50 marks)", items: ["Communication skills", "General awareness", "Confidence & personality", "Intelligence & presence of mind"] },
          { subtitle: "Medical Examination", items: ["Physical fitness standards", "Vision & hearing tests", "Overall health assessment"] },
        ],
      },
    ],
  },
};
