/* ===== CONTENU À MODIFIER : textes, expériences, projets, certifications, photo ===== */
const DATA = {
  name: "Lionel Nagueu Djambong", first: "Lionel", mid: "Nagueu", last: "Djambong",
  job: "Data Analyst | Analytics Engineer",
  photo: "assets/img/Lionel.png", // votre photo détourée (fond transparent) : assets/img/photo.png
  logo: "assets/img/logo2.png",   // votre logo (header et footer) ; sans fichier, « LD. » s’affiche
  roleLine: "Data Analyst | Analytics Engineer",
  place: "Basée en France",
  email: "lpnagueudjambong@gmail.com",
  location: "Lille, France · Disponible en distanciel",
  social: [["bi-linkedin","https://www.linkedin.com/in/lionel-nagueu-djambong-7a4a1715a","LinkedIn"],["bi-github","https://github.com/nagueuleo/","GitHub"],["bi-envelope","mailto:lpnagueudjambong@gmail.com","E-mail"],["bi-youtube","https://www.youtube.com/@lionelperinnagueudjambong677/videos","Youtube"]],
  stats: [[2,"ans d’expérience","+"],[18,"projets réalisés","+"],[70,"Réductions de temps d'analyse","%"]],
  profile: ["Data Analyst avec 2 ans d’expérience en environnements variés (Energie, agriculture, Banque), Je conçois des pipelines de données fiables  via SQL, Snowflake, dbt, Power BI et Machine Learning.","Chaque pipeline que je construis, chaque modèle que j’entraîne, chaque dashboard que je livre a un seul objectif : créer de la valeur métier mesurable."],
  avail: "Disponible dès maintenant · Mobilité France, Europe, Afrique et Amérique",
  tiles: ["Power BI · DAX","Python · Pandas","SQL · PL/SQL","Snowflake, Databricks","Machine Learning","DBT · ELT","BigQuery · GCP","Airflow · Airbyte","Docker · Git · CI/CD", "JIRA"],
  career: [
    {when:"Décembre 2025 – Juin 2026 · 7 mois · Hybride",role:"Data anlyst | Analytics engineer",org:"Crédit Agricole(Sofinco)",tag:"Banque / Finance",points:[
      "Développement et documentation de modèles de données analytiques avec dbt, en structurant les transformations et les tests de qualité.",
      "Implémentation d'une solution de Data Observability avec Elementary, assurant la surveillance automatisée de la fraîcheur des données, la détection des anomalies et le contrôle de la qualité des modèles dbt.",
      "Conception d'un dashboard Power BIdédié au monitoring des flux de données et au suivi des KPI de qualité, fiabilité et fraîcheur.",
      "Orchestration des pipelines de monitoring avec Apache Airflow, automatisant l'exécution des contrôles et la mise à jour des indicateurs.",
      "Réduction de 70 % du temps d'analyse des équipes marketing grâce à l'automatisation et à la centralisation du suivi des indicateurs."
      ]},
    {when:"Septembre 2023 – Août 2024 · 12 mois · Yaoundé",role:"Data anlyst | Analytics engineer",org:"Togettech",tag:"Energie",points:[
      "Conception et développement de pipelines ELT avec Databricks pour le traitement des données énergétiques.",
      "Modélisation et transformation des données avec dbt afin de produire des jeux de données fiables et exploitables.",
      "Orchestration et automatisation des jobs avec Databricks Workflows, avec optimisation des traitements et réduction de 35 % des délais de mise à disposition des données.",
      "Développement de tableaux de bord interactifs avec Power BI pour le suivi et l’analyse des indicateurs énergétiques."
    ]},
    {when:"Septembre 2022 – Septembre 2023 · 12 mois · Yaoundé",role:"Data Analyst",org:"Togettech",tag:"Agriculture / climat",points:[
      "Extraction et collecte de données agricoles via des API avec Python.",
      "Nettoyage, transformation et modélisation des données avec SQL, Databricks et dbt.",
      "Réalisation d'analyses exploratoires (EDA) et calcul des indicateurs clés de performance (KPI) du secteur agricole.",
      "Conception de tableaux de bord interactifs avec Power BI pour visualiser les indicateurs et suivre l'évolution des produits agricoles camerounais."
      ]}
  ],
  tools: [
    {g:"Business Intelligence & Reporting",items:["PowerBI","DAX","Power Query","Tableau","Excel","conception de tableaux de bord et visualisation des données."]},
    {g:"Business Analysis & Data Management ",items:["Analyse des besoins métier","définition de KPI","analyse des processus","Data quality", "modélisation des données", "reporting et aide à la décision"]},
    {g:"Analyse & Manipulation des données ",items:["Python","SQL","analyse exploratoire (EDA)","extraction et transformation des données"]},
    {g:"Automatisation & Orchestration",items:["Apache Airflow","Databricks Workflows","Automatisation des traitements et contrôles de qualité"]},
    {g:"Data Transformation & Architecture ",items:["dbt","Databricks","Talend open studio","Snowflake", "modélisation dimensionnelle (Kimball)", "pipelines ELT"]},
    {g:"Outils & Méthodologies",items:["Git","Github","Gitlab","Jira", "Machine Learning", "Agilité"]}
  ],
  education: [
    {t:"Expert en Architecture des Système informatique: Big Data et IA",org:"ECOLE-IT",y:"2024-2026"},
    {t:"Master 2 Informatique fondamentale",org:"Université de Yaoundé I",y:"2020-2022"},
  ],
  certs: [
    {t:"Apprendre l'analyse des données",org:"LinkedIn Learning",y:"2026",logo:"linkedin",done:true},
    {t:"Gitlab",org:"linkedIn Learning",y:"2026",logo:"linkedin",done:true},
    {t:"Snowflake",org:"SimpliLearn",y:"2025",logo:"simplilearn",done:true},
    {t:"Power BI beginers",org:"SimpliLearn",y:"2025",logo:"simplilearn",done:true},
    {t:"Databricks",org:"SimpliLearn",y:"2025",logo:"simplilearn",done:true},
    {t:"SQL Associate",org:"SimpliLearn",y:"2025",logo:"simplilearn",done:true},
    {t:"dbt Fundamentals",org:"dbt labs",y:"2026",logo:"dbt",done:true},
  ],
  cv: "assets/CV_Lionel_Nagueu_Data_France.pdf", // remplacez par votre CV
  filters: ["Tous","PowerBI","DBT","Machine Learning"],
  /* img: "assets/img/projets/nom.png" (capture), live / video / github : liens */
  projects: [
    {t:"PL analysis – Première league dashboard",cat:"DBT",tags:["DBT","SQL","PowerBi", "Databricks","Github"],d:"Pipeline d'extraction, de chargement et de traitement du football anglais (1M+ lignes, Kaggle) : ELT, orchestration github action, ccd-ci, dbt, puis déploiement d’un dashboard interactif sur power bi services pour l'anlyse des meilleurs equipes et arbites de la saision.",m:["4 dashboards","MEP"],img:"assets/img/pl.png",video:"https://youtu.be/-IMZpqU2yYE?si=LwTVVx1Vz7-9FvYf"},
    {t:"Health Analysis",cat:"PowerBI",tags:["PowerBI","SQL","Excel","Databricks","DBT"],d:"Pipeline end-to-end sur données des patients : ingestion Python → Snowflake (RAW/STAGING/GOLD) → dashboard Power BI 7 pages. Score des patient, segmentation par âge et cholestérol.",m:["10 entretien","40% taux de satisfaction","7 pages Power BI"],img:"assets/img/hosto.png", live:"https://app.powerbi.com/view?r=eyJrIjoiNTBlYWVlYmYtZmY2Yy00NDljLThjOGUtZmFjYzQyMDJhYjExIiwidCI6IjA1ZjcyOTg3LTczY2YtNGI5Yi1iNTUwLTI2YTk0MTg4NjhmNyIsImMiOjl9"},
    {t:"E-commerce – Sales Performance",cat:"PowerBI",tags:["PowerBI","DAX","Power Query"],d:"Dashboard 3 pages : Acceuil, analyse produit, analyse géographique. KPIs N/N-1, scatter plot remise vs profit.",m:["3 pages","DAX avancé"],img:"assets/img/com.png",live:"https://app.powerbi.com/view?r=eyJrIjoiOGM0YWI4MGUtZjQxZC00ZTgxLTkxMzItYzlkODViNzgzOGI2IiwidCI6IjA1ZjcyOTg3LTczY2YtNGI5Yi1iNTUwLTI2YTk0MTg4NjhmNyIsImMiOjl9"},
    {t:"Market Place – Suivi des ventes",cat:"DBT",tags:["PowerBI","DBT","Postgresql", "SQL","Elementary dbt"],d:"Analyse des ventes de produits de la Market Place : ventes (562k), 118 commandes, suivi des performances sur les ventes.",m:["3 pages","562k ventes"],img:"assets/img/ventes.png",video:"https://youtu.be/DkdCEnLg_PQ?si=ifpLNBdeaovzKAWs"},
    {t:"Weather analysis – Nord de France",cat:"PowerBI",tags:["PowerBI","DAX","Climat"],d:"Identification des changement du climat de la région du Nord de la France.Humidit, précipitation, chance de pluie.",m:["Data visualization","Power Query","DAX"],img:"assets/img/climat.png",live:"https://app.powerbi.com/view?r=eyJrIjoiZTA4ZjkzNDYtYzQyNS00M2RjLWI2MGEtZGVhMjViZWRkNzkwIiwidCI6IjA1ZjcyOTg3LTczY2YtNGI5Yi1iNTUwLTI2YTk0MTg4NjhmNyIsImMiOjl9"},
    {t:"King_IA_apps – Détecion de la pneumonie",cat:"Machine Learning",tags:["Python","ML","Deep Leaning","Mobilenet","Streamlit"],d:"Feature engineering (EDA), Fine-turning(fine-tuning), Modèle VGG et Mobile-net .",m:["F1-Score/Recall/precision/accuracy","ROC curve","VGG","Mobile-net"],img:"assets/img/pn.png",github:"https://github.com/nagueuleo/King_IA_apps"},
    {t:"CAR ANALYSIS – Performances et prix des voitures",cat:"PowerBI",tags:["PowerBI","DAX","Power Query"],d:"Exploration des données des voitures, 2 Pages, Performances et prix des voitures par pays et catégories.",m:["30K lignes","2 pages","Performances"],img:"assets/img/car.png",live:"https://app.powerbi.com/view?r=eyJrIjoiNDQyYjkyMTMtNTMwZi00Yzg4LWE3NzAtZGMyM2VkZDZmMjg5IiwidCI6IjA1ZjcyOTg3LTczY2YtNGI5Yi1iNTUwLTI2YTk0MTg4NjhmNyIsImMiOjl9"},
    {t:"Pulse Marketing – Analyse multi-canal",cat:"PowerBI",tags:["PowerBI","Power Query","DAX"],d:"Suivi des performances commerciales par région et catégorie.",m:["PowerBI","Power Query","Dashboard"],img:"assets/img/pulse.png",live:"https://app.powerbi.com/view?r=eyJrIjoiMDU2M2Y0NTMtM2Q5MC00Mzg4LWFiYjQtNTkzNWJkYjQ5MThjIiwidCI6IjA1ZjcyOTg3LTczY2YtNGI5Yi1iNTUwLTI2YTk0MTg4NjhmNyIsImMiOjl9"}
  ]
};
