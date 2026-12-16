/* ==========================================================
   ANNUAIRE DES CONTACTS — à compléter par chaque groupe
   ----------------------------------------------------------
   Un contact = un bloc { ... }. Il apparaît automatiquement :
     - sur la page de son (ses) thème(s)
     - dans l'annuaire général (contacts.html)

   themes  : un ou plusieurs parmi
             "mixite", "nourriture", "biodiversite", "climat",
             "dechets", "mobilite", "charte"
   statut  : texte court affiché en étiquette
             (ex. "Fournisseur", "Interlocuteur", "Exemple à contacter")
   todo    : true = carte affichée en "à compléter" (hachurée)
   Laisser "" pour un champ vide : il ne s'affichera pas.
   ========================================================== */

window.CONTACTS = [
  /* ---------- MOBILITÉ (dossier « Venir à La Sirène autrement ») ---------- */
  {
    nom: "Altinnova",
    themes: ["mobilite"],
    type: "Fabricant français",
    statut: "Fournisseur",
    role: "Stations de réparation et de gonflage pour vélos. Modèles ALTAO Fix (environ 1 390 € TTC) et ALTAO Fix'Air, réparation et gonflage réunis (environ 3 000 € TTC). Prix publics relevés chez un revendeur, devis gratuit auprès du fabricant.",
    lieu: "6 rue du Docteur Guinard, 42680 Saint-Marcellin-en-Forez",
    site: "https://www.altinnova.com/contact/",
    email: "commercial@altinnova.com",
    tel: "+33 4 77 52 32 88",
    todo: false
  },
  {
    nom: "Abri-Plus",
    themes: ["mobilite"],
    type: "Fournisseur",
    statut: "Pour comparer",
    role: "Autre fournisseur à consulter pour comparer les devis de borne vélo.",
    lieu: "", site: "",
    email: "laurence@abri-plus.com",
    tel: "",
    todo: false
  },
  {
    nom: "Nielsen Concept",
    themes: ["mobilite"],
    type: "Fournisseur",
    statut: "Pour comparer",
    role: "Autre fournisseur à consulter pour comparer les devis de borne vélo.",
    lieu: "", site: "",
    email: "contact@nielsenconcept.com",
    tel: "",
    todo: false
  },
  {
    nom: "Dero",
    themes: ["mobilite"],
    type: "Fabricant",
    statut: "Pour comparer",
    role: "Présenté comme le plus grand fabricant mondial de stations de réparation.",
    lieu: "", site: "", email: "", tel: "",
    todo: false
  },
  {
    nom: "Yélo et Commune de La Rochelle",
    themes: ["mobilite"],
    type: "Transport public",
    statut: "Interlocuteur",
    role: "Négocier le maintien prolongé d'une ligne dédiée après les concerts vers Périgny, Lagord et Aytré.",
    lieu: "La Rochelle", site: "", email: "", tel: "",
    todo: false
  },
  {
    nom: "Les Arbres de La Rochelle",
    themes: ["mobilite"],
    type: "Association",
    statut: "Exemple à contacter",
    role: "Partenaire possible pour planter un arbre dans l'agglomération à chaque palier de 1 000 trajets verts (Mur des kilomètres verts).",
    lieu: "La Rochelle", site: "", email: "", tel: "",
    todo: false
  },

  /* ---------- ADAPTATION CLIMATIQUE ----------
     Contacts pour un futur travail avec La Sirène : à transmettre.
     (Les lieux qui ont déjà réalisé nos idées ne sont pas des contacts :
      ils sont listés dans « Projets déjà réalisés ailleurs » sur climat.html.) */
  {
    nom: "Ovive",
    themes: ["climat"],
    type: "Entreprise",
    statut: "Fournisseur",
    role: "Collecte et valorise les coquilles d'huîtres à Périgny depuis 1989. Piste pour le comptoir du bar en coquilles, les pavés drainants et la reprise des coquilles du festival SWIM.",
    lieu: "1 rue Claude Chappe, 17180 Périgny", site: "https://www.ovive-sa.fr", email: "ovive@ovive-sa.fr", tel: "05 46 45 44 10",
    todo: false
  },
  {
    nom: "Hoffmann Green Cement",
    themes: ["climat"],
    type: "Fabricant",
    statut: "Fournisseur",
    role: "Ciment H-UKR sans clinker : environ deux tiers de CO2 en moins qu'un ciment classique (chiffre du fabricant). À demander pour les dalles et fondations de l'extension, selon les usages autorisés.",
    lieu: "6 La Bretaudière, Chaillé-sous-les-Ormeaux, 85310 Rives de l'Yon", site: "https://www.ciments-hoffmann.fr/", email: "contact@ciments-hoffmann.fr", tel: "02 51 46 06 00",
    todo: false
  },
  {
    nom: "Inox System",
    themes: ["climat"],
    type: "Entreprise",
    statut: "Fournisseur",
    role: "Câbles et filets en inox (gammes marine, industrielle et design), câbles sertis sur mesure : piste pour les grimpantes sur câbles des façades.",
    lieu: "", site: "", email: "", tel: "01 39 19 11 00",
    todo: false
  },
  {
    nom: "ID Paris",
    themes: ["climat"],
    type: "Entreprise",
    statut: "Fournisseur",
    role: "Peintures à base de poudre de coquillage, utiles pour les murs de l'extension. Propose aussi effets décoratifs et produits d'ébénisterie.",
    lieu: "", site: "https://www.id-paris.com", email: "", tel: "",
    todo: false
  },
  {
    nom: "Pure & Paint",
    themes: ["climat"],
    type: "Magasin de peinture",
    statut: "Fournisseur",
    role: "Peintures de grande qualité, à formulation biosourcée et sans pétrole : une alternative pour les murs de l'extension.",
    lieu: "40 rue des Remparts d'Ainay, 69002 Lyon", site: "https://www.pureandpaint.com", email: "", tel: "06 23 62 04 16",
    todo: false
  },
  {
    nom: "Ostrea",
    themes: ["climat"],
    type: "Fabricant · matériau en coquillages",
    statut: "Fournisseur",
    role: "Matériau minéral bas carbone fait de coquillages recyclés (huîtres, Saint-Jacques…), sans résine ni cuisson, fabriqué près de Rennes : plans de travail (dont le comptoir du bar), plateaux de mobilier, dalles de sol et revêtement mural. Environ 7,5 kg de CO2 par m², cinq fois moins que la céramique (chiffre du fabricant). Contact dédié aux architectes et agenceurs ; échantillons et catalogue en ligne.",
    lieu: "Près de Rennes (Bretagne)", site: "https://ostrea.fr", email: "flora@ostrea.fr", tel: "06 85 70 33 93",
    todo: false
  },
  {
    nom: "VIVAÔ",
    themes: ["climat"],
    type: "Fabricant · pavés perméables",
    statut: "Fournisseur",
    role: "Matériaux biosourcés à base de coquilles d'huîtres recyclées, fabriqués en France (Vendée) : pavés perméables qui laissent passer l'eau (moins de ruissellement, plus de fraîcheur) pour perméabiliser le parking et le parvis, et substrats pour toitures végétalisées. Déjà utilisés pour des parkings et des places publiques. Contact par formulaire, réponse sous 24 h.",
    lieu: "Vendée", site: "https://vivao.fr/contact/", email: "", tel: "",
    todo: false
  }
  ,

  /* ---------- NOURRITURE : producteurs de boissons et partenaires ---------- */
  { nom: "Brasserie de la Presqu'île d'Arvert", themes: ["nourriture"], type: "Soda · Cola charentais", statut: "Fournisseur", role: "Piste 1 pour les sodas vendus pendant les concerts.", lieu: "", site: "", email: "", tel: "06 28 04 16 42", todo: false },
  { nom: "La Cabane Kombucha", themes: ["nourriture"], type: "Soda · Kombucha", statut: "Fournisseur", role: "Piste 2 pour les sodas vendus pendant les concerts.", lieu: "", site: "", email: "", tel: "06 31 82 89 85", todo: false },
  { nom: "Brasserie du Val de Sèvre", themes: ["nourriture"], type: "Soda · Limonade", statut: "Fournisseur", role: "Piste 3 pour les sodas vendus pendant les concerts.", lieu: "", site: "", email: "", tel: "06 95 26 67 00", todo: false },
  { nom: "Barbe Rouge — Rhumerie & Microbrasserie", themes: ["nourriture"], type: "Bière", statut: "Fournisseur", role: "Piste 1 pour la bière vendue pendant les concerts.", lieu: "", site: "", email: "", tel: "06 42 56 64 89", todo: false },
  { nom: "Brasserie Science Infuse", themes: ["nourriture"], type: "Bière", statut: "Fournisseur", role: "Piste 2 pour la bière vendue pendant les concerts.", lieu: "", site: "", email: "", tel: "05 46 45 82 75", todo: false },
  { nom: "Brasserie artisanale La Beun'aise", themes: ["nourriture"], type: "Bière", statut: "Fournisseur", role: "Piste 3 pour la bière vendue pendant les concerts.", lieu: "", site: "", email: "", tel: "05 16 49 71 79", todo: false },
  { nom: "Coopérative des Vignerons Uniré", themes: ["nourriture"], type: "Vin", statut: "Fournisseur", role: "Piste 1 pour le vin vendu pendant les concerts.", lieu: "", site: "", email: "", tel: "05 46 09 23 09", todo: false },
  { nom: "Domaine Mercier — MD Vins", themes: ["nourriture"], type: "Vin", statut: "Fournisseur", role: "Piste 2 pour le vin vendu pendant les concerts.", lieu: "", site: "", email: "", tel: "02 51 00 60 55", todo: false },
  { nom: "Vignoble Favre & Fils", themes: ["nourriture"], type: "Vin", statut: "Fournisseur", role: "Piste 3 pour le vin vendu pendant les concerts.", lieu: "", site: "", email: "", tel: "05 46 47 06 56", todo: false },
  { nom: "Mielapi", themes: ["nourriture", "biodiversite"], type: "Apiculture", statut: "Partenaire", role: "Spécialiste installé à Périgny : installation des ruches sur le toit de la passerelle et formation à l'apiculture.", lieu: "Périgny", site: "", email: "", tel: "06 47 55 42 42", todo: false },

  /* ---------- BIODIVERSITÉ ---------- */
  { nom: "LPO — Refuge LPO Entreprise", themes: ["biodiversite"], type: "Association", statut: "Partenaire", role: "Adhésion à 85 € avec un premier diagnostic naturaliste : nichoirs, abris à chauves-souris, hôtels à insectes, gestion des herbes.", lieu: "", site: "", email: "", tel: "", todo: false }
  ,

  /* ---------- DÉCHETS : partenaires par filière ---------- */
  { nom: "Alter Gaïa / Atelier Gaia", themes: ["dechets"], type: "Prestataire actuel", statut: "Partenaire", role: "Gère actuellement les déchets de La Sirène : ce partenariat peut perdurer.", lieu: "La Rochelle", site: "", email: "", tel: "", todo: false },
  { nom: "TOOPI Organics", themes: ["dechets"], type: "Filière urine", statut: "Partenaire", role: "Valorisation de l'urine collectée par les urinoirs secs en fertilisant agricole.", lieu: "", site: "", email: "", tel: "", todo: false },
  { nom: "Cèdre", themes: ["dechets"], type: "Filière mégots", statut: "Partenaire", role: "Collecteur spécialisé pour les mégots du micro-cendrier (au choix avec Cy-Clope).", lieu: "", site: "", email: "", tel: "", todo: false },
  { nom: "Cy-Clope", themes: ["dechets"], type: "Filière mégots", statut: "Partenaire", role: "Collecteur spécialisé pour les mégots du micro-cendrier (au choix avec Cèdre).", lieu: "", site: "", email: "", tel: "", todo: false },
  { nom: "Créa Gum", themes: ["dechets"], type: "Filière chewing-gums", statut: "Partenaire", role: "Recycle les chewing-gums collectés en goodies à l'effigie de La Sirène (porte-clés, colliers porte-gobelet…).", lieu: "", site: "", email: "", tel: "", todo: false },
  { nom: "L'Atelier France", themes: ["dechets"], type: "Artisan local", statut: "Fournisseur", role: "Fabrication du mobilier : urinoirs piano, micro-cendriers, saxophones, caisse claire.", lieu: "", site: "", email: "", tel: "", todo: false }
  ,

  /* ---------- MIXITÉ & INCLUSION ---------- */
  { nom: "Les Catherinettes", themes: ["mixite"], type: "Association", statut: "Partenaire", role: "Intervient dans les festivals comme point relais sur les violences sexistes et sexuelles, et sensibilise le public.", lieu: "Nantes", site: "", email: "", tel: "", todo: false },
  { nom: "ECS Autisme 17", themes: ["mixite"], type: "Acteur local de l'autisme", statut: "Partenaire", role: "Partenariat pour adapter l'accueil, le kit sensoriel et la salle calme aux personnes autistes.", lieu: "Charente-Maritime", site: "", email: "", tel: "", todo: false },
  { nom: "Unapei 17", themes: ["mixite"], type: "Association handicap", statut: "Partenaire", role: "Partenariat pour co-construire les dispositifs avec des personnes en situation de handicap.", lieu: "Charente-Maritime", site: "", email: "", tel: "", todo: false }
];
