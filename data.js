const chapters = [{
 id:1, theme:"Thème 1 · Les organisations et l’activité de production", title:"La réponse au besoin du consommateur", subtitle:"Comprendre le marché, construire une offre et identifier les approches marketing.",
 lessons:[
 {title:"Le marché et les besoins",intro:"Avant de produire, l’entreprise doit comprendre à qui elle s’adresse et ce que ces personnes recherchent.", concepts:[
 ["Besoin","Sentiment de manque qu’un individu cherche à satisfaire. Il peut être primaire (essentiel) ou secondaire (confort, loisirs…)."],
 ["Consommateur","Personne qui utilise un bien ou un service pour satisfaire un besoin. Le client qui achète n’est pas nécessairement celui qui consomme."],
 ["Marché","Lieu réel ou virtuel de rencontre de l’offre et de la demande d’un bien ou d’un service."],
 ["Offre","Ensemble des biens et services proposés sur le marché par les organisations, notamment les concurrents."],
 ["Demande","Ensemble des besoins et intentions d’achat des consommateurs sur un marché."],
 ["Environnement","Éléments externes qui influencent le marché : évolutions technologiques, sociales, économiques, écologiques, etc."]],example:"Decathlon observe les pratiques sportives, les attentes des utilisateurs, les produits concurrents et les tendances afin de limiter le risque de lancer un produit inadapté."},
 {title:"I. La démarche marketing",intro:"La démarche marketing consiste à partir de la connaissance du marché et des besoins pour construire une offre adaptée, en cohérence avec les objectifs stratégiques de l’organisation.",steps:[
 ["1","Analyse du marché","Étudier la demande, l’offre concurrente et l’environnement."],
 ["2","Stratégie marketing","Segmenter le marché, choisir une ou plusieurs cibles et définir le positionnement souhaité."],
 ["3","Marketing opérationnel","Mettre en œuvre les décisions concrètes grâce aux 4 P (marketing mix)."]],concepts:[
 ["Segmentation","Diviser le marché en groupes de consommateurs aux caractéristiques ou besoins proches."],
 ["Ciblage","Choisir le ou les segments auxquels l’organisation souhaite s’adresser."],
 ["Positionnement","Image que l’organisation souhaite donner de son offre dans l’esprit de la cible par rapport aux concurrents."]],mix:[["Produit","Caractéristiques, qualité, gamme, services."],["Prix","Prix de vente, tarifs, promotions tarifaires."],["Distribution (Place)","Canaux de vente : magasins, site web, revendeurs."],["Communication (Promotion)","Publicité, réseaux sociaux, campagnes, événements."]],example:"Dans le cas Nivea étudié en classe : analyse des attentes en Inde, ciblage des consommateurs concernés par les taches pigmentaires, positionnement scientifique et accessible, puis lancement d’une gamme adaptée, petits formats, vente en magasin et en ligne, campagne numérique."},
 {title:"II. Recueillir l’information",intro:"Pour prendre de meilleures décisions, l’entreprise combine des études ponctuelles et une observation continue du marché.",concepts:[
 ["Étude de marché","Collecter et analyser des informations pour répondre à une question précise à un moment donné, par exemple avant un lancement."],
 ["Information primaire","Information recueillie spécialement pour l’étude : questionnaire, entretien, observation, test, panel."],
 ["Information secondaire","Information déjà existante : statistiques, chiffres de ventes passées, études sectorielles, presse."],
 ["Veille marketing et commerciale","Surveillance régulière et continue du marché : clients, concurrents, tendances, innovations et environnement."],
 ["Big data","Très grandes quantités de données, variées et produites rapidement, analysées pour détecter des tendances et éclairer les décisions."],
 ["Complémentarité","L’étude de marché prépare une décision précise ; la veille permet ensuite de suivre les évolutions et d’ajuster cette décision."]],example:"Decathlon teste un prototype avec un panel de sportifs (information primaire), consulte des ventes passées (secondaire), surveille les concurrents (veille) et analyse les traces de navigation ou avis à grande échelle (big data)."},
 {title:"III. Les quatre approches marketing",intro:"L’entreprise peut réagir à un besoin, l’anticiper, faire émerger un nouvel usage ou construire son offre avec les consommateurs.",approaches:[
 ["Réactive","Besoin déjà exprimé","Netflix propose le téléchargement hors connexion en réponse à une demande formulée par ses abonnés."],
 ["Anticipatrice","Besoin futur ou latent","Une entreprise développe des équipements adaptés à de futurs usages de la mobilité électrique."],
 ["Créative","Nouveau besoin ou usage","Une entreprise introduit une innovation radicale que le public ne demandait pas encore."],
 ["Médiatrice","Co-construction avec les utilisateurs","Decathlon associe des sportifs à la conception et à l'amélioration d’un produit."]],example:"Le risque est particulièrement important quand l’offre repose sur un besoin encore non exprimé : les consommateurs ne l’adopteront pas forcément. Il n’existe pas d’approche toujours la plus rentable."}
 ],
 tip:"Au bac : nomme la notion, donne sa définition puis justifie-la avec des éléments précis du document. Pour démontrer une démarche marketing, suis les trois étapes et détaille les 4 P.",
 qcm:[
 ["Quelle est la première étape de la démarche marketing ?",["Définir le prix","Analyser le marché","Lancer une publicité","Choisir la distribution"],1,"On commence par connaître la demande, les concurrents et l’environnement."],
 ["Que désigne la demande ?",["Les besoins et intentions d’achat","Les produits proposés","Les concurrents uniquement","Le prix de vente"],0,"La demande correspond aux consommateurs et à leurs besoins ou intentions d’achat."],
 ["Un parent achète des chaussures pour son enfant : qui est le consommateur ?",["Le fabricant","Le parent uniquement","L’enfant qui les porte","Le vendeur"],2,"Le consommateur utilise le produit ; le client l’achète."],
 ["Que signifie segmenter un marché ?",["Fixer un prix unique","Choisir un fournisseur","Créer une publicité","Regrouper des consommateurs aux besoins similaires"],3,"La segmentation identifie des groupes homogènes avant le choix des cibles."],
 ["Le ciblage consiste à…",["Choisir les segments visés","Choisir le prix de revient","Observer seulement les concurrents","Créer un logo"],0,"La cible est le groupe de consommateurs auquel l’offre s’adresse en priorité."],
 ["Quel élément relève du positionnement ?",["Le stock disponible","L’image souhaitée dans l’esprit des consommateurs","Le taux de TVA","Le nombre de salariés"],1,"Le positionnement distingue l’offre par rapport aux concurrents."],
 ["Quels sont les 4 P ?",["Produit, personnel, profit, publicité","Prix, profit, production, personnel","Produit, prix, distribution, communication","Produit, projet, personnel, positionnement"],2,"Product, Price, Place et Promotion : les décisions du marketing opérationnel."],
 ["Vendre sur un site internet et en magasin relève de quel P ?",["Produit","Prix","Communication","Distribution"],3,"La distribution comprend le choix des canaux de vente."],
 ["Une publicité sur Instagram relève de quel P ?",["Communication","Prix","Produit","Distribution"],0,"La publicité fait connaître l’offre et relève de la communication."],
 ["Quel est l’objectif d’une étude de marché ?",["Remplacer définitivement la veille","Éclairer une décision précise","Fixer le salaire des commerciaux","Produire sans risque"],1,"Elle répond à une question à un moment donné."],
 ["Decathlon interroge 800 sportifs pour un projet. Quelle information obtient-il ?",["Exclusivement secondaire","Aucune information","Primaire","Comptable uniquement"],2,"Les données sont recueillies spécialement pour cette étude."],
 ["Les ventes de l’année précédente utilisées pour une nouvelle étude sont…",["Une cible","Des informations primaires","Un positionnement","Des informations secondaires"],3,"Les chiffres existaient déjà avant cette étude."],
 ["Surveiller toutes les semaines les nouveautés des concurrents correspond à…",["Une veille marketing et commerciale","Une segmentation","Un test produit unique","Une approche créative"],0,"Une veille est une observation régulière et continue."],
 ["Quel est l’intérêt du big data ?",["Accumuler des données sans les utiliser","Analyser de nombreuses données pour éclairer une décision","Remplacer toutes les études","Supprimer les concurrents"],1,"La valeur réside dans l’analyse et son utilisation pour décider."],
 ["Netflix répond à une demande de visionnage hors connexion. Quelle approche ?",["Créative","Anticipatrice","Réactive","Médiatrice"],2,"Le besoin était déjà exprimé par les abonnés."],
 ["Développer une offre pour un besoin futur encore mal exprimé correspond à…",["Réactive","Médiatrice","Opérationnelle","Anticipatrice"],3,"L’approche anticipatrice prévoit un besoin futur ou latent."],
 ["Créer une innovation radicale qui fait émerger un usage inédit relève de…",["L’approche créative","L’approche réactive","L’approche médiatrice","La veille uniquement"],0,"L’offre nouvelle suscite un usage ou un besoin non formulé."],
 ["Des sportifs participent à la conception d’un prototype. Quelle approche ?",["Réactive","Médiatrice","Anticipatrice","Créative"],1,"Les consommateurs jouent un rôle actif dans la co-construction."],
 ["Pourquoi combiner étude de marché et veille ?",["Pour éliminer tout risque","Parce qu’elles sont identiques","Pour préparer une décision et suivre les évolutions","Pour ne plus analyser la demande"],2,"Les deux démarches sont complémentaires : étude ponctuelle et surveillance continue."],
 ["Une entreprise veut rendre le sport accessible. Quel choix marketing est cohérent ?",["Ignorer les clients","Supprimer tous les points de vente","Ne proposer que des produits de luxe","Proposer des produits adaptés et des prix accessibles"],3,"La démarche marketing doit traduire les objectifs stratégiques de l’organisation."]
 ],
 vf:[
 ["Le client et le consommateur sont toujours la même personne.",false,"Un parent peut acheter un produit consommé par son enfant."],
 ["L’analyse du marché précède la stratégie marketing.",true,"C’est la première étape de la démarche."],
 ["La segmentation et le ciblage désignent exactement la même action.",false,"Segmenter consiste à diviser le marché ; cibler consiste à choisir des segments."],
 ["Le positionnement est l’image souhaitée de l’offre dans l’esprit de la cible.",true,"Il permet de se distinguer des concurrents."],
 ["La distribution est l’un des quatre P.",true,"Elle correspond au P de Place."],
 ["La publicité relève du P Produit.",false,"Elle relève de la communication (Promotion)."],
 ["Une étude de marché peut utiliser des informations déjà disponibles.",true,"Ce sont des informations secondaires."],
 ["Un questionnaire créé spécialement pour une étude fournit des informations secondaires.",false,"Il fournit des informations primaires."],
 ["Une veille est réalisée uniquement au moment du lancement d’un produit.",false,"Elle s’effectue régulièrement dans la durée."],
 ["L’étude de marché et la veille sont complémentaires.",true,"L’une éclaire une décision ponctuelle, l’autre suit les évolutions."],
 ["Le big data permet d’analyser des traces numériques pour adapter une offre.",true,"Les comportements observés peuvent aider à décider."],
 ["L’approche réactive vise un besoin déjà exprimé.",true,"L’entreprise répond à une attente formulée."],
 ["L’approche créative garantit le succès d’une innovation.",false,"L’offre peut ne pas rencontrer son public."],
 ["L’approche médiatrice implique activement les consommateurs.",true,"Ils contribuent à la construction de l’offre."],
 ["Une entreprise ne peut jamais combiner plusieurs approches marketing.",false,"Elle peut employer plusieurs approches selon les produits et les situations."]
 ],
 cards:[
 ["Besoin","Sentiment de manque que l’individu cherche à satisfaire."],["Consommateur","Personne qui utilise un bien ou un service pour satisfaire un besoin."],["Marché","Rencontre de l’offre et de la demande."],["Offre","Biens et services proposés par les organisations sur un marché."],["Demande","Besoins et intentions d’achat des consommateurs."],["Démarche marketing","Processus en 3 étapes : analyse du marché, stratégie marketing, marketing opérationnel."],["Analyse du marché","Étudier la demande, l’offre concurrente et les évolutions de l’environnement."],["Stratégie marketing","Segmentation, ciblage et positionnement."],["Segmentation","Diviser le marché en groupes homogènes."],["Ciblage","Choisir les segments auxquels on souhaite s’adresser."],["Positionnement","Image souhaitée de l’offre dans l’esprit des consommateurs, par rapport aux concurrents."],["Marketing opérationnel","Concrétiser la stratégie marketing avec les 4 P."],["Les 4 P","Produit, prix, distribution (Place), communication (Promotion)."],["Étude de marché","Collecte et analyse d’informations pour éclairer une décision précise."],["Information primaire","Information créée pour l’étude : enquête, entretien, test…"],["Information secondaire","Information déjà disponible : ventes passées, statistiques, études…"],["Veille marketing et commerciale","Surveillance régulière du marché et de son environnement."],["Big data","Analyse de très grandes quantités de données variées pour dégager des tendances utiles."],["Approche réactive","Répondre à un besoin déjà exprimé."],["Approche anticipatrice","Anticiper un besoin futur ou latent."],["Approche créative","Faire émerger un nouveau besoin ou usage à partir d’une innovation."],["Approche médiatrice","Co-construire une offre avec la participation active des consommateurs."],["Méthode de justification au bac","Nommer la notion, la définir et la justifier par des faits du document."]
 ]
}];
