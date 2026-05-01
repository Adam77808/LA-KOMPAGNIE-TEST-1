import React, { useState, useEffect, useMemo } from 'react';
import {
  Gamepad2, Plus, Trash2, Download, Eye, FileText, BookOpen, Home,
  AlertCircle, Check, Copy, ChevronRight, Edit3, Save, RotateCcw,
  Sparkles, Layers, Zap, Settings
} from 'lucide-react';

// ============ DONNÉES PRÉ-CHARGÉES ============
const PRELOADED_GAMES = {"jump-master": {"slug": "jump-master", "nom": "Jump Master", "emoji": "🦘", "description": "Jeu de plateforme - sauter par-dessus les obstacles", "variables": {"ay": 350, "vy_saut": -135, "vx": 100, "map": "100x16"}, "paires": [{"id": 1000001, "titre": "LE POINT DE DÉPART", "type": "solo", "oral_intro": "“Game Start les Kompagnons ! Bienvenue dans MakeCode Arcade ! Aujourd’hui on va créer un vrai jeu vidéo de A à Z. Un jeu qui va tourner sur une vraie Game Boy physique entre vos mains !\n\nMais avant de construire quoi que ce soit… il faut un point de départ. Dans tous les programmes, il y a une porte d’entrée. Un moment où le jeu dit : OK, j’allume tout !\n\nDans MakeCode Arcade, ce point de départ, c’est une boucle spéciale. L’une se déclenche UNE SEULE FOIS au lancement du jeu. L’autre tourne en boucle tout le temps, sans jamais s’arrêter. On veut celle qui démarre le jeu. Celle qui dit Go au moment exact où on appuie sur Play.”", "oral_reponse": "“C’est la boucle **‘au démarrage’** ! Bien joué les Kompagnons ! Cette boucle se lance une seule fois, pile quand le jeu commence. Tout ce qu’on met dedans s’exécute au lancement. C’est notre base. Allons la placer !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🔄 BOUCLE : au démarrage\n            OU\n🔄 BOUCLE : pour toujours", "bloc_a": "au démarrage", "bloc_b": "pour toujours", "categorie": "Boucles", "ecran_gameboy": "Catégorie Boucles\n→ \"au démarrage\"\nGlisse dans l'espace !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000002, "titre": "LA COULEUR DE L’AMBIANCE", "type": "solo", "oral_intro": "“GG les Kompagnons ! Notre boucle est posée, c’est la fondation ! Maintenant on va donner du style à notre jeu !\n\nPensez à vos jeux préférés. Pac-Man ? Fond noir. Sonic ? Bleu ciel. Donkey Kong ? Brun jungle. Chaque jeu a une couleur qui crée son ambiance dès la première seconde !\n\nOn va choisir la couleur de fond de notre jeu. L’un colorie tout l’écran d’une couleur unie. L’autre place une image en fond. On veut une couleur simple, pas une image !”", "oral_reponse": "“C’est **‘définir couleur d’arrière-plan’** ! GG ! On le glisse dans notre boucle ‘au démarrage’. Et maintenant… vous voyez le petit carré blanc dans le bloc ? Cliquez dessus ! Une palette de 16 couleurs apparaît. Choisissez celle qui représente votre jeu !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🟦 BLOC : définir couleur d'arrière-plan à ⬛\n                    OU\n🟦 BLOC : définir image d'arrière-plan à", "bloc_a": "définir couleur d'arrière-plan à ⬛", "bloc_b": "définir image d'arrière-plan à", "categorie": "Scène", "ecran_gameboy": "Catégorie Scène\n→ \"couleur arrière-plan\"\nClique le carré = palette !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000003, "titre": "LA NAISSANCE DU HÉROS", "type": "solo", "oral_intro": "“Level Up les Kompagnons ! Le fond est posé. Maintenant on va créer le plus important : NOTRE HÉROS !\n\nMario, Sonic, Link… Chaque grand jeu a un personnage principal. Un avatar. Dans MakeCode Arcade, ce personnage s’appelle un sprite. Et la magie, c’est que vous allez pouvoir le dessiner pixel par pixel, vous-mêmes !\n\nIl y a un bloc pour créer notre sprite et le dessiner. L’autre change juste son type sans le créer. On veut celui qui fait apparaître notre héros et nous laisse le dessiner !”", "oral_reponse": "“C’est **‘définir mySprite à sprite de type Player’** ! On le glisse dans ‘au démarrage’, juste sous la couleur de fond. Maintenant vous voyez le petit carré gris dans le bloc ? Cliquez dessus ! L’éditeur pixel art s’ouvre ! Robot, ninja, alien, créature bizarre… Dessinez CE QUE VOUS VOULEZ. Mettez la vidéo sur pause et prenez votre temps !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir mySprite à sprite █ de type Player\n                    OU\n🟥 BLOC : définir le type de mySprite à Player", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Catégorie Sprites\n→ \"définir mySprite\"\nClique le carré = dessin !", "checkpoint": "Ton dessin est terminé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000004, "titre": "LE CONTRÔLE DU HÉROS", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! Votre héros existe ! Mais il ne bouge pas encore… Dans Mario on appuie sur les flèches pour bouger. Dans Sonic pareil. Dans notre jeu, on va faire la même chose !\n\nIl faut un bloc qui connecte les boutons de la manette à notre personnage pour qu’il bouge en continu. L’autre écoute quand on appuie sur UN bouton précis. On veut celui qui gère tous les boutons en même temps !”", "oral_reponse": "“C’est **‘déplacer mySprite avec les boutons’** ! Parfait les Kompagnons ! On le glisse dans ‘au démarrage’ et maintenant les boutons contrôlent le héros !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🟥 BLOC : déplacer mySprite avec les boutons vx 100 vy 100\n                    OU\n🔄 BOUCLE : lorsque bouton A est appuyé", "bloc_a": "lorsque bouton A est appuyé", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Catégorie Contrôleur\n→ \"déplacer mySprite\navec les boutons\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000005, "titre": "LA VITESSE", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Le héros bouge ! Mais regardez les valeurs vx et v igreg dans le bloc… vx c’est la vitesse horizontale, v igreg c’est la vitesse verticale. On veut que notre héros coure à gauche et à droite… mais sans voler !\n\nQuelle combinaison permet de courir horizontalement sans bouger verticalement ?”", "oral_reponse": "“vx 100 et v igreg 0 ! Excellent ! vx 100 pour courir à gauche et à droite… v igreg 0 pour ne PAS voler ! On met v igreg à 0 dans le bloc !”", "enigme1": {"format": "deux_blocs", "slide_texte": "vx 100 et vy 0\n        OU\nvx 0 et vy 100", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc\nmets vx 100\net vy 0 !", "checkpoint": "Ta valeur est bien modifiée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000006, "titre": "LE TERRAIN DE JEU", "type": "solo", "oral_intro": "“Votre héros se déplace bien ! Mais il marche sur quoi ? Sur du vide ! On va lui créer un sol !\n\nDans Super Mario, il y a des plateformes, des briques, de l’herbe ! On va créer notre terrain avec des tuiles, des petits carrés qu’on assemble pour construire notre niveau !\n\nIl y a un bloc qui nous permet de dessiner tout un niveau avec des tuiles. L’autre place juste la caméra sur le niveau. On veut celui qui crée le terrain !”", "oral_reponse": "“C’est **‘définir plan des tuiles à tilemap’** ! GG les Kompagnons ! On le glisse dans ‘au démarrage’. C’est ce bloc qui va nous permettre de créer tout notre niveau !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🟦 BLOC : définir plan des tuiles à tilemap █\n                    OU\n🟦 BLOC : caméra suit le sprite mySprite", "bloc_a": "définir plan des tuiles à tilemap █", "bloc_b": "caméra suit le sprite mySprite", "categorie": "Scène", "ecran_gameboy": "Catégorie Scène\n→ \"plan des tuiles\nà tilemap\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000007, "titre": "CONSTRUIRE LE NIVEAU", "type": "sans_devinette", "oral_intro": "“GG les Kompagnons ! Le bloc tilemap est en place ! Maintenant on va créer notre niveau !\n\nVous voyez le petit carré blanc dans votre bloc tilemap ? C’est là que la magie opère ! \n\nRegardez bien comment faire !\n\nCliquez sur ce carré blanc ! BAM ! L’éditeur de tilemap s’ouvre ! C’est comme un tableau vide où vous allez dessiner votre niveau avec des petits carrés ! Choisissez une tuile à gauche, puis dessinez sur la grille !\n\nATTENTION les Kompagnons ! Étape CRUCIALE ! Vous voyez cette option Wall ? Cochez-la sur votre tuile ! Sinon votre personnage va traverser la tuile comme un fantôme !\n\nMaintenant c’est VOTRE moment créatif ! Mettez pause et construisez le niveau parfait !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Clique sur le carré blanc\ndu bloc tilemap...\net construis ton niveau !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique le carré blanc\n→ dessine ton niveau\n→ coche Wall !", "checkpoint": "Ta tilemap est bien construite ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000008, "titre": "LA GRAVITÉ", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! Votre niveau est magnifique ! Mais votre héros flotte encore dans les airs… On va régler ça !\n\nDans Super Mario, quand tu sautes, tu retombes ! Dans Sonic, la gravité t’attire vers le sol ! Sans gravité, pas de vrai jeu de plateforme !\n\nCes deux blocs se ressemblent… mais l’un définit une valeur précise, l’autre la modifie en continu. On veut celui qui fixe une accélération constante vers le bas !”", "oral_reponse": "“C’est le bloc **‘définir mySprite x à 0’** ! GG les Kompagnons ! On va le modifier pour activer la gravité… mais d’abord on le glisse dans ‘au démarrage’ !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir mySprite x à 0\n                    OU\n🟥 BLOC : changer mySprite x de 0", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Catégorie Sprites\n→ \"définir mySprite\nx à 0\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000009, "titre": "LA VALEUR DE LA GRAVITÉ", "type": "solo", "oral_intro": "“Parfait les Kompagnons ! Mais regardez la valeur dans le bloc ay… on va l’ajuster ! Trop petit et le héros flotte comme dans l’espace. Trop grand et il tombe comme une pierre !\n\nOn cherche une valeur qui donne une sensation de plateforme naturelle… Quelle valeur choisir ?”", "oral_reponse": "“C’est 350 ! Bien joué les Kompagnons ! 350 c’est la valeur idéale pour une gravité de jeu de plateforme réaliste. On change la valeur dans le bloc !”", "enigme1": {"format": "deux_blocs", "slide_texte": "ay (accélération selon y) à 50\n    OU\nay (accélération selon y)à 350", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc ay\nchange la valeur\nen 350 !", "checkpoint": "Ta valeur est bien modifiée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000010, "titre": "LA CAMÉRA", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Le héros tombe sur les plateformes ! Mais regardez… quand le héros s’éloigne, la caméra ne le suit pas ! On perd notre personnage de vue !\n\nDans tous les vrais jeux de plateforme, la caméra suit le héros partout. On va activer ça ! L’un fait suivre la caméra en permanence. L’autre secoue l’écran comme un tremblement. On veut celui qui colle la caméra à notre héros !”", "oral_reponse": "“C’est **‘caméra suit le sprite mySprite’** ! Trop fort les Kompagnons ! On le glisse dans ‘au démarrage’ et maintenant la caméra suit notre héros partout dans le niveau !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🟦 BLOC : caméra suit le sprite mySprite\n                    OU\n🟦 BLOC : secouer caméra de 4 pixels durant 500 ms", "bloc_a": "caméra suit le sprite mySprite", "bloc_b": "secouer caméra de 4 pixels durant 500 ms", "categorie": "Scène", "ecran_gameboy": "Catégorie Scène\n→ \"caméra suit\nle sprite mySprite\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000011, "titre": "LE BOUTON DU SAUT", "type": "solo", "oral_intro": "“GG les Kompagnons ! La caméra suit le héros ! Maintenant il faut qu’il puisse sauter ! Dans Mario on appuie sur le bouton A pour sauter. On va faire pareil !\n\nOn a besoin d’une boucle qui écoute quand on appuie sur UN bouton précis. L’autre gère tous les boutons en continu pour le mouvement. On veut celle qui réagit à un bouton spécifique !”", "oral_reponse": "“C’est la boucle **‘lorsque bouton A est appuyé’** ! Nickel ! On la glisse dans l’espace de travail, séparée de la boucle ‘au démarrage’. C’est dans cette boucle qu’on va mettre tout ce qui se passe quand on appuie sur A !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🔄 BOUCLE : lorsque bouton A est appuyé\n                    OU\n🟥 BLOC : déplacer mySprite avec les boutons +", "bloc_a": "lorsque bouton A est appuyé", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Catégorie Contrôleur\n→ boucle \"bouton A\nest appuyé\" !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000012, "titre": "LA CONDITION DU SAUT", "type": "solo", "oral_intro": "“Vous gérez les Kompagnons ! La boucle bouton A est là ! Mais si on met le saut directement dedans, le héros peut sauter dans les airs indéfiniment ! Il faut une condition !\n\nOn veut que le héros saute SEULEMENT s’il est bien posé sur le sol. Ces deux boucles vérifient toutes les deux une condition… mais l’une a un plan B si c’est faux. On veut juste la version simple, sans plan B !”", "oral_reponse": "“C’est la boucle **‘si vrai alors’** ! Bien joué ! On la glisse DANS la boucle bouton A. C’est elle qui va vérifier si le héros est au sol avant de le laisser sauter !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🔄 BOUCLE : si vrai alors\n                    OU\n🔄 BOUCLE : si vrai alors sinon", "bloc_a": "si vrai alors", "bloc_b": "si vrai alors sinon", "categorie": "Logique", "ecran_gameboy": "Catégorie Logique\n→ boucle \"si vrai\nalors\" dans bouton A !", "checkpoint": "Ta boucle est bien dans l'autre boucle ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000013, "titre": "LE CAPTEUR DE COMPARAISON", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! Maintenant il faut remplir le ‘si vrai alors’… Le ‘vrai’ doit être remplacé par une vraie condition !\n\nOn a besoin d’un capteur qui compare deux choses. L’un vérifie si deux valeurs sont égales. L’autre vérifie si une valeur est inférieure à une autre. On veut celui qui teste l’égalité !”", "oral_reponse": "“C’est le capteur **‘0 = 0’** ! Excellent ! On le glisse à la place du ‘vrai’ dans notre condition. Maintenant on va remplacer ces zéros par de vraies valeurs !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : 0 = 0\n        OU\n🔵 CAPTEUR : 0 < 0", "bloc_a": "", "bloc_b": "", "categorie": "Logique", "ecran_gameboy": "Catégorie Logique\n→ capteur \"0 = 0\"\ndans le \"vrai\" !", "checkpoint": "Ton capteur est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000014, "titre": "LA BULLE DE VITESSE", "type": "solo", "oral_intro": "“Parfait les Kompagnons ! Maintenant on va remplir le premier 0 de notre comparaison. On veut vérifier la vitesse verticale du héros !\n\nOn a besoin d’une bulle qui donne une valeur de mySprite. Les bulles sont des valeurs ovales dans MakeCode. Mais attention… laquelle contient une valeur numérique qu’on peut comparer ?”", "oral_reponse": "“C’est la bulle **‘mySprite x’** ! Bien joué ! On la glisse dans le premier 0 de notre comparaison. On va ensuite modifier x en v igreg !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 BULLE : mySprite x\n        OU\n🔵 BULLE : type de mySprite", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Catégorie Sprites\n→ bulle \"mySprite x\"\ndans le premier 0 !", "checkpoint": "Ton capteur est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000015, "titre": "CHANGER X EN VY", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! La bulle mySprite x est là ! Mais x c’est la position horizontale… on veut la vitesse verticale ! Il faut changer x en v igreg dans le menu déroulant de la bulle ! Allons y je vous montre ! ”", "oral_reponse": "“On clique sur le menu déroulant de la bulle et on sélectionne v igreg ! Maintenant notre condition vérifie bien la vitesse verticale !”", "enigme1": {"format": "deux_blocs", "slide_texte": "La bulle mySprite x est là...\nChange x en vy (vitesse selon y) !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la bulle\nchange x\nen vy (vitesse selon y) !", "checkpoint": "Ton menu est bien modifié ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000016, "titre": "LE BLOC DU SAUT", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! La condition est prête ! Maintenant il faut dire QUOI faire quand la condition est vraie.\n\nOn veut faire sauter notre héros. On a besoin d’un bloc qui peut modifier une valeur de mySprite. Ces deux blocs modifient tous les deux mySprite… mais lequel permet de préciser une valeur comme la vitesse ?”", "oral_reponse": "“C’est le bloc **‘définir mySprite x à 0’** ! Nickel ! On le glisse dans le ‘alors’ de notre condition. On va ensuite le modifier pour créer le vrai saut !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir mySprite x à 0\n                    OU\n🟥 BLOC : changer mySprite x de 0", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Catégorie Sprites\n→ \"définir mySprite x\"\ndans le \"alors\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000017, "titre": "LA VALEUR DU SAUT", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Le bloc est en place ! Maintenant il faut le modifier. D’abord changer x en v igreg dans le menu déroulant. Puis choisir la valeur du saut.\n\nAttention ! v igreg négatif = vers le HAUT. v igreg positif = vers le BAS. Pour sauter vers le haut on met une valeur négative. Laquelle ?”", "oral_reponse": "“v igreg = -135 ! GG les Kompagnons ! Négatif = vers le haut ! On change x en v igreg dans le menu, et on met -135 comme valeur. Testez ! Votre héros saute !”", "enigme1": {"format": "deux_blocs", "slide_texte": "vy à -135\n    OU\nvy à 135", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Change x en vy\npuis mets -135 !\nTeste avec Play !", "checkpoint": "Ta valeur est bien modifiée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000018, "titre": "LA TUILE DANGER", "type": "sans_devinette", "oral_intro": "“Vous gérez les Kompagnons ! Le saut fonctionne ! Maintenant on va ajouter du danger !\n\nDans Mario il y a des pics, de la lave, des ennemis. Si on les touche, on perd ! On va créer une tuile spéciale : si notre héros la touche, il perd !\n\nPour créer cette tuile danger, on retourne dans l’éditeur de tilemap. On crée une nouvelle tuile avec des couleurs de danger, rouge, orange… Et ATTENTION : cette fois on ne coche PAS Wall ! On veut que le héros puisse la toucher et la traverser ! Alors on y va les Kompagnons ! Regardez bien comment faire ! “", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Ouvre la tilemap...\ncrée une tuile danger\net place-la dans ton niveau !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Ouvre la tilemap\ncrée tuile danger\nSANS Wall !", "checkpoint": "Ta tilemap est bien construite ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000019, "titre": "LA BOUCLE DE COLLISION", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! La tuile danger est là ! Mais si le héros la touche… il ne se passe rien ! Il faut dire au jeu quoi faire quand on touche cette tuile !\n\nOn a besoin d’une boucle qui se déclenche au moment précis où le héros touche une tuile. L’autre tourne en boucle tout le temps sans s’arrêter. On veut celle qui réagit au contact !”", "oral_reponse": "“C’est la boucle **‘lorsque sprite de type Player chevauche tuile à location’** ! Parfait les Kompagnons ! C’est elle qui va réagir instantanément au contact avec une tuile ! On la glisse dans l’espace de travail !”", "enigme1": {"format": "deux_blocs", "slide_texte": "🔄 BOUCLE : lorsque sprite de type Player chevauche tuile à location\n                    OU\n🔄 BOUCLE : lorsque sprite de type Player heurte le mur à location", "bloc_a": "lorsque sprite de type Player chevauche tuile à location", "bloc_b": "lorsque sprite de type Player heurte le mur à location", "categorie": "Scène", "ecran_gameboy": "Catégorie Scène\n→ \"lorsque sprite\nchevauche tuile\" !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000020, "titre": "SÉLECTIONNER LA TUILE DANGER", "type": "sans_devinette", "oral_intro": "“Bien joué les Kompagnons ! La boucle est là ! Mais elle ne sait pas encore QUELLE tuile surveiller. Vous voyez le petit carré à damier dans la boucle ? Il faut cliquer dessus et sélectionner notre tuile danger ! Je vous montre !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "La boucle ne sait pas\nquelle tuile surveiller...\nSélectionne la tuile danger !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le carré\nà damier\n→ sélectionne danger !", "checkpoint": "Ta tuile est bien sélectionnée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000021, "titre": "LE BLOC GAME OVER", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! La boucle surveille la tuile danger ! Maintenant il faut lui dire quoi faire quand on la touche. On veut afficher un écran game over !\n\nIl y a un bloc qui affiche l’écran de fin de partie. Il peut montrer PERDU ou GAGNÉ selon ce qu’on choisit. Pour la tuile danger, on veut évidemment PERDU ! Lequel ?”", "oral_reponse": "“C’est le bloc **‘game over PERDU’** ! Bien joué ! On le glisse dans la boucle de collision. Testez ! Touchez la tuile danger… GAME OVER !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟪 BLOC : game over PERDU\n        OU\n🟪 BLOC : game over GAGNÉ", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Catégorie Jeu\n→ \"game over PERDU\"\ndans la boucle !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000022, "titre": "LA TUILE VICTOIRE", "type": "sans_devinette", "oral_intro": "“Vous assurez les Kompagnons ! Vous avez le danger, mais maintenant il faut un OBJECTIF ! Une façon de GAGNER !\n\nDans Super Mario, il y a le drapeau d’arrivée ! Dans Sonic, il y a les anneaux géants ! On va créer une tuile spéciale : si notre héros la touche, il GAGNE !\n\nOn retourne dans l’éditeur de tilemap. On crée une nouvelle tuile dorée, une étoile, une pièce d’or… quelque chose qui donne envie de l’attraper ! Et comme pour la tuile danger, on ne coche PAS Wall ! Alors on y va les Kompagnons !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Ouvre la tilemap...\ncrée une tuile victoire\net place-la dans ton niveau !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Ouvre la tilemap\ncrée tuile victoire\nSANS Wall → place-la !", "checkpoint": "Ta tilemap est bien construite ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000023, "titre": "LA BOUCLE DU TRIOMPHE", "type": "solo", "oral_intro": "“GG les Kompagnons ! La tuile victoire est dans le niveau ! Mais le jeu ne sait pas encore ce qu’il doit faire quand on la touche !\n\nOn a déjà fait ça pour la tuile danger, vous vous souvenez ? On avait utilisé une boucle spéciale qui surveille les collisions avec les tuiles… On va faire exactement pareil, mais cette fois c’est pour la victoire !”", "oral_reponse": "“C’est la boucle **‘lorsque sprite chevauche tuile à location’** ! On la connaît déjà ! On la glisse dans l’espace de travail. Va dans Scène et glisse la boucle dans ton espace !”", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : lorsque sprite de type Player chevauche tuile à location", "bloc_a": "lorsque sprite de type Player chevauche tuile à location", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Scène\n→ \"lorsque sprite\nchevauche tuile\" !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000024, "titre": "SÉLECTIONNER LA TUILE VICTOIRE", "type": "sans_devinette", "oral_intro": "“Nickel les Kompagnons ! La boucle est là ! Comme pour la tuile danger, on doit lui dire quelle tuile surveiller. Cliquez sur le petit carré à damier et sélectionnez votre tuile victoire ! Je vous montre ! ”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "La boucle doit surveiller\nla bonne tuile...\nSélectionne la tuile victoire !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le carré\nà damier\n→ sélectionne victoire !", "checkpoint": "Ta tuile est bien sélectionnée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000025, "titre": "LE BLOC GAME OVER GAGNÉ", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! La boucle surveille la tuile victoire ! Maintenant on lui dit quoi faire. On a déjà utilisé le bloc game over… mais cette fois c’est GAGNÉ et pas PERDU !\n\nOn touche la tuile victoire… qu’est ce qui doit s’afficher ?”", "oral_reponse": "“C’est le bloc **‘game over GAGNÉ’** ! Trop fort les Kompagnons ! On le glisse dans la boucle de la tuile victoire. Va dans Jeu et glisse le bloc game over GAGNÉ dans ta boucle !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟪 BLOC : game over PERDU\n        OU\n🟪 BLOC : game over GAGNÉ", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000026, "titre": "AGRANDIR LA MAP", "type": "sans_devinette", "oral_intro": "“Vous gérez les Kompagnons ! Le jeu fonctionne ! Mais votre niveau est tout petit… 16 cases par 16 cases c’est minuscule ! On va agrandir la map pour avoir plus d’espace !\n\nOuvrez votre tilemap en cliquant sur le carré blanc. En bas à gauche vous voyez les dimensions. On va passer à 100 x 16 pour un niveau plus long ! Regardez bien comment faire !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Le niveau est trop petit...\nAgrandis la map à 100 x 16 !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Ouvre la tilemap\n→ change dimensions\nen 100 x 16 !", "checkpoint": "Ta valeur est bien modifiée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000027, "titre": "CONSTRUIRE TON NIVEAU", "type": "sans_devinette", "oral_intro": "“GG les Kompagnons ! La map est grande maintenant ! C’est l’heure de construire votre vrai niveau ! On va placer 3 types de tuiles différentes dans 4 phases !\n\nPhase 1 : Sélectionnez votre tuile de niveau et créez vos étages un peu partout… Amusez-vous pour créer les meilleures plateformes possibles !\n\nPhase 2 : Sélectionnez votre tuile de niveau et cochez l’option Wall pour que votre héros puisse marcher dessus !\n\nPhase 3 : Sélectionnez votre tuile danger et placez-la aux endroits piégeux… sous les plateformes, dans les trous !\n\nPhase 4 : Cachez votre unique tuile victoire quelque part dans le niveau ! Pas trop facile, pas impossible !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "C'est l'heure de construire\nton vrai niveau !\n3 types de tuiles à placer !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Phase 1 : sélectionne\nta tuile de niveau\net crée tes plateformes \npuis coche l'option Wall !", "checkpoint": "Ton niveau est complet ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}], "blocs_introduits": [], "felicitations_used": []}, "dino-runner": {"slug": "dino-runner", "nom": "Dino Runner", "emoji": "🦖", "description": "Course infinie - éviter les cactus", "variables": {"ay": 400, "vy_saut": -200, "obstacles_ms": 1500, "score_var": "exit"}, "paires": [{"id": 1000001, "titre": "LES FONDATIONS", "type": "paire", "oral_intro": "“Game Start les Kompagnons ! Aujourd’hui on crée le célèbre jeu du T-Rex ! Celui qui apparaît quand internet tombe en panne… un dinosaure qui court et saute par-dessus des obstacles !\n\nVous êtes maintenant des Kompagnons expérimentés… alors on monte le niveau ! À partir d’aujourd’hui on vous donne DEUX énigmes à la fois ! Deux blocs à trouver, deux timers… deux checkpoints !\n\nRegardez bien… à vous de jouer !”", "oral_reponse": "“C’est **‘au démarrage’** pour lancer le programme… et **‘définir couleur d’arrière-plan’** pour colorier le fond ! Vous les connaissiez déjà… GG les Kompagnons ! Allons les placer !”", "enigme1": {"format": "ombre", "slide_texte": "Tout jeu a un point de départ...\nLequel lance le programme ?", "bloc_a": "au démarrage", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse le bloc \"**au démarrage**\" dans ton espace !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "L'écran est tout noir...\nLequel colorie le fond ?", "bloc_a": "définir couleur d’arrière-plan à", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"**définir couleur d'arrière-plan**\" dans ta boucle !", "checkpoint": "BLOC PLACÉ ?"}}, {"id": 1000003, "titre": "NAISSANCE DU T-REX", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! Le fond est en place ! Maintenant il manque le plus important… LE HÉROS ! Notre T-Rex !\n\nOn va le créer et le positionner ! Regardez bien les catégories… à vous de jouer !”", "oral_reponse": "“C’est **‘définir mySprite à sprite de type Player’** pour créer le T-Rex… et **‘définir la position’** pour le placer ! Attention… on ne touche pas encore aux valeurs, on ne dessine pas le T-Rex et on ne modifie pas les coordonnées ! Ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "Tout runner a un héros...\nLequel crée notre T-Rex ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**définir mySprite à sprite de type Player**\" !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le T-Rex est créé...\nQuel bloc contrôle sa position ?", "bloc_a": "définir la position de mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**définir position de mySprite**\" dans ta boucle !", "checkpoint": "BLOC POSITION PLACÉ ?"}}, {"id": 1000005, "titre": "LE T-REX EN PLACE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Le bloc position est là ! Maintenant on va lui donner les bonnes valeurs… x c’est la position horizontale, igreg c’est la position verticale !\n\nEt une fois bien placé… il va falloir le dessiner ! C’est votre T-Rex, c’est VOUS qui le créez… prenez votre temps !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **x 20 igreg 70** ! x petit = à gauche, igreg grand = vers le bas ! Et pour dessiner… cliquez sur le petit carré dans le bloc sprite ! Prenez votre temps, chaque pixel compte !”", "enigme1": {"format": "categorie_hint", "slide_texte": "x c'est horizontal...\ny c'est vertical...\nx 20 y 70 ou x 70 y 20 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc position mets x **20** et y **70** !", "checkpoint": "TON T-REX EST BIEN PLACÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le T-Rex est positionné...\nComment ouvrir l'éditeur pour le dessiner ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le **carré** et **dessine ton T-Rex** ! \nPrends ton temps !", "checkpoint": "TON T-REX EST DESSINÉ ?"}}, {"id": 1000007, "titre": "LA GRAVITÉ", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! Le T-Rex est dessiné et positionné ! Mais si vous testez maintenant… il flotte dans les airs comme un fantôme ! Dans la vraie vie la gravité nous tire vers le bas !\n\nOn va simuler ça avec un bloc spécial… il faudra d’abord le trouver puis modifier le menu déroulant pour contrôler le bon axe !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘définir mySprite x à 0’** dans Sprites… et on change x en **a igreg (accélération selon igreg)** car a igreg c’est l’accélération selon igreg, vers le bas ! Pas ax car la gravité ne tire pas sur les côtés !”", "enigme1": {"format": "ombre", "slide_texte": "Le T-Rex flotte...\nQuel bloc contrôle son accélération ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**définir mySprite x à 0**\" dans ta boucle !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nay (accélération selon y) ou vy (vitesse selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc change x en **ay(accélération selon y)** !", "checkpoint": "AY EST BIEN SÉLECTIONNÉ ?"}}, {"id": 1000009, "titre": "LE SOL", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! ay est sélectionné ! Maintenant il faut choisir la bonne valeur… trop petit et le T-Rex tombe au ralenti comme une plume… trop grand et il s’écrase instantanément !\n\nEt une fois la valeur trouvée… le T-Rex tombe mais il n’y a pas de sol ! Il va tomber dans le vide indéfiniment ! On va régler ça !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **400** ! Pas trop lent, pas trop rapide… parfait ! Et le bloc **‘définir plan des tuiles à tilemap’** dans Scène… c’est lui qui va nous permettre de construire le sol de notre niveau !”", "enigme1": {"format": "categorie_hint", "slide_texte": "ay est sélectionné...\n40, 400 ou 4000 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc ay change le **0 en** **400** !", "checkpoint": "AY EST BIEN À **400** ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le T-Rex tombe dans le vide...\nQuel bloc crée le sol ?", "bloc_a": "définir plan des tuiles à tilemap", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"**définir plan des tuiles à tilemap**\" !", "checkpoint": "TA TILEMAP EST EN PLACE ?"}}, {"id": 1000011, "titre": "LE SOL DU NIVEAU", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La tilemap est en place ! Maintenant il faut la configurer… d'abord on va réduire la taille des tuiles pour que le sol soit bien proportionné par rapport à notre T-Rex !\nEnsuite on dessine 2 couches depuis le bas… et on active l'option Wall pour que le T-Rex puisse marcher dessus ! Sans ça il traverserait le sol comme un fantôme !\nÀ vous de jouer !”", "oral_reponse": "On clique sur la tilemap… on change le ratio de **16 par 16 à 10 par 8**… on choisit une tuile et on dessine **2 couches depuis le bas** ! Et l'option **Wall** cochée sur la tuile ! Sans Wall le T-Rex traverse le sol comme un fantôme !", "enigme1": {"format": "categorie_hint", "slide_texte": "La tilemap est en place...\nChange le ratio à **10 par 8** et dessine **2** couches !", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Clique sur la tilemap.\nChange le ratio à **10 par 8** et dessine **2 couches** !", "checkpoint": "TON SOL EST DESSINÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Les tuiles sont dessinées...\nQuelle option permet au T-Rex de marcher dessus ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Clique sur ta tuile et coche l'option Wall !", "checkpoint": "LE WALL EST ACTIVÉ ?"}}, {"id": 1000013, "titre": "LE SAUT", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! Le T-Rex court sur son sol ! Mais il ne peut pas encore sauter… et sans saut pas de jeu !\n\nOn va ajouter une boucle qui écoute le bouton A… et une condition très importante ! À vous de jouer !”", "oral_reponse": "“C’est **‘quand bouton A est appuyé’** pour écouter le bouton… et **‘si… alors’** comme condition ! On ne touche pas encore à l’intérieur… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "On veut sauter quand on appuie sur A...\nQuelle boucle écoute ça ?", "bloc_a": "quand bouton A", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Va dans Contrôleur.\nGlisse la boucle \"**quand bouton A appuyé**\" !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le T-Rex ne doit sauter\nque depuis le sol...\nQuel bloc pose la condition ?", "bloc_a": "si", "bloc_b": "", "categorie": "Logique", "ecran_gameboy": "Va dans Logique.\nGlisse \"**si... alors**\" dans ta boucle !", "checkpoint": "TA CONDITION EST EN PLACE ?"}}, {"id": 1000015, "titre": "LE SOL ET LE SAUT", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La boucle et la condition sont en place ! Maintenant on va remplir la condition… le T-Rex ne doit sauter QUE quand il touche le sol ! Et on va aussi poser le bloc qui va lui donner la vitesse du saut !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘mySprite touche le mur bas’** pour vérifier qu’il est bien au sol… et le bloc **‘définir mySprite x à 0’** pour le saut ! On ne touche pas encore aux valeurs… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "Le T-Rex ne doit sauter que depuis le sol...\nQuelle condition vérifie ça ?", "bloc_a": "mySprite", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**mySprite touche le mur bas**\" dans si… alors !", "checkpoint": "TA CONDITION EST CORRECTE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La condition est remplie...\nQuel bloc va donner la vitesse du saut ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir mySprite x à 0\" dans si… alors !", "checkpoint": "TON BLOC EST EN PLACE ?"}}, {"id": 1000017, "titre": "LA VITESSE DU SAUT", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! Le bloc est en place ! Maintenant il faut modifier deux choses… d’abord changer x pour une vitesse selon la verticale ! Et ensuite choisir la bonne valeur… attention il y a un piège !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **v igreg** car on veut aller vers le haut… et **-200** ! Une valeur négative ça va vers le haut… positive ça va vers le bas ! Le signe moins c’est la clé !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nvy (vitesse selon y) ou vx (vitesse selon x) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc change x en **vy** !", "checkpoint": "VY EST BIEN SÉLECTIONNÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "vy est sélectionné...-200 ou 200 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc vy\nchange 0 en **-200** !", "checkpoint": "VY EST BIEN À -200 ?"}}, {"id": 1000019, "titre": "LE CACTUS ARRIVE", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! Le saut fonctionne ! Maintenant on va faire apparaître les obstacles… les cactus ! On va d’abord poser la boucle qui va les faire apparaître à intervalle régulier… puis le bloc qui les crée !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘quand mise à jour du jeu chaque 500 ms’** pour cadencer les cactus… attention la boucle affiche 500 ms par défaut, on change cette valeur en **1500 ms** pour que les cactus n’arrivent pas trop vite ! Et **‘projectile depuis mySprite’** pour les créer ! On ne touche pas encore aux autres valeurs… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "On veut que les cactus apparaissent régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Boucles.                                                                 Glisse \"quand mise à jour du jeu chaque 500 ms\". Change 500 en **1500ms** ! ****", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La boucle est en place...\nQuel bloc crée le cactus ?", "bloc_a": "définir projectile", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"projectile depuis mySprite\" dans ta boucle !", "checkpoint": "TON BLOC EST EN PLACE ?"}}, {"id": 1000021, "titre": "LE CACTUS PREND VIE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Le bloc projectile est en place ! Maintenant on va dessiner le cactus… c’est VOUS qui le créez ! Et ensuite on va lui donner sa direction et sa vitesse !\n\nÀ vous de jouer !”", "oral_reponse": "“On clique sur le petit carré pour ouvrir l’éditeur pixel art… prenez votre temps ! Et c’est **vx 50 v igreg 0** ! vx c’est la vitesse horizontale… v igreg à **0** veut dire aucun mouvement vertical ! Le cactus file tout droit !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le cactus est créé...\nComment ouvrir l'éditeur pour le dessiner ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le carré et dessine ton cactus !\nPrends ton temps !", "checkpoint": "TON CACTUS EST DESSINÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le cactus est dessiné...\nIl doit aller vers la gauche...vx 50 vy 0 ou vx 0 vy 50 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc projectile\nvx 50 et vy **0** !", "checkpoint": "TON CACTUS AVANCE BIEN ?"}}, {"id": 1000023, "titre": "LA VITESSE ALÉATOIRE", "type": "paire", "oral_intro": "“Bien joué les Kompagnons ! Le cactus avance ! Mais il arrive toujours à la même vitesse… c’est trop prévisible ! On va rendre ça imprévisible avec un capteur aléatoire !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘choisir aléatoirement’** pour rendre vx imprévisible… et **-200 et -120** comme intervalle ! Les valeurs négatives font aller le cactus vers la gauche… avec 200 et 120 il irait vers la droite hors de l’écran !”", "enigme1": {"format": "ombre", "slide_texte": "Le cactus arrive toujours à la même vitesse...\nQuel capteur rend vx aléatoire ?", "bloc_a": "choisir aléatoirement entre 0 et 10", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Remplace le 50 par \"**choisir aléatoirement entre 0 et 10**\" !", "checkpoint": "VX EST BIEN ALÉATOIRE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le capteur est en place...\n-200 et -120 ou 200 et 120 ?", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Dans le capteur aléatoire mets entre **-200** et **-120** !", "checkpoint": "VX EST AU BON INTERVALLE ?"}}, {"id": 1000025, "titre": "LE POINT DE DÉPART DU CACTUS", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Le cactus a sa vitesse ! Mais il apparaît toujours au même endroit… on va lui définir un point de départ précis sur la tilemap !\n\nCe bloc vous ne le connaissez pas encore… regardez bien ces deux blocs et trouvez lequel place un sprite sur la tilemap ! Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘placer projectile sur plan des tuiles’** ! L’autre bloc c’est celui qui crée la tilemap… celui-là place un sprite dessus ! On ne touche pas encore aux valeurs… ça c’est pour la suite !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le cactus doit partir du bord droit...\nLequel le place sur la tilemap ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"placer projectile sur plan des tuiles\" !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000026, "titre": "LA POSITION ET LA DISPARITION", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Le bloc est en place ! Maintenant on va lui donner les bonnes coordonnées… col c’est la colonne donc la position horizontale et ligne c’est la position verticale !\n\nEt une fois bien positionné… le cactus doit disparaître automatiquement quand il sort de l’écran ! Sinon les cactus s’accumulent et le jeu ralentit !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **col 9 ligne 5** ! Col **9** c’est tout à droite… ligne **5** c’est en bas au niveau du sol ! Et **‘définir projectile destruction automatique ON’** dans Sprites… le cactus disparaît dès qu’il sort de l’écran !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le cactus doit partir du bord droit au niveau du sol...\ncol 9 ligne 5 ou col 5 ligne 9 ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc mets col **9** et ligne **5** !", "checkpoint": "LE CACTUS PART DU BON ENDROIT ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le cactus sort de l'écran...\nQuel bloc le détruit automatiquement ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir projectile destruction auto ON\" !", "checkpoint": "LE CACTUS DISPARAÎT BIEN ?"}}, {"id": 1000028, "titre": "COMPTER LES OBSTACLES", "type": "paire", "oral_intro": "“Excellent les Kompagnons ! Le cactus se détruit automatiquement ! Maintenant on va créer une variable qui va compter combien d’obstacles le T-Rex a évité…\n\nUne variable c’est comme une boîte qui stocke un nombre ! On va l’appeler **exit** et à chaque fois qu’un cactus passe on va ajouter 1 dedans !\n\nÀ vous de jouer !”", "oral_reponse": "“Dans Variables créez une nouvelle variable et nommez-la **exit** ! Et le bloc **‘modifier exit de 1’**… à chaque cactus qui passe la variable augmente de 1 !”", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut compter les obstacles évités...\nCrée une variable nommée exit !", "bloc_a": "", "bloc_b": "", "categorie": "Variables", "ecran_gameboy": "Va dans Variables.\nCrée une variable et nomme-la **exit** !", "checkpoint": "TA VARIABLE EXIT EST CRÉÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La variable est créée...\nQuel bloc ajoute 1 à chaque obstacle évité ?", "bloc_a": "modifier exit", "bloc_b": "", "categorie": "Variables", "ecran_gameboy": "Va dans Variables.\nGlisse \"**modifier exit de 1**\" dans ta boucle !", "checkpoint": "TON BLOC EST EN PLACE ?"}}, {"id": 1000030, "titre": "LA COLLISION FATALE", "type": "paire", "oral_intro": "“Bien joué les Kompagnons ! Les obstacles arrivent ! Mais si le T-Rex touche un cactus… il ne se passe rien ! Dans le vrai jeu du T-Rex c’est game over immédiat !\n\nOn va ajouter une boucle qui détecte quand le T-Rex touche un cactus… et à l’intérieur on va placer le bloc qui met fin à la partie !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est la boucle **‘chevauche otherSprite’** dans Sprites… on **change le second type en Projectile** ! Et le bloc **‘game over PERDU’** dans Jeu… c’est lui qui met fin à la partie quand le T-Rex touche un cactus !”", "enigme1": {"format": "ombre", "slide_texte": "Le T-Rex touche un cactus...\nQuelle boucle détecte cette collision ?", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites. Glisse\n\"Player chevauche otherSprite\" → Projectile !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La collision est détectée...\nQuel bloc termine la partie ?", "bloc_a": "game over PERDU", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"**game over PERDU**\" dans ta boucle !", "checkpoint": "LE GAME OVER FONCTIONNE ?"}}, {"id": 1000032, "titre": "LE SCORE", "type": "paire", "oral_intro": "“Excellent les Kompagnons ! Le game over fonctionne ! Maintenant on va récompenser le joueur qui évite les cactus… à chaque cactus qui sort de l’écran le score augmente !\n\nOn va ajouter une boucle qui se déclenche quand un cactus est détruit… et à l’intérieur un bloc qui augmente le score de 1 !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘quand sprite de type Projectile est détruit’**… on change le type en **Projectile** ! Et le bloc **‘modifier le score de 1’** dans Jeu… à chaque cactus évité le score monte !”", "enigme1": {"format": "ombre", "slide_texte": "Un cactus sort de l'écran...\nQuelle boucle détecte sa destruction ?", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.                                                                 Glisse \"**quand mysprite est détruit**\" → change **mysprite en Projectile** !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La boucle est en place...\nQuel bloc augmente le score de 1 ?", "bloc_a": "modifier le score de 1", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Va dans Jeu.\nGlisse \"**modifier le score de 1**\" dans ta boucle !", "checkpoint": "TON SCORE MONTE BIEN ?"}}, {"id": 2000001, "titre": "BONUS L’OISEAU ARRIVE", "type": "paire", "oral_intro": "“GG les Kompagnons ! Votre T-Rex est opérationnel ! Mais si vous voulez aller encore plus loin… voici la partie bonus !\n\nOn va ajouter un oiseau qui vole en hauteur… si vous le touchez vous gagnez des points bonus ! On va d’abord poser la boucle qui le fait apparaître… puis choisir le bon timing !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est la boucle **‘quand mise à jour du jeu’**… et **3500 ms** ! Plus grand que 1500 ms donc l’oiseau apparaît moins souvent que le cactus !”", "enigme1": {"format": "ombre", "slide_texte": "L'oiseau doit apparaître régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Va dans Boucles.                                                                 Glisse \"**quand mise à jour du jeu chaque 1500ms**\".", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "L'oiseau doit apparaître moins souvent que le cactus...\n1500 ms ou 3500 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Dans la boucle change la valeur en **3500** ms !", "checkpoint": "TA BOUCLE EST À 3500 MS ?"}}, {"id": 2000003, "titre": "BONUS PRÉPARER L’OISEAU", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La boucle est en place ! Maintenant on va préparer l’oiseau… d’abord on pose le bloc qui va nous permettre de le dessiner… mais on ne dessine pas encore ! Et ensuite on crée une variable qu’on va nommer oiseau !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘définir mySprite à sprite de type Player’** pour préparer l’oiseau… attention on ne dessine pas encore ! Et dans Variables créez une nouvelle variable et nommez-la **oiseau** !”", "enigme1": {"format": "ombre", "slide_texte": "On veut créer l'oiseau...\nQuel bloc permet de le dessiner ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**définir mySprite à sprite**\" dans ta boucle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nCrée une variable nommée oiseau !", "bloc_a": "", "bloc_b": "", "categorie": "Variables", "ecran_gameboy": "Va dans Variables.\nCrée une variable et nomme-la **oiseau** !", "checkpoint": "TA VARIABLE EST CRÉÉE ?"}}, {"id": 2000005, "titre": "BONUS L’OISEAU PREND VIE", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! Maintenant on va dessiner l’oiseau… c’est VOUS qui le créez ! Un oiseau, une chauve-souris, un dragon… à vous de décider !\n\nEt ensuite on va lui donner sa direction et sa vitesse !\n\nÀ vous de jouer !”", "oral_reponse": "“On clique sur le petit carré pour ouvrir l’éditeur pixel art… prenez votre temps ! Et c’est **vx 50 v igreg 0** ! vx c’est la vitesse horizontale… v igreg à 0 veut dire aucun mouvement vertical !”", "enigme1": {"format": "categorie_hint", "slide_texte": "L'oiseau est prêt...\nComment ouvrir l'éditeur pour le dessiner ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le carré et **dessine ton oiseau** !\nPrends ton temps !", "checkpoint": "TON OISEAU EST DESSINÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "L'oiseau est dessiné...\nIl doit aller vers la gauche...vx 50 vy 0 ou vx 0 vy 50 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc sprite vx 50 et vy **0** !", "checkpoint": "TON OISEAU AVANCE BIEN ?"}}, {"id": 2000007, "titre": "BONUS LA VITESSE ALÉATOIRE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! L’oiseau avance ! Mais il arrive toujours à la même vitesse… on va rendre ça imprévisible avec un capteur aléatoire !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘choisir aléatoirement’** pour rendre vx imprévisible… et **-180 et -100** comme intervalle ! Les valeurs négatives font aller l’oiseau vers la gauche… avec 180 et 100 il irait vers la droite hors de l’écran !”", "enigme1": {"format": "ombre", "slide_texte": "L'oiseau arrive toujours à la même vitesse...\nQuel capteur rend vx aléatoire ?", "bloc_a": "choisir aléatoirement entre 0 et 10", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Remplace le 50 par \"**choisir aléatoirement entre 0 et 10**\" !", "checkpoint": "VX EST BIEN ALÉATOIRE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le capteur est en place...\n-180 et -100 ou 180 et 100 ?", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Dans le capteur aléatoire mets entre **-180** et **-100** !", "checkpoint": "VX EST AU BON INTERVALLE ?"}}, {"id": 2000009, "titre": "BONUS POSITIONNER L’OISEAU", "type": "paire", "oral_intro": "“Bien joué les Kompagnons ! L’oiseau a sa vitesse ! Mais il apparaît toujours au même endroit… on va lui définir un point de départ sur la tilemap !\n\nD’abord on pose le bloc et on sélectionne la variable oiseau… puis on lui donne les bonnes coordonnées !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est le bloc **‘placer sur plan des tuiles’**… on sélectionne la variable **oiseau** dans le menu ! Et **col 9 ligne 2** ! Col 9 c’est tout à droite… ligne 2 c’est en hauteur pour que l’oiseau vole au dessus des cactus !”", "enigme1": {"format": "ombre", "slide_texte": "L'oiseau doit partir du bord droit en hauteur...\nOn connaît ce bloc !", "bloc_a": "placer projectile", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.                                                                   Glisse \"**placer sur plan des tuiles**\" et **sélectionne oiseau** !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\ncol 9 ligne 2 ou col 2 ligne 9 ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc mets col **9** et ligne **2** !", "checkpoint": "L'OISEAU PART DU BON ENDROIT ?"}}, {"id": 2000011, "titre": "BONUS LE TYPE DE L’OISEAU", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! L’oiseau est positionné ! Maintenant on va lui donner un type… le type c’est ce qui permet au jeu de reconnaître quel sprite est lequel !\n\nD’abord on pose le bloc… puis on sélectionne la bonne variable et le bon type !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘définir le type de mySprite à Player’**… on sélectionne la variable **oiseau** à la place de mySprite… et on change Player en **Food** ! Food c’est le type qu’on utilise pour l’oiseau bonus !”", "enigme1": {"format": "ombre", "slide_texte": "On veut donner un type à l'oiseau...\nQuel bloc fait ça ?", "bloc_a": "définir le type de mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**définir le type de mySprite à Player**\" !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nQuelle variable et quel type choisir pour l'oiseau ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Sélectionne **oiseau à la place de mySprite** et change **Player en Food** !", "checkpoint": "LE TYPE EST BIEN FOOD ?"}}, {"id": 2000013, "titre": "BONUS LA COLLISION AVEC L’OISEAU", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! L’oiseau est de type Food ! Maintenant on va détecter quand le T-Rex touche l’oiseau… vous connaissez déjà ce type de boucle !\n\nD’abord on pose la boucle… puis on change le second type en Food !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est la boucle **‘chevauche otherSprite’**… et on change le second type en **Food** ! C’est le type de l’oiseau… quand le T-Rex le touche la boucle se déclenche !”", "enigme1": {"format": "ombre", "slide_texte": "On veut détecter quand le T-Rex touche l'oiseau...\nOn connaît cette boucle !", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.                                                                 Glisse \"**Player chevauche otherSprite Player**\" !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle écoute Player...mais on veut détecter l'oiseau !\nPlayer ou Food ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle **change le second type en Food** !", "checkpoint": "LE TYPE EST BIEN FOOD ?"}}, {"id": 2000015, "titre": "BONUS LES POINTS ET LA DESTRUCTION", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! La collision est détectée ! Maintenant quand le T-Rex touche l’oiseau… il faut marquer des points et détruire l’oiseau !\n\nPour les points… c’est vous qui choisissez le nombre ! Plus vous mettez grand plus l’oiseau vaut cher !\n\nÀ vous de jouer !”", "oral_reponse": "“C’est **‘modifier le score de’**… choisissez la valeur que vous voulez ! Et le bloc **‘destroy’**… on sélectionne **oiseau** dans le menu pour le détruire au moment du contact !”", "enigme1": {"format": "ombre", "slide_texte": "Le T-Rex touche l'oiseau...\nQuel bloc augmente le score ?\nVous choisissez la valeur !", "bloc_a": "modifier le score de 1", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Va dans Jeu.\nGlisse \"**modifier le score**\" et **choisis ta valeur** !", "checkpoint": "LE SCORE MONTE BIEN ?"}, "enigme2": {"format": "ombre", "slide_texte": "Les points sont marqués...\nQuel bloc détruit l'oiseau ?", "bloc_a": "destroy mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"**destroy**\" et **sélectionne oiseau** !", "checkpoint": "L'OISEAU DISPARAÎT BIEN ?"}}], "blocs_introduits": [], "felicitations_used": []}, "ball-bouncer": {"slug": "ball-bouncer", "nom": "Ball Bouncer", "emoji": "🏓", "description": "Ping Pong - raquette qui renvoie la balle", "variables": {}, "paires": [{"id": 1000001, "titre": "LES FONDATIONS", "type": "paire", "oral_intro": "“Game Start les Kompagnons ! Aujourd’hui on construit Ping Pong ! Une raquette, une balle, et un seul objectif : marquer un maximum de points en faisant rebondir la balle ! Mais attention… des balles pièges vont tomber du ciel ! Si vous les touchez c’est game over ! Vous connaissez ces deux blocs depuis le début… à vous de jouer !”", "oral_reponse": "“C’est ‘au démarrage’ pour lancer le programme… et ‘définir couleur d’arrière-plan’ pour colorier le fond ! Vous les connaissiez déjà… GG les Kompagnons ! Allons les placer !”", "enigme1": {"format": "ombre", "slide_texte": "Tout jeu a un point de départ...\nLequel lance le programme ?", "bloc_a": "au démarrage", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse la boucle \"au démarrage\" dans ton espace !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "L'écran est tout noir...\nLequel colorie le fond ?", "bloc_a": "définir couleur d’arrière-plan à", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"définir couleur d'arrière-plan\" dans ta boucle !", "checkpoint": "BLOC PLACÉ ?"}}, {"id": 1000003, "titre": "NAISSANCE DE LA RAQUETTE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Le décor est posé ! Maintenant il nous faut notre raquette ! On va d’abord créer le sprite et le dessiner… puis lui donner un nom avec une variable ! Les catégories sont indiquées… à vous de jouer !”", "oral_reponse": "“C’est ‘définir mySprite à sprite de type Player’ dans Sprites pour créer la raquette… cliquez sur le petit carré et dessinez votre raquette ! Deux lignes de pixels suffisent ! Et dans Variables créez une nouvelle variable et nommez-la raquette !”", "enigme1": {"format": "ombre", "slide_texte": "Tout jeu a un héros...\nLequel crée notre raquette ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir mySprite à sprite de type Player\" et dessine ta raquette !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La raquette est créée...\nCrée une variable nommée raquette !", "bloc_a": "", "bloc_b": "", "categorie": "Variables", "ecran_gameboy": "Va dans Variables.\nCrée une variable et nomme-la raquette !", "checkpoint": "TA VARIABLE EST CRÉÉE ?"}}, {"id": 1000005, "titre": "LA RAQUETTE EN POSITION", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! La raquette est créée ! Maintenant on va la positionner… d’abord on pose le bloc position… puis on lui donne les bonnes valeurs ! x c’est la position horizontale, igreg c’est la position verticale ! Les catégories sont indiquées… à vous de jouer !”", "oral_reponse": "“C’est ‘définir la position de raquette à x 0 igreg 0’ dans Sprites… et x 80 igreg 110 ! x 80 c’est au centre de l’écran… igreg 110 c’est tout en bas ! La raquette est prête !”", "enigme1": {"format": "ombre", "slide_texte": "La raquette doit être positionnée...\nQuel bloc contrôle sa position ?", "bloc_a": "définir la position de mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir la position de raquette\" dans ta boucle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...x 80 y 110 ou x -80 y -110 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc position mets x 80 et y 110 !", "checkpoint": "LA RAQUETTE EST BIEN EN BAS ?"}}, {"id": 1000007, "titre": "LA RAQUETTE S’ACTIVE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La raquette est en place ! Maintenant on va lui donner deux propriétés importantes… d’abord l’empêcher de sortir de l’écran… puis la faire bouger avec les boutons ! Les catégories sont indiquées… à vous de jouer !”", "oral_reponse": "“C’est ‘définir raquette rester à l’écran ON’ dans Sprites… la raquette ne peut plus sortir ! Et ‘déplacer raquette avec les boutons’ dans Contrôleur… on ne touche pas encore aux valeurs, ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "La raquette peut sortir de l'écran...\nQuel bloc l'en empêche ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir raquette rester à l'écran ON\" !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La raquette est bloquée à l'écran...\nQuel bloc la fait bouger avec les boutons ?", "bloc_a": "déplacer mySprite", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Va dans Contrôleur.\nGlisse \"déplacer raquette avec les boutons\" !", "checkpoint": "LA RAQUETTE BOUGE BIEN ?"}}, {"id": 1000009, "titre": "LA RAQUETTE À PLEINE VITESSE", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! La raquette bouge ! Maintenant on va régler sa vitesse… d’abord on ouvre les options du bloc en appuyant sur le +… puis on choisit les bonnes valeurs ! Attention il y a un piège ! À vous de jouer !”", "oral_reponse": "“C’est le + pour ouvrir les options… et vx 120 igreg 0 ! vx 120 c’est la vitesse horizontale… igreg à 0 veut dire que la raquette ne bouge pas vers le haut ou le bas ! Elle glisse uniquement sur les côtés !”", "enigme1": {"format": "ombre", "slide_texte": "Le bloc déplacer est en place...\nQue faut-il appuyer pour afficher les valeurs ?", "bloc_a": "déplacer mySprite", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Dans le bloc déplacer appuie sur le + !", "checkpoint": "LES OPTIONS SONT OUVERTES ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Les options sont ouvertes...vx 120 vy 0 ou vx 0 vy 120 ?", "bloc_a": "", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Dans le bloc déplacer mets vx 120 et vy 0 !", "checkpoint": "LA RAQUETTE GLISSE BIEN ?"}}, {"id": 1000011, "titre": "NAISSANCE DE LA BALLE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La raquette est opérationnelle ! Maintenant il nous faut la balle ! Même principe que la raquette… on crée le sprite, on le dessine et on crée la variable ! Mais attention… la balle et la raquette ne peuvent pas être du même type ! On va changer ça ! À vous de jouer !”", "oral_reponse": "“C’est le même bloc ‘définir mySprite à sprite de type Player’ dans Sprites… créez une variable balle et dessinez votre balle ! Et on change Player en Enemy… sinon le jeu ne sait pas faire la différence entre la raquette et la balle !”", "enigme1": {"format": "ombre", "slide_texte": "La raquette est prête...\nMême bloc pour créer la balle ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir mySprite à sprite de type Player\",crée la variable balle et dessine ta balle !", "checkpoint": "TA BALLE EST CRÉÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La balle est créée en type Player...Player ou Enemy pour la distinguer ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc balle change Player en Enemy !", "checkpoint": "LE TYPE EST BIEN ENEMY ?"}}, {"id": 1000013, "titre": "LA BALLE EN POSITION", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La balle est créée ! Maintenant on va la positionner… vous connaissez déjà ce bloc depuis la raquette ! D’abord on le pose… puis on choisit les bonnes valeurs ! x c’est horizontal, igreg c’est vertical ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir la position de balle à x 0 igreg 0’ dans Sprites… et x 80 igreg 60 ! x 80 c’est au centre de l’écran… igreg 60 c’est au milieu ! La balle part du centre !”", "enigme1": {"format": "ombre", "slide_texte": "La balle doit être positionnée...\nQuel bloc contrôle sa position ?", "bloc_a": "définir la mySprite de balle", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir la position de balle\" dans ta boucle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...x 80 y 60 ou x -80 y -60 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc position mets x 80 et y 60 !", "checkpoint": "LA BALLE EST BIEN AU MILIEU ?"}}, {"id": 1000015, "titre": "LA BALLE PREND DE LA VITESSE", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! La balle est positionnée ! Maintenant on va lui donner une vitesse… d’abord on pose le bloc… puis on sélectionne le bon axe dans le menu ! La balle doit aller sur les côtés… pas vers le haut ou le bas ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir balle x à 0’ dans Sprites… et on sélectionne vx (vitesse selon x) ! vx c’est la vitesse horizontale… la balle va aller sur les côtés ! On ne touche pas encore à la valeur… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "La balle doit bouger...\nQuel bloc lui donne une vitesse ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir balle x à 0\" dans ta boucle !\nChange mySprite en balle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nvx (vitesse selon x) ou vy (vitesse selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc\nchange x en vx (vitesse selon x) !", "checkpoint": "VX EST BIEN SÉLECTIONNÉ ?"}}, {"id": 1000017, "titre": "LA BALLE MONTE ET DESCEND", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La balle a sa vitesse horizontale ! Maintenant on va lui donner une vitesse verticale… c’est le même bloc qu’avant… on en pose juste un deuxième ! Et cette fois attention au piège dans le menu ! À vous de jouer !”", "oral_reponse": "“C’est encore ‘définir balle x à 0’ dans Sprites… au cas où pensez bien à vérifier que mySprite est bien changé en balle dans le menu ! Et on sélectionne v igreg (vitesse selon igreg) ! Pas ay… ay c’est l’accélération, ça ferait tomber la balle comme dans le T-Rex ! On veut une vitesse constante, pas une chute !”", "enigme1": {"format": "ombre", "slide_texte": "On a déjà vu ce bloc...\nMais il faut en ajouter un deuxième !", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir balle x à 0\" dans ta boucle !\nChange mySprite en balle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nvy (vitesse selon y) ou ay (accélération selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc change x en vy (vitesse selon y) !", "checkpoint": "VY EST BIEN SÉLECTIONNÉ ?"}}, {"id": 1000019, "titre": "LA BALLE EN MOUVEMENT", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! Les deux axes sont en place ! Maintenant on va donner une valeur à la balle… et ensuite on va lui dire de rebondir sur les murs ! Sans ça elle traverserait les bords et disparaîtrait ! À vous de jouer !”", "oral_reponse": "“C’est 80 pour les deux blocs ! Pas trop lent, pas trop rapide… parfait ! Et ‘définir balle rebondir sur mur ON’ dans Sprites… sans ce bloc la balle sort de l’écran et disparaît !”", "enigme1": {"format": "categorie_hint", "slide_texte": "vx et vy sont en place...0, 80 ou 800 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc vx (vitesse selon x) change 0 en 80 !\nDans le bloc vy (vitesse selon y) change 0 en 80 !", "checkpoint": "LA BALLE BOUGE BIEN ?"}, "enigme2": {"format": "ombre", "slide_texte": "La balle bouge mais traverse les murs...\nQuel bloc la fait rebondir ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir balle rebondir sur mur ON\" !", "checkpoint": "LA BALLE REBONDIT BIEN ?"}}, {"id": 1000021, "titre": "LA COLLISION", "type": "paire", "oral_intro": "“GG les Kompagnons ! La balle rebondit ! Mais pour l’instant si elle touche la raquette… il ne se passe rien ! On va ajouter une boucle qui détecte ce contact… puis on va changer les types pour que le jeu sache exactement qui touche qui ! À vous de jouer !”", "oral_reponse": "“C’est la boucle ‘chevauche otherSprite’ dans Sprites… et on change le premier type Player en Enemy ! C’est la balle qui est Enemy… quand elle touche la raquette Player la boucle se déclenche !”", "enigme1": {"format": "ombre", "slide_texte": "La balle touche la raquette...\nQuelle boucle détecte ça ?", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"quand sprite chevauche otherSprite\" !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle écoute Player...mais la balle est de type Enemy !\nPlayer ou Enemy ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle change\nle premier type Player en Enemy !", "checkpoint": "LE TYPE EST BIEN ENEMY ?"}}, {"id": 1000023, "titre": "LE REBOND SUR LA RAQUETTE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La collision est détectée ! Maintenant quand la balle touche la raquette… il faut qu’elle reparte vers le haut ! On va lui donner une vitesse verticale négative… vous connaissez déjà ce bloc ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir balle x à 0’ dans Sprites… au cas où pensez bien à vérifier que mySprite est bien changé en balle ! Et on sélectionne v igreg (vitesse selon igreg) ! On ne touche pas encore à la valeur… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "La balle touche la raquette...\nQuel bloc la fait repartir ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir balle x à 0\" dans ta boucle !\nChange mySprite en balle !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nvy (vitesse selon y) ou ay (accélération selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc\nchange x en vy (vitesse selon y) !", "checkpoint": "VY EST BIEN SÉLECTIONNÉ ?"}}, {"id": 1000025, "titre": "LE SCORE", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! L’axe est sélectionné ! Maintenant on va donner la bonne valeur… attention il y a un piège ! Et ensuite on va récompenser le joueur qui renvoie bien la balle avec un point ! À vous de jouer !”", "oral_reponse": "“C’est -80 ! Une valeur négative ça va vers le haut… positive ça va vers le bas ! Le signe moins c’est la clé ! Et ‘modifier le score de 1’ dans Info… à chaque rebond sur la raquette le score monte !”", "enigme1": {"format": "categorie_hint", "slide_texte": "vy est en place...\n80 ou -80 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc vy (vitesse selon y) change 0 en -80 !", "checkpoint": "VY EST BIEN À -80 ?"}, "enigme2": {"format": "ombre", "slide_texte": "La balle repart vers le haut...\nQuel bloc augmente le score ?", "bloc_a": "modifier le score de 1", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Va dans Info.\nGlisse \"modifier le score de 1\" dans ta boucle !", "checkpoint": "LE SCORE MONTE BIEN ?"}}, {"id": 1000027, "titre": "LE PIÈGE ARRIVE", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le score fonctionne ! Maintenant on va ajouter le danger… les balles pièges ! On va poser la boucle qui les fait apparaître régulièrement… puis choisir le bon timing ! Trop rapide et c’est impossible… trop lent et c’est trop facile ! À vous de jouer !”", "oral_reponse": "“C’est la boucle ‘quand mise à jour du jeu chaque 500 ms’ dans Jeu… et on change la valeur en 5000 ms soit 5 secondes ! Pourquoi 5 secondes ? Parce que le joueur vient juste de renvoyer la balle… il lui faut le temps de se repositionner avant qu’un piège arrive ! Trop rapide ce serait injuste !”", "enigme1": {"format": "ombre", "slide_texte": "Le piège doit apparaître régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"quand mise à jour du jeu chaque 500ms\" !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle est en place...\n500ms, 5000ms ou 50000ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle\nchange 500 en 5000ms !", "checkpoint": "LA VALEUR EST BIEN À 5000MS ?"}}, {"id": 1000029, "titre": "NAISSANCE DU PIÈGE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La boucle est en place ! Maintenant on va créer le piège… c’est un sprite comme les autres mais attention… il doit être différent de la balle pour que les enfants puissent les distinguer ! Dessinez-le plus grand, plus petit ou d’une couleur différente… c’est vous qui choisissez ! Et on va lui donner un type unique pour que le jeu sache exactement ce que c’est ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir mySprite à sprite de type Player’ dans Sprites… créez une variable piège, au cas où pensez bien à vérifier que mySprite est bien changé en piège et dessinez votre balle piège ! Plus grande, plus petite, d’une autre couleur… à vous de décider ! Et on change Player en Projectile… on a déjà utilisé Player pour la raquette et Enemy pour la balle… Projectile c’est le troisième type unique pour le piège !”", "enigme1": {"format": "ombre", "slide_texte": "Le piège doit apparaître...\nQuel bloc le crée ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir mySprite à sprite de type Player\" !\nCrée la variable piège et change mySprite en piège !\nDessine ta balle piège !", "checkpoint": "TON PIÈGE EST CRÉÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le piège est créé...\nCrée une variable piège et change Player en Projectile !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc piège change Player en Projectile !", "checkpoint": "LE TYPE EST BIEN PROJECTILE ?"}}, {"id": 1000031, "titre": "LE PIÈGE SE POSITIONNE", "type": "paire", "oral_intro": "“Vous assurez les Kompagnons ! Le piège est créé ! Maintenant on va le positionner… vous connaissez déjà ce bloc ! Mais cette fois pour x… on ne va pas mettre une valeur fixe ! On va utiliser un capteur aléatoire pour que le piège apparaisse à des endroits différents à chaque fois ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir la position de piège à x 0 igreg 0’ dans Sprites… au cas où pensez bien à vérifier que mySprite est bien changé en piège ! Et on glisse le capteur ‘choisir aléatoirement entre 0 et 10’ dans la bulle x ! Comme ça le piège n’apparaît jamais au même endroit… on ne touche pas encore aux valeurs, ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "Le piège doit être positionné...\nQuel bloc contrôle sa position ?", "bloc_a": "définir la position de mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir la position de piège\" dans ta boucle !\nChange mySprite en piège !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le piège doit apparaître à des endroits différents...\nQuel capteur rend x aléatoire ?", "bloc_a": "choisir aléatoirement entre 0 et 10", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Va dans Maths.\nGlisse \"choisir aléatoirement entre 0 et 10\" dans la bulle x !", "checkpoint": "LE CAPTEUR EST BIEN EN PLACE ?"}}, {"id": 1000033, "titre": "LE PIÈGE EN POSITION", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Le capteur est en place ! Maintenant on va lui donner les bonnes valeurs… d’abord l’intervalle horizontal pour que le piège n’apparaisse pas hors de l’écran… puis la position verticale pour qu’il parte bien du haut ! À vous de jouer !”", "oral_reponse": "“C’est entre 10 et 150 ! 10 c’est pour ne pas coller le bord gauche… 150 c’est pour ne pas dépasser le bord droit ! Et igreg 10 ! On met 10 et pas 0 pour que le piège parte bien du haut de l’écran sans être coupé !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le capteur est en place...\n10 et 150 ou 150 et 10 ?", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Dans le capteur aléatoire mets entre 10 et 150 !", "checkpoint": "L'INTERVALLE EST BON ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "L'intervalle est bon...\ny 0 ou y 10 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc position\nchange y 0 en y 10 !", "checkpoint": "LE PIÈGE PART BIEN DU HAUT ?"}}, {"id": 1000035, "titre": "LE PIÈGE TOMBE", "type": "paire", "oral_intro": "“Vous gérez les Kompagnons ! Le piège est positionné ! Maintenant on va lui donner une vitesse… il doit tomber vers le bas ! Vous connaissez déjà ce bloc… et cette fois dans le menu on va choisir l’axe vertical ! À vous de jouer !”", "oral_reponse": "“C’est ‘définir piège x à 0’ dans Sprites… au cas où pensez bien à vérifier que mySprite est bien changé en piège ! Et on sélectionne v igreg (vitesse selon igreg) ! On ne touche pas encore à la valeur… ça c’est pour la suite !”", "enigme1": {"format": "ombre", "slide_texte": "Le piège doit tomber...\nQuel bloc lui donne une vitesse ?", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir piège x à 0\" dans ta boucle !\nChange mySprite en piège !", "checkpoint": "TON BLOC EST EN PLACE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nvy (vitesse selon y) ou ay (accélération selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc change x en vy (vitesse selon y) !", "checkpoint": "VY EST BIEN SÉLECTIONNÉ ?"}}, {"id": 1000037, "titre": "LE PIÈGE MORTEL", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! L’axe est sélectionné ! Maintenant on va donner la bonne valeur au piège… puis on va détecter quand la raquette le touche ! Attention… cette fois c’est game over ! À vous de jouer !”", "oral_reponse": "“C’est 60 ! Une valeur positive ça va vers le bas… le piège tombe ! Et c’est la boucle ‘chevauche otherSprite’ dans Sprites… on change le second type en Projectile ! C’est le type du piège… quand la raquette le touche la boucle se déclenche !”", "enigme1": {"format": "categorie_hint", "slide_texte": "vy est en place...60 ou 0 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc vy (vitesse selon y) change 0 en 60 !", "checkpoint": "LE PIÈGE TOMBE BIEN ?"}, "enigme2": {"format": "ombre", "slide_texte": "La raquette touche le piège...\nQuelle boucle détecte ça ?", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"quand sprite chevauche otherSprite\" !\nChange le second type en Projectile !", "checkpoint": "TA BOUCLE EST EN PLACE ?"}}, {"id": 1000039, "titre": "GAME OVER", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! La collision est détectée ! Il ne reste plus qu’un seul bloc à placer… le plus redouté de tous les jeux ! Quand la raquette touche le piège… c’est terminé ! Vous connaissez déjà ce bloc… à vous de jouer !”", "oral_reponse": "“C’est ‘game over PERDU’ dans Jeu… le jeu est complet les Kompagnons ! Une raquette, une balle, des pièges… et un score qui monte à chaque rebond ! GG !”", "enigme1": {"format": "ombre", "slide_texte": "La raquette touche le piège...\nQuel bloc termine la partie ?", "bloc_a": "game over PERDU", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"game over PERDU\" dans ta boucle !", "checkpoint": "LE GAME OVER FONCTIONNE ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}], "blocs_introduits": [], "felicitations_used": []}, "space-shooter": {"slug": "space-shooter", "nom": "Space Shooter", "emoji": "🚀", "description": "Vaisseau qui tire sur les ennemis", "variables": {}, "paires": [{"id": 1000001, "titre": "LE POINT DE DÉPART", "type": "solo", "oral_intro": "“Game Start les Kompagnons ! Bienvenue dans ce tout nouveau tutoriel ! Aujourd’hui on va créer un jeu de Space Shooter ! Des vaisseaux, des lasers, des ennemis dans l’espace… ça va être épique !\n\nMais avant tout… tout jeu a besoin d’un point de départ ! Un moment précis où le jeu dit : OK, on commence ! C’est la toute première chose qu’on va poser dans notre espace de travail !\n\nRegardez bien ces deux boucles… Laquelle sert à démarrer le jeu ? Laquelle dit au programme : c’est ici que tout commence ? Vous avez 15 secondes !”", "oral_reponse": "“C’est le bloc **‘au démarrage’** ! GG les Kompagnons ! C’est lui le chef d’orchestre, tout ce qu’on met dedans se lance dès que le jeu commence ! Allons le placer !”\n\n![153288CF-6883-4FCE-B619-FAF6E102F490_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/153288CF-6883-4FCE-B619-FAF6E102F490_4_5005_c.jpeg)", "enigme1": {"format": "deux_blocs", "slide_texte": "🔄 BOUCLE : au démarrage\n            OU\n🔄 BOUCLE : mise à jour du jeu", "bloc_a": "au démarrage", "bloc_b": "mise à jour du jeu", "categorie": "Boucles", "ecran_gameboy": "Glisse le bloc\n\"au démarrage\"\ndans ton espace !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000002, "titre": "L’AMBIANCE DE L’ESPACE", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Le bloc démarrage est en place ! Maintenant… on est censé être dans l’espace ! Mais regardez l’écran… c’est tout noir ! Pas très spatial tout ça !\n\nOn va donner une vraie ambiance à notre jeu ! Un fond qui colle parfaitement à notre thème ! Des étoiles, de l’immensité, le vide de l’univers… Regardez ces deux blocs ! L’un démarre l’effet, l’autre l’arrête… lequel on choisit pour lancer notre ciel étoilé ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘démarrer effet’** ! On veut lancer le champ étoilé, pas l’arrêter ! On glisse ce bloc dans notre ‘au démarrage’, on choisit ‘champ étoilé’ dans le menu… et l’espace s’anime ! Allons le placer !”\n\n![DC6B5D8A-3906-4733-895B-14C46E32EAA0_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/DC6B5D8A-3906-4733-895B-14C46E32EAA0_4_5005_c%201.jpeg)", "enigme1": {"format": "deux_blocs", "slide_texte": "🟦 BLOC : démarrer effet confetti ▼ sur l'écran\n            OU\n🟦 BLOC : arrêter effet confetti ▼ sur l'écran", "bloc_a": "démarrer effet confetti ▼ sur l'écran", "bloc_b": "arrêter effet confetti ▼ sur l'écran", "categorie": "Scène", "ecran_gameboy": "Dans \"au démarrage\"\nglisse \"démarrer effet\nchamp étoilé\" !", "checkpoint": "Le fond étoilé est visible ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000003, "titre": "NAISSANCE DU VAISSEAU", "type": "solo", "oral_intro": "“Vous gérez les Kompagnons ! L’espace est là ! Mais il manque le plus important… LE HÉROS ! Notre vaisseau spatial !\n\nDans tout bon Space Shooter il y a un vaisseau que vous contrôlez ! Et la bonne nouvelle c’est que vous allez le dessiner vous-mêmes, pixel par pixel ! Vous allez devenir de vrais game designers !\n\nRegardez ces deux blocs… Lequel crée un personnage qu’on peut dessiner et contrôler ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘définir mySprite à sprite de type Player’** ! L’autre bloc ne fait que déplacer un sprite… celui-là le crée vraiment ! Cliquez sur le petit carré pour ouvrir l’éditeur de sprite… vous avez devant vous une grille vierge et c’est votre fusée ! Prenez votre temps, 5 minutes minimum ! Chaque pixel compte !”\n\n![17C6F7E2-7E55-4D06-84CC-4E5234EC7B4F_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/17C6F7E2-7E55-4D06-84CC-4E5234EC7B4F_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir mySprite ▼ à sprite ▪ de type Player ▼\n            OU\n🟥 BLOC : définir mySprite ▼ x ▼ à 0", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur le carré\net dessine ta fusée !\nPrends ton temps !", "checkpoint": "Ton dessin est terminé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000004, "titre": "LA FUSÉE EN MOUVEMENT", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Votre fusée est magnifique ! Mais elle ne bouge pas encore… Un vaisseau qui reste immobile dans l’espace c’est pas terrible !\n\nOn va lui donner la vie ! Le faire bouger dans toutes les directions avec les boutons ! Haut, bas, gauche, droite… votre fusée va répondre à vos commandes !\n\nRegardez ces deux blocs… Lequel permet de contrôler notre vaisseau avec les boutons ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘déplacer mySprite avec les boutons’** ! L’autre bloc n’écoute qu’un seul bouton… celui-là gère tous les boutons directionnels d’un coup ! On le glisse dans notre ‘au démarrage’ et la fusée répond aux commandes !”\n\n![03141D22-65A0-478A-87C6-E36FE823961A_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/03141D22-65A0-478A-87C6-E36FE823961A_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟧 BLOC : déplacer mySprite ▼ avec les boutons\n            OU\n🟧 BOUCLE : quand bouton A ▼ est appuyé", "bloc_a": "", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Glisse \"déplacer mySprite\navec les boutons\"\ndans \"au démarrage\" !", "checkpoint": "Ta fusée bouge bien ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000005, "titre": "LA VITESSE DE LA FUSÉE", "type": "solo", "oral_intro": "“C’est bien les Kompagnons ! Votre fusée bouge ! Mais… elle est un peu lente non ? On dirait qu’elle se promène dans l’espace plutôt que de foncer !\n\nOn va régler ça ! Dans le bloc ‘déplacer avec les boutons’ il y a un petit bouton qui va tout changer… il va faire apparaître les valeurs de vitesse ! Regardez ces deux options… laquelle donne la bonne vitesse à notre fusée ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **vx 200 et v igreg 200** ! Parfait les Kompagnons ! Testez avec Play… votre fusée déchire l’espace ! Ready Player Kompagnons !”\n\n![1D1E421D-E645-4DBF-8884-0A67FEB7421B_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/1D1E421D-E645-4DBF-8884-0A67FEB7421B_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟧 BLOC : déplacer mySprite ▼ avec les boutons vx **100** vy **100**\n            OU\n🟧 BLOC : déplacer mySprite ▼ avec les boutons vx **200** vy **200**", "bloc_a": "", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Dans \"déplacer avec boutons\"\nmets vx **200**\net vy **200** !", "checkpoint": "Ta fusée est rapide ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000006, "titre": "LA FUSÉE RESTE EN JEU", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! Votre fusée file dans l’espace ! Mais essayez de sortir de l’écran… elle disparaît ! Dans un vrai Space Shooter le vaisseau doit rester visible en permanence !\n\nOn va régler ça ! Regardez ces deux blocs… L’un garde la fusée à l’intérieur de l’écran, l’autre la fait rebondir sur les bords ! Lequel choisir ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘rester à l’écran’** ! Rebondir sur mur ferait partir la fusée dans tous les sens… pas idéal pour viser ! On glisse ce bloc dans ‘au démarrage’ et votre fusée ne sortira plus jamais de l’écran !”\n\n![84ADB8CD-4CEF-4F3F-8FD7-2D143FB93D0C_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/84ADB8CD-4CEF-4F3F-8FD7-2D143FB93D0C_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir mySprite ▼ rester à l'écran ON\n            OU\n🟥 BLOC : définir mySprite ▼ rebondir sur mur ON", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"rester à l'écran\"\ndans \"au démarrage\" !", "checkpoint": "Ta fusée reste bien visible ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000007, "titre": "LES VIES DU PILOTE", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Votre fusée est bien en place ! Maintenant on va donner des vies à notre pilote ! Parce que dans un Space Shooter si on se prend un ennemi… on perd une vie ! Pas game over direct, on a le droit à plusieurs chances !\n\nRegardez ces deux blocs… L’un fixe le nombre de vies au départ, l’autre le modifie en cours de jeu ! Lequel on utilise pour donner 5 vies à notre pilote ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘définir vie à’** ! On change la valeur à **5** et on glisse ce bloc dans ‘au démarrage’… notre pilote a maintenant **5** chances de survivre face aux ennemis !”\n\n![233F0C06-5C26-4758-8A23-4F0240EA160A_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/233F0C06-5C26-4758-8A23-4F0240EA160A_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟩 BLOC : définir vie à 3\n            OU\n🟩 BLOC : modifier la vie de -1", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Glisse \"définir vie à 5\"\ndans \"au démarrage\" !", "checkpoint": "Ton pilote a bien 5 vies ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000008, "titre": "LE BOUTON DE TIR", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! Notre pilote a ses 5 vies ! Mais il ne peut pas encore tirer… Un Space Shooter sans tir c’est pas vraiment un Space Shooter !\n\nOn va ajouter une boucle qui écoute quand on appuie sur un bouton… et qui déclenchera le tir ! Regardez ces deux blocs… L’un déplace la fusée avec tous les boutons, l’autre écoute spécifiquement le bouton A ! Lequel on utilise pour déclencher le tir ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘quand bouton A est appuyé’** ! L’autre bloc gère les déplacements… celui-là écoute spécifiquement le bouton A ! On le glisse dans l’espace de travail, c’est dans cette boucle qu’on mettra le tir !”\n\n![FACA3BC7-7AF5-4E1B-A7FD-97B3B629E18C_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/FACA3BC7-7AF5-4E1B-A7FD-97B3B629E18C_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟧 BLOC : déplacer mySprite ▼ avec les boutons\n            OU\n🟧 BOUCLE : quand bouton A ▼ est appuyé", "bloc_a": "", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Glisse la boucle\n\"quand bouton A\nest appuyé\" !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000009, "titre": "CRÉER LE PROJECTILE", "type": "solo", "oral_intro": "“Vous gérez les Kompagnons ! La boucle est en place ! Maintenant on va créer le projectile qui va sortir de notre fusée quand on appuie sur A !\n\nCe projectile c’est un nouveau sprite… et vous allez le dessiner vous-mêmes ! Une balle, un laser, une étoile… c’est vous qui décidez ! Prenez votre temps pour le dessiner !\n\nEt attention… ce sprite va s’appeler différemment de mySprite pour ne pas confondre les deux !\n\nRegardez ces deux blocs… lequel crée un projectile depuis notre fusée ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘définir à projectile depuis mySprite’** ! Trop fort ! On glisse ce bloc dans la boucle bouton A, on renomme le sprite en lui donnant un nouveau nom, et on clique sur le carré pour dessiner notre projectile ! Prenez votre temps !”\n\n![0C3C55C0-B87F-4059-816A-860CC763D2C4_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/0C3C55C0-B87F-4059-816A-860CC763D2C4_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir projectile ▼ à projectile ▪ depuis mySprite ▼ vx 50 vy 50\n            OU\n🟥 BLOC : définir mySprite ▼ à sprite ▪ de type Player ▼", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle bouton A\nglisse \"projectile depuis\nmySprite\" et dessine-le !", "checkpoint": "Ton projectile est dessiné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000010, "titre": "LA DIRECTION DU TIR", "type": "solo", "oral_intro": "“C’est bien les Kompagnons ! Le projectile est créé ! Mais dans quelle direction doit-il partir ? Dans un Space Shooter le tir doit aller tout droit vers la droite !\n\nRegardez ces deux options… laquelle envoie le projectile vers la droite ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **vx 50 et v igreg 0** ! vx c’est la vitesse horizontale… v igreg à 0 veut dire aucun mouvement vertical ! Le tir file tout droit vers la droite !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : projectile ▪ depuis mySprite ▼ vx 50 v igreg **0**\n            OU\n🟥 BLOC : projectile ▪ depuis mySprite ▼ vx **0** v igreg 50", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc projectile\nmets vx 50\net vy **0** !", "checkpoint": "Ton tir part bien vers la droite ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000011, "titre": "LA BOUCLE DU TEMPS", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! Le tir fonctionne ! Maintenant on va ajouter une boucle très spéciale ! Cette boucle va se répéter automatiquement toutes les X millisecondes… c’est elle qui va contrôler l’apparition des ennemis !\n\nIl y a deux boucles qui se ressemblent mais qui sont différentes… regardez bien ! Laquelle se répète à intervalle régulier ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘quand mise à jour du jeu toutes les 500 ms’** ! L’autre tourne en permanence sans pause… celle-là se déclenche exactement toutes les 500 ms ! C’est elle qui va cadencer l’apparition des ennemis ! On la glisse dans l’espace de travail !”\n\n![9EFB3CA7-D36D-4EC6-9F3B-3B0CB0F9F7CE_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/9EFB3CA7-D36D-4EC6-9F3B-3B0CB0F9F7CE_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟧 BOUCLE : quand mise à jour du jeu toutes les 500 ms\n            OU\n🟧 BOUCLE : quand mise à jour du jeu", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse la boucle\n\"quand mise à jour du jeu\ntoutes les 500 ms\" !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000012, "titre": "LE BON TIMING", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! La boucle est là ! Mais 500 ms c’est trop rapide… les ennemis vont arriver beaucoup trop vite !\n\nOn va changer cette valeur. Petite question de maths les Kompagnons… combien vaut 2 secondes en millisecondes ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **2000 ms** ! 1 seconde = 1000 ms, donc 2 secondes = 2000 ms ! On change 500 par 2000 dans la boucle… les ennemis auront le temps d’arriver !”\n\n![B7BDA5F2-4F62-401D-ADC6-D23A34CF0FA9_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/B7BDA5F2-4F62-401D-ADC6-D23A34CF0FA9_4_5005_c.jpeg)", "enigme1": {"format": "deux_blocs", "slide_texte": "200 ms ?\n            OU\n2 000 ms ?\n            OU\n20 000 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle\nchange 500\nen 2000 !", "checkpoint": "Ta boucle est réglée sur 2000 ms ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000013, "titre": "CRÉER L’ENNEMI", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! La boucle est réglée sur 2000 ms ! Maintenant à l’intérieur de cette boucle on va créer l’ennemi ! On a déjà utilisé ce bloc pour créer notre fusée… vous vous en souvenez ?\n\nRegardez bien cette ombre… quel bloc se cache derrière ? Vous avez 15 secondes !”", "oral_reponse": "“C'est bien ce bloc dans Sprites ! On le glisse à l'intérieur de la boucle 2000 ms !”\n\n![5CD04E49-1ACB-4604-A6C0-863E51398598_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/5CD04E49-1ACB-4604-A6C0-863E51398598_4_5005_c.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : définir mySprite ▼ à sprite ▪ de type Player ▼", "bloc_a": "définir mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse le bloc\n\"définir sprite\" dans\nla boucle 2000 ms !", "checkpoint": "Ton bloc est placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000014, "titre": "NOMMER L’ENNEMI", "type": "sans_devinette", "oral_intro": "“Vous gérez les Kompagnons ! Mais attention… ce sprite ce n’est pas notre fusée ! C’est un ennemi ! Il faut lui donner un nom différent et lui attribuer le bon type !\n\nDeux petites manipulations à faire dans le bloc… D’abord cliquer sur la variable pour la renommer, ensuite cliquer sur le menu Player pour choisir Enemy ! Et maintenant... le moment que j'attendais ! Cliquez sur le petit carré et dessinez votre ennemi ! Votre ennemi c'est VOUS qui le créez... un alien terrifiant, un astéroïde menaçant, un robot de l'espace... prenez votre temps, chaque pixel compte ! C'est lui que vos amis vont affronter !”Regardez bien la démo !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Ce sprite c'est un ennemi...\nRenomme la variable et change le type !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur mySprite\nrenomme-le, puis\nchange Player → Enemy !", "checkpoint": "Ton ennemi est dessiné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000015, "titre": "LA POSITION DE L’ENNEMI", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! L’ennemi est créé ! Mais il apparaît toujours au même endroit… ce n’est pas très fun ! Dans un vrai Space Shooter les ennemis arrivent de partout !\n\nOn va lui fixer une position de départ sur l’axe x ! Regardez ces deux blocs… l’un change la position petit à petit, l’autre la définit directement ! Lequel on utilise pour placer l’ennemi au départ ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘définir enemy x à’** ! Changer modifie petit à petit… définir fixe directement la position !”\n\n![658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : changer enemy ▼ x ▼ de 0\n            OU\n🟥 BLOC : définir enemy ▼ x ▼ à 0", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"définir enemy x\"\net remplace 0 par\n\"largeur de l'écran\" !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000016, "titre": "LE BORD DE L’ÉCRAN", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! Le bloc est en place ! Mais avec 0 l’ennemi apparaît toujours à gauche… On veut qu’il arrive du bord droit !\n\nOn va remplacer ce 0 par un capteur très spécial qui connaît exactement la largeur de notre écran ! Regardez ces deux capteurs… lequel donne le bord droit ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘largeur de l’écran’** ! La hauteur c’est vertical… la largeur c’est horizontal ! On le glisse à la place du 0 et l’ennemi apparaît exactement au bord droit !”\n\n![0E3F0C15-ACA7-4555-802F-7B044BE91081_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/0E3F0C15-ACA7-4555-802F-7B044BE91081_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : largeur de l'écran\n            OU\n🔵 CAPTEUR : hauteur de l'écran", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Remplace le 0 par\nle capteur \"largeur\nde l'écran\" !", "checkpoint": "L'ennemi arrive bien du bord droit ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000017, "titre": "PRÉPARER LA VITESSE", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! L’ennemi apparaît au bord droit ! Mais il ne bouge pas encore… il flotte là sans rien faire !\n\nOn va lui donner une vitesse ! vx ça veut dire vitesse selon x… c’est la vitesse horizontale ! Vous connaissez déjà ce bloc… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est bien **‘définir enemy’** ! On le glisse dans la boucle 2000 ms… mais cette fois on ne va pas choisir x dans le menu !”\n\n![658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : définir enemy ▼ x ▼ à 0", "bloc_a": "définir enemy", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse encore \"définir\nenemy\" dans\nla boucle 2000 ms !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000018, "titre": "LE BON ÉLÉMENT DU MENU", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Le bloc est en place ! Maintenant il faut choisir le bon élément dans le menu… on veut contrôler la vitesse horizontale de l’ennemi, pas sa position !\n\nRegardez bien ces deux options… laquelle représente la vitesse horizontale ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **vx (vitesse selon x)** ! v igreg c’est la vitesse verticale… vx c’est la vitesse horizontale ! On sélectionne vx dans le menu !”", "enigme1": {"format": "categorie_hint", "slide_texte": "vy (vitesse selon y)\n            OU\nvx (vitesse selon x)", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc\nsélectionne\n\"vx (vitesse selon x)\" !", "checkpoint": "vx est bien sélectionné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000019, "titre": "LA VALEUR NÉGATIVE", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! vx est sélectionné ! Mais avec 0 l’ennemi ne bouge toujours pas ! On va changer cette valeur… et attention il y a un piège !\n\nUne valeur positive ça va vers la droite… une valeur négative ça va vers la gauche ! Et nous on veut que l’ennemi fonce vers notre fusée qui est à gauche ! Laquelle choisir ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **-20** ! Le signe moins c’est la clé… l’ennemi fonce maintenant vers la gauche droit vers votre fusée ! On change 0 en -20 !”\n\n![E1D66985-8F81-4647-BE47-EE5F53E24D6E_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/E1D66985-8F81-4647-BE47-EE5F53E24D6E_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟥 BLOC : définir enemy ▼ vx (vitesse selon x) à **20**\n            OU\n🟥 BLOC : définir enemy ▼ vx (vitesse selon x) à **-20**", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le bloc vx\nchange 0\nen -20 !", "checkpoint": "L'ennemi fonce bien vers la gauche ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000020, "titre": "LA HAUTEUR DE L’ENNEMI", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! L’ennemi fonce vers la gauche ! Mais il apparaît toujours à la même hauteur… Dans un vrai Space Shooter les ennemis arrivent de partout !\n\nOn va poser un bloc pour contrôler sa position verticale ! Vous connaissez déjà ce bloc… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est bien **‘définir enemy’** ! On le glisse dans la boucle 2000 ms… mais cette fois on ne va pas choisir x dans le menu !”\n\n![658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/658E03A3-9F2C-42A0-826A-D15C1AC7B0B4_4_5005_c.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : définir enemy ▼ x ▼ à 0", "bloc_a": "définir enemy", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse encore \"définir\nenemy\" dans\nla boucle 2000 ms !", "checkpoint": "Ton bloc est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000021, "titre": "CHOISIR LA BONNE PROPRIÉTÉ", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Le bloc est en place ! Maintenant il faut choisir le bon élément dans le menu… on veut contrôler la position verticale de l’ennemi, pas sa vitesse !\n\nRegardez bien ces deux options… laquelle représente la position verticale ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **y** ! v igreg c’est la vitesse verticale… y tout seul c’est la position verticale ! On sélectionne y dans le menu !”\n\n![446A15E0-2488-4EBF-A378-B0F158CFDB28_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/446A15E0-2488-4EBF-A378-B0F158CFDB28_4_5005_c.jpeg)\n\n![B536325A-2894-40F7-8CB9-4272E7EAC8D9_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/B536325A-2894-40F7-8CB9-4272E7EAC8D9_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "vy (vitesse selon y)\n            OU\ny", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le menu du bloc\nsélectionne\n\"y\" !", "checkpoint": "y est bien sélectionné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000022, "titre": "LA HAUTEUR ALÉATOIRE", "type": "solo", "oral_intro": "“Vous gérez les Kompagnons ! Mais avec 0 l’ennemi apparaît toujours au même endroit… pas très fun !\n\nOn va remplacer ce 0 par quelque chose d’imprévisible… un capteur qui choisit un nombre AU HASARD à chaque fois ! Comme ça chaque ennemi arrive à une hauteur différente… impossible à anticiper !\n\nRegardez ces deux capteurs… lequel choisit un nombre au hasard ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘choisir aléatoirement entre 0 et 10’** ! Contraindre ça bloque une valeur dans un intervalle… choisir aléatoirement ça surprend à chaque fois ! On le glisse à la place du **10** dans le bloc y !”\n\n![657AC638-9469-4053-B6D4-A012B949342F_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/657AC638-9469-4053-B6D4-A012B949342F_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : choisir aléatoirement entre 0 et 10\n            OU\n🔵 CAPTEUR : contraindre 0 entre 0 et 0", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Remplace le 10 par\n\"choisir aléatoirement\nentre 0 et 10\" !", "checkpoint": "Ton capteur est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000023, "titre": "LE CAPTEUR SOUSTRACTION", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! Mais 0 à 10 c’est trop petit… l’ennemi n’apparaît qu’en haut de l’écran ! On a besoin d’un calcul pour couvrir toute la hauteur !\n\nOn va glisser un capteur de calcul à l’intérieur du **10** du capteur aléatoire ! Regardez ces deux capteurs… lequel fait une soustraction ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘0 - 0’** ! On glisse ce capteur soustraction à l’intérieur du **10** du capteur aléatoire… mais les valeurs on va les changer très bientôt !”\n\n![B2A3031F-8373-46D1-822A-01BCFE77C0BA_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/B2A3031F-8373-46D1-822A-01BCFE77C0BA_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : 0 + 0\n            OU\n🔵 CAPTEUR : 0 - 0", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Glisse \"0 - 0\" dans\nle 10 du capteur\naléatoire !", "checkpoint": "Ton capteur est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000024, "titre": "LES VALEURS DE LA SOUSTRACTION", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! Le capteur soustraction est en place ! Maintenant on va lui donner ses valeurs… on a deux zéros à remplir !\n\nRegardez ces deux options… lesquelles donnent le bon calcul ? Vous avez 15 secondes !”", "oral_reponse": "“Pour l’instant on met **0 et 10** ! Le premier 0 c’est le minimum, le 10 c’est le maximum… mais ces valeurs on va les remplacer très bientôt par des capteurs encore plus puissants !”\n\n![A075BAA7-9F36-4DFA-8AE3-32CF538B1F74_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/A075BAA7-9F36-4DFA-8AE3-32CF538B1F74_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : 0 - **10**\n            OU\n🔵 CAPTEUR : **10** - 0", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Dans la soustraction\nmets 0 à gauche\net **10** à droite !", "checkpoint": "Tes valeurs sont bien placées ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000025, "titre": "LA HAUTEUR DE L’ÉCRAN", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Mais 10 c’est trop petit… les ennemis n’apparaissent qu’en haut de l’écran ! On doit couvrir toute la hauteur !\n\nOn va remplacer le **0** de la soustraction par un capteur qui connaît exactement la hauteur de notre écran ! Regardez ces deux capteurs… lequel connaît la hauteur ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘hauteur de l’écran’** ! La largeur c’est horizontal… la hauteur c’est vertical ! On le glisse à la place du **0** dans la soustraction !”\n\n![0E3F0C15-ACA7-4555-802F-7B044BE91081_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/0E3F0C15-ACA7-4555-802F-7B044BE91081_4_5005_c%203.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : largeur de l'écran\n            OU\n🔵 CAPTEUR : hauteur de l'écran", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Remplace le 0 par\n\"hauteur de l'écran\"\ndans la soustraction !", "checkpoint": "Ton capteur est bien placé ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000026, "titre": "LE BON DÉCALAGE", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! La hauteur de l’écran est en place ! Mais il reste encore un zéro à remplacer… le premier 0 de la soustraction !\n\nOn va le remplacer par 10 pour décaler légèrement les ennemis et éviter qu’ils apparaissent tout en haut ! Regardez ces deux options… laquelle est la bonne ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘10 - hauteur de l’écran’** ! Le 10 crée un petit décalage pour que les ennemis n’apparaissent jamais tout en haut ! On remplace le 0 par 10 !”\n\n![008AA0A3-F821-4DFA-ABB5-8BC27F63F571_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/008AA0A3-F821-4DFA-ABB5-8BC27F63F571_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🔵 CAPTEUR : **100** et hauteur de l'écran\n            OU\n🔵 CAPTEUR : **10** et hauteur de l'écran", "bloc_a": "", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Dans la soustraction\nremplace le premier 0\npar 10 !", "checkpoint": "Ton calcul est bien configuré ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000027, "titre": "LA COLLISION !", "type": "solo", "oral_intro": "“Vous assurez les Kompagnons ! Les ennemis arrivent de partout ! Maintenant on va détecter quand notre projectile touche un ennemi !\n\nOn va utiliser une boucle spéciale qui écoute les collisions ! Regardez ces deux boucles… laquelle détecte quand deux sprites se touchent ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘chevauche’** ! L’autre boucle détecte quand un sprite est créé… celle-là détecte quand deux sprites se touchent ! On la glisse dans l’espace de travail !”", "enigme1": {"format": "categorie_hint", "slide_texte": "🟧 BOUCLE : quand sprite de type Player ▼ chevauche otherSprite de type Player ▼\n            OU\n🟧 BOUCLE : quand sprite de type Player ▼ est créé", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse la boucle\n\"chevauche otherSprite\"\ndans l'espace de travail !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000028, "titre": "LE BON TYPE DE COLLISION", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! La boucle est en place ! Mais elle écoute deux sprites de type Player… or notre deuxième sprite c’est un ennemi !\n\nOn va changer le second type dans le menu ! Regardez ces deux options… laquelle choisir pour détecter l’ennemi ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **Enemy** ! Food c’est pour les objets à ramasser… Enemy c’est pour les ennemis ! On clique sur le second menu de la boucle et on sélectionne Enemy !”\n\n![7FB0CD44-C9FC-44D3-985C-7BFD5608232A_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/7FB0CD44-C9FC-44D3-985C-7BFD5608232A_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "Food\n            OU\nEnemy", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Dans la boucle chevauche\nchange le second type\nen Enemy !", "checkpoint": "Le type Enemy est bien sélectionné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000029, "titre": "PERDRE UNE VIE !", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! La collision est détectée ! Maintenant quand l’ennemi touche notre fusée… on doit perdre une vie !\n\nRegardez ces deux blocs… l’un définit le nombre de vies au départ, l’autre le modifie en cours de jeu ! Lequel fait perdre une vie ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘modifier la vie de -1’** ! Définir fixe une valeur au départ… modifier change la valeur en cours de jeu ! Le -1 veut dire qu’on retire une vie à chaque collision !”\n\n![E2F2EFA2-B055-4B8C-9190-3F96DFB10424_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/E2F2EFA2-B055-4B8C-9190-3F96DFB10424_4_5005_c%202.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟩 BLOC : définir vie à 3\n            OU\n🟩 BLOC : modifier la vie de -1", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle chevauche\nglisse \"modifier la vie\nde -1\" !", "checkpoint": "Tu perds bien une vie à chaque collision ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000030, "titre": "DÉTRUIRE L’ENNEMI !", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! On perd une vie quand l’ennemi nous touche ! Mais l’ennemi continue de voler… il faut le détruire !\n\nVous connaissez déjà ce bloc… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘destroy mySprite’** ! On le glisse dans la boucle, on choisit l’ennemi dans le menu… et on appuie sur le **+** pour choisir un effet de désintégration !”\n\n![5FD6C7E9-E96E-47AC-92C6-C9BEEF8937A8_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/5FD6C7E9-E96E-47AC-92C6-C9BEEF8937A8_4_5005_c.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : destroy mySprite ▼", "bloc_a": "destroy mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"destroy\", choisis\nl'ennemi puis appuie sur +\net choisis désintégration !", "checkpoint": "L'ennemi est bien détruit ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000031, "titre": "L'IMPACT !", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! L'ennemi est détruit ! Mais on peut rendre ça encore plus spectaculaire... un vrai effet de choc quand on se prend un ennemi !\nRegardez ces deux blocs... l'un fait suivre la caméra, l'autre crée un effet de choc ! Lequel donne l'effet d'impact ? Vous avez 15 secondes !”", "oral_reponse": "C'est **'secouer la caméra'** ! Ça crée un vrai effet de choc à l'écran ! On le glisse dans la boucle chevauche... et testez avec Play, vous allez voir la différence !\"\n\n![7232CBE8-DF65-4E79-92B5-9BCFFCDE24CF_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/7232CBE8-DF65-4E79-92B5-9BCFFCDE24CF_4_5005_c%201.jpeg)", "enigme1": {"format": "deux_blocs", "slide_texte": "🟦 BLOC : caméra suit sprite mySprite ▼\n            OU\n🟦 BLOC : secouer la caméra de 4 pixels durant 500 ▼ ms", "bloc_a": "caméra suit sprite mySprite ▼", "bloc_b": "secouer la caméra de 4 pixels durant 500 ▼ ms", "categorie": "Scènes", "ecran_gameboy": "Glisse \"secouer la caméra\nde 4 pixels\" dans\nla boucle chevauche !", "checkpoint": "L'effet de choc fonctionne bien ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000032, "titre": "UNE NOUVELLE COLLISION !", "type": "solo", "oral_intro": "“Bien joué les Kompagnons ! Maintenant on va détecter une nouvelle collision… quand notre projectile touche un ennemi ! On connaît déjà cette boucle… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est bien la boucle **‘chevauche’** ! On la glisse dans l’espace de travail… mais les deux types Player on va les changer !”\n\n![D21AC3D7-167F-4652-92EB-0C5DAE56E69B_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/D21AC3D7-167F-4652-92EB-0C5DAE56E69B_4_5005_c%201.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : quand sprite de type Player ▼ chevauche otherSprite de type Player ▼", "bloc_a": "quand sprite de type Player", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse encore la boucle\n\"chevauche\" dans\nl'espace de travail !", "checkpoint": "Ta boucle est bien placée ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000033, "titre": "LE BON TYPE DU PROJECTILE", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! La boucle est en place ! Maintenant on va changer le premier type… parce que ce n’est pas notre fusée qui tire, c’est le projectile !\n\nRegardez ces deux options dans le menu… laquelle représente notre projectile ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **Projectile** ! C’est lui qui fonce vers les ennemis… pas le joueur ! On clique sur le premier menu et on sélectionne Projectile !”\n\n![732C7FAC-8524-4ACA-A81D-71F0C11E703C_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/732C7FAC-8524-4ACA-A81D-71F0C11E703C_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "Food\n            OU\nProjectile", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Dans la boucle chevauche\nchange le premier type\nen Projectile !", "checkpoint": "Projectile est bien sélectionné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000034, "titre": "LE BON TYPE DE L’ENNEMI", "type": "solo", "oral_intro": "“Presque là les Kompagnons ! Il reste le second type à changer… parce que c’est un ennemi qu’on veut toucher, pas de la nourriture !\n\nRegardez ces deux options dans le menu… laquelle représente notre ennemi ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **Enemy** ! Food c’est pour les objets à ramasser… Enemy c’est pour les ennemis ! On clique sur le second menu et on sélectionne Enemy !”\n\n![015A56D1-FC3B-4F25-9243-1B45FE73AE4F_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/015A56D1-FC3B-4F25-9243-1B45FE73AE4F_4_5005_c.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "Food\n            OU\nEnemy", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Dans la boucle chevauche\nchange le second type\nen Enemy !", "checkpoint": "Enemy est bien sélectionné ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000035, "titre": "DÉTRUIRE L’ENNEMI TOUCHÉ !", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! La collision est détectée ! Quand notre projectile touche un ennemi… il faut le détruire avec un bel effet !\n\nVous connaissez déjà ce bloc… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘destroy mySprite’** ! On le glisse dans la boucle, on choisit **l’ennemi** dans le menu… et on appuie sur le **+** pour choisir un effet de désintégration !”\n\n![567F1CA2-4BAE-4423-8F2A-B99A21E1B922_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/567F1CA2-4BAE-4423-8F2A-B99A21E1B922_4_5005_c.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : destroy mySprite ▼", "bloc_a": "destroy mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"destroy\", choisis\nl'ennemi puis appuie sur +\net choisis désintégration !", "checkpoint": "L'ennemi est bien détruit ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000036, "titre": "MARQUER UN POINT !", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! L’ennemi est détruit ! Mais on ne marque pas encore de points… Dans un vrai Space Shooter chaque ennemi détruit rapporte un point !\n\nRegardez ces deux blocs… l’un fixe le score au départ, l’autre l’augmente en cours de jeu ! Lequel rapporte un point à chaque ennemi détruit ? Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘modifier le score de 1’** ! Définir fixe une valeur au départ… modifier l’augmente en cours de jeu ! On le glisse dans la boucle chevauche et le score monte à chaque ennemi détruit !”\n\n![A0EE6927-DA62-435B-B760-4A46B0F18D68_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/A0EE6927-DA62-435B-B760-4A46B0F18D68_4_5005_c%201.jpeg)", "enigme1": {"format": "categorie_hint", "slide_texte": "🟩 BLOC : définir score à 0\n            OU\n🟩 BLOC : modifier le score de 1", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Glisse \"modifier le score\nde 1\" dans\nla boucle chevauche !", "checkpoint": "Ton score monte bien ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000037, "titre": "DÉTRUIRE LE PROJECTILE !", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Le score monte ! Mais regardez… le projectile continue de voler après avoir touché l’ennemi ! Il faut aussi le détruire !\n\nVous connaissez déjà ce bloc… regardez bien cette ombre ! Vous avez 15 secondes !”", "oral_reponse": "“C’est **‘destroy mySprite’** ! Cette fois on choisit le projectile dans le menu… le projectile disparaît au moment de l’impact !”\n\n![567F1CA2-4BAE-4423-8F2A-B99A21E1B922_4_5005_c.jpeg](%F0%9F%9A%80%20SPACE%20SHOOTER/567F1CA2-4BAE-4423-8F2A-B99A21E1B922_4_5005_c%201.jpeg)", "enigme1": {"format": "ombre", "slide_texte": "⬛ OMBRE : destroy mySprite ▼", "bloc_a": "destroy mySprite", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"destroy\" et\nchoisis le projectile\ndans le menu !", "checkpoint": "Le projectile disparaît bien à l'impact ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000038, "titre": "PLACER OTHERSPRITE !", "type": "sans_devinette", "oral_intro": "“Vous assurez les Kompagnons ! Dans chaque boucle chevauche il y a le capteur **otherSprite**… c’est lui qui représente le sprite touché lors de la collision !\n\nOn va le glisser depuis la boucle et le placer dans les blocs destroy des deux boucles ! Regardez bien la démo !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "otherSprite c'est\nle sprite touché...\nGlisse-le dans les destroy !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Depuis chaque boucle\nglisse \"otherSprite\"\ndans le bloc destroy !", "checkpoint": "otherSprite est bien placé partout ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}], "blocs_introduits": [], "felicitations_used": []}, "ghost-chaser-1": {"slug": "ghost-chaser-1", "nom": "Ghost Chaser P1", "emoji": "👻", "description": "Pac-Man - labyrinthe + fantôme - partie 1", "variables": {}, "paires": [{"id": 1000001, "titre": "LES FONDATIONS", "type": "paire", "oral_intro": "“Game Start les Kompagnons ! Aujourd’hui on construit un jeu inspiré du légendaire Pac-Man ! Un personnage qui explore un labyrinthe, ramasse des pièces… et un ennemi qui le pourchasse sans relâche ! Vous êtes des Kompagnons expérimentés maintenant… deux énigmes à la fois, deux timers, deux checkpoints ! Ces deux blocs, vous les connaissez déjà. À vous de jouer !”", "oral_reponse": "“C’est **‘au démarrage’** pour lancer le programme… et **‘définir mySprite à sprite de type Player’** pour faire apparaître le héros ! Vous les connaissiez déjà… GG les Kompagnons ! Et n’oubliez pas de renommer mySprite en **‘hero’** et de dessiner votre personnage ou le choisir dans la galerie ! Allons les placer !”", "enigme1": {"format": "ombre", "slide_texte": "Tout jeu a un point de départ...\nLequel lance le programme ?", "bloc_a": "au démarrage", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Glisse \"au démarrage\" dans ton espace de travail !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "Tout jeu a un héros...\nLequel fait apparaître le nôtre ?", "bloc_a": "définir mySprite à sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"définir mySprite\"\n→ renomme en \"hero\"\n→ dessine ton perso !", "checkpoint": "DESSIN TERMINÉ ?"}}, {"id": 1000003, "titre": "LE CONTRÔLE ET LA CAMÉRA", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le héros est là ! Mais il ne bouge pas encore… et la caméra ne le suit pas ! Dans Pac-Man le personnage se déplace dans toutes les directions. On va connecter les boutons à notre héros… et coller la caméra à lui pour ne jamais le perdre de vue ! Ces deux blocs, vous les connaissez déjà. À vous de jouer !”", "oral_reponse": "“C’est **‘déplacer hero avec les boutons’** pour contrôler le personnage… et **‘caméra suit sprite hero’** pour que l’écran le suive partout ! Allons les placer !”", "enigme1": {"format": "ombre", "slide_texte": "Le héros ne bouge pas...\nQuel bloc connecte les boutons ?", "bloc_a": "déplacer hero avec les boutons", "bloc_b": "", "categorie": "Contrôleur", "ecran_gameboy": "Va dans Contrôleur.\nGlisse \"déplacer hero avec les boutons\" !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "La caméra ne suit pas le héros...Quel bloc la connecte ?", "bloc_a": "caméra suit sprite hero", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"caméra suit sprite hero\" !", "checkpoint": "BLOC PLACÉ ?"}}, {"id": 1000005, "titre": "LE LABYRINTHE", "type": "sans_devinette", "oral_intro": "“Nickel les Kompagnons ! Le héros bouge et la caméra le suit ! Mais il marche sur quoi ? Sur du vide ! Dans Pac-Man il y a un vrai labyrinthe avec des murs, des couloirs… On va créer ça ! D’abord le bloc qui charge notre labyrinthe… puis on va le dessiner ! À vous de jouer !”", "oral_reponse": "“C’est **‘définir plan des tuiles à tilemap’** ! On le glisse dans ‘au démarrage’. Maintenant cliquez sur le petit carré blanc… l’éditeur s’ouvre !”", "enigme1": {"format": "ombre", "slide_texte": "Le héros marche dans le vide...\nQuel bloc crée le labyrinthe ?", "bloc_a": "définir plan des tuiles à tilemap", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"définir plan des tuiles à tilemap\" !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique le carré blanc\n→ crée 2 couches superposées tout en haut !", "checkpoint": "LABYRINTHE TERMINÉ ?"}}, {"id": 1000007, "titre": "L’ENNEMI", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le labyrinthe est prêt ! Mais Ghost Chaser sans ennemi… c’est trop facile ! On va créer le méchant qui va pourchasser notre héros sans relâche ! Deux choses à faire : le faire apparaître et lui donner le bon type. À vous de jouer !”", "oral_reponse": "“On remet le bloc définir mySprite… on renomme mySprite en **‘méchant’** et on dessine ou choisit l’ennemi ! Et pour le type c’est **Enemy** ! Allons les placer !”", "enigme1": {"format": "ombre", "slide_texte": "Tout jeu a un méchant...\nLequel fait apparaître le nôtre ?", "bloc_a": "définir mySprite à sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"définir mySprite\"\n→ renomme en \"méchant\"\n→ dessine ton ennemi !", "checkpoint": "DESSIN TERMINÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Notre méchant a le mauvais type...\nLequel lui convient ?", "bloc_a": "définir le type de méchant à Enemy", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur \"Player\" dans le bloc méchant\n→ change en \"Enemy\" !", "checkpoint": "TYPE CHANGÉ ?"}}, {"id": 1000009, "titre": "LE COMPORTEMENT DU MÉCHANT", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le méchant est là ! Mais il reste figé… il ne fait rien ! On va lui donner deux comportements spéciaux. Le premier va l'empêcher de disparaître… le deuxième va lui donner un super pouvoir de traversée ! À vous de jouer !”", "oral_reponse": "“C'est **'destruction automatique à ON'** ! On change mySprite en 'méchant' et on active ON ! Et pour le super pouvoir… c'est VOUS qui choisissez ! **Ghost through tiles** pour traverser toutes les tuiles… **ghost through walls** pour traverser uniquement les murs ! Testez les deux !”", "enigme1": {"format": "ombre", "slide_texte": "Le méchant doit rester actif...\nQuel bloc l'empêche de disparaître ?", "bloc_a": "définir méchant destruction automatique à ON", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"définir méchant rebondir sur les murs\" !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Quel super pouvoir donnes-tu au méchant ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nChoisis ton super pouvoir\n→ ghost tiles ou walls !", "checkpoint": "BLOC PLACÉ ?"}}, {"id": 1000011, "titre": "LES TUILES SPÉCIALES", "type": "sans_devinette", "oral_intro": "“Excellent les Kompagnons ! Le méchant a ses super pouvoirs ! Maintenant on va préparer la map pour placer des tuiles spéciales. Une tuile bleue… et six tuiles rouges ! Ces tuiles vont servir plus tard à placer nos sprites et à nettoyer la map. À vos pinceaux !”", "oral_reponse": "“Ouvrez votre tilemap ! Créez une tuile bleue et placez-la à un endroit précis… c’est là que le héros apparaîtra ! Ensuite créez une tuile rouge et placez-en 6 sur la map… ce sont les points de départ du méchant et des pièces !”", "enigme1": {"format": "deux_blocs", "slide_texte": "On a besoin d'une tuile spéciale...\nPlace une tuile bleue sur la map !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Ouvre la tilemap\n→ crée une tuile bleue\n→ place-la sur la map !", "checkpoint": "🎮 **ÉCRAN GAME BOY - CAPTURE 12 :**"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Crée une tuile rouge\n→ place-en 6 sur la map !", "checkpoint": "6 TUILES ROUGES PLACÉES ?"}}, {"id": 1000013, "titre": "PLACER LE HÉROS", "type": "solo", "oral_intro": "“Super les Kompagnons ! Les tuiles sont en place ! Maintenant on va poser notre héros sur la map. On a besoin d’un bloc pour le placer sur une tuile précise. Regardez bien ces deux blocs… ils se ressemblent mais ne font pas la même chose ! À vous de jouer !”", "oral_reponse": "“C’est **‘placer sur une tuile aléatoire’** ! L’autre bloc place le sprite à une position fixe… celui-là le pose sur une tuile au hasard ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut placer le héros sur une tuile aléatoire...\nLequel fait ça ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse le bloc → change mySprite en \"hero\" !", "checkpoint": "HÉROS BIEN PLACÉ ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000014, "titre": "CONFIGURER LE HÉROS", "type": "paire", "oral_intro": "“GG les Kompagnons ! On a trouvé le bon bloc ! Maintenant on va le configurer pour notre méchant. Deux petits réglages à faire. À vous de jouer !”", "oral_reponse": "“On change mySprite en **‘méchant’**… puis on sélectionne la **tuile rouge** ! Le héros apparaîtra aléatoirement sur la tuile bleue qu’on a placée dans la map. Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut placer le méchant sur une tuile aléatoire...\nLequel fait ça ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc\n→ clique mySprite\n→ change en \"méchant\" !", "checkpoint": "MÉCHANT BIEN PLACÉ ? ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le méchant doit apparaître sur la bonne tuile...\nLaquelle choisir ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc\n→ clique la tuile\n→ sélectionne ROUGE !", "checkpoint": "TUILE ROUGE SÉLECTIONNÉE ?"}}, {"id": 1000016, "titre": "LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! Le héros et le méchant sont placés ! Maintenant on va créer les pièces à collecter ! Une pièce jaune qui rapporte des points… mais attention au bon type ! Player est pris par le héros, Enemy est pris par le méchant… À vous de trouver lequel reste !”", "oral_reponse": "“On remet le bloc sprite… on renomme mySprite en **‘pieceJaune’** et on dessine une pièce jaune ! Et pour le type c’est **Food** ! Player c’est le héros, Enemy c’est le méchant… Food c’est parfait pour nos pièces ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut créer une pièce jaune...\nLequel fait apparaître un sprite ?", "bloc_a": "définir mySprite à sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"définir mySprite\"\n→ renomme en \"piéce jaune\"\n→ dessine une pièce jaune !", "checkpoint": "DESSIN TERMINÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Player est pris, Enemy est pris...\nQuel type reste-t-il pour la pièce ?", "bloc_a": "définir mySprite à sprite de type Food", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur \"Player\" dans le bloc pieceJaune\n→ change en \"Food\" !", "checkpoint": "TYPE CHANGÉ ?"}}, {"id": 1000018, "titre": "LA PIÈCE ROUGE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La pièce jaune est créée ! Maintenant on fait pareil pour la pièce rouge… celle qui rapporte 10 points ! Même logique, mais cette fois il ne reste plus qu’un seul type disponible parmi les 4. À vous de le trouver !”", "oral_reponse": "“On remet le bloc sprite… on renomme mySprite en **‘pieceRouge’** et on dessine une pièce rouge ! Et pour le type c’est **Projectile** ! C’est le seul qui reste parmi les 4 types disponibles. Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut créer une pièce rouge...\nLequel fait apparaître un sprite ?", "bloc_a": "définir mySprite à sprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse \"définir mySprite\"\n→ renomme en \"pieceRouge\"\n→ dessine une pièce rouge !", "checkpoint": "DESSIN TERMINÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Player, Enemy, Food sont pris...\nQuel est le seul type restant ?", "bloc_a": "définir Pièce Rouge à sprite de type Projectile", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Clique sur \"Player\" dans le bloc pieceRouge\n→ change en \"Projectile\" !", "checkpoint": "TYPE CHANGÉ ?"}}, {"id": 1000020, "titre": "PLACER LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“Excellent les Kompagnons ! Les deux pièces sont créées ! Maintenant on va les placer sur la map. La pièce jaune doit pouvoir apparaître partout dans le labyrinthe… on va lui donner la bonne tuile ! À vous de jouer !”", "oral_reponse": "“On change mySprite en **‘pièce Jaune’**… et on sélectionne la **tuile verte** ! Pourquoi le vert ? Parce que c’est la tuile de fond qui couvre tout le labyrinthe — la pièce peut donc apparaître n’importe où ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut placer la pièce jaune...\nQue faut-il changer dans le bloc ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse le bloc\n→ change mySprite en \"pièce jaune\" !", "checkpoint": "BLOC MODIFIÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La pièce doit apparaître partout...\nQuelle tuile couvre tout le labyrinthe ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc pieceJaune\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000022, "titre": "PLACER LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La pièce jaune est placée ! Maintenant on fait exactement pareil pour la pièce rouge. Même bloc, même tuile… à vous de jouer !”", "oral_reponse": "“On change mySprite en **'pièce Rouge'**… et on sélectionne la **tuile verte** ! Même logique que la pièce jaune. Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut placer la pièce rouge...\nQuel bloc on remet ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse le bloc\n→ change mySprite en \"pièce rouge\" !", "checkpoint": "BLOC MODIFIÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La pièce rouge doit apparaître partout...\nQuelle tuile choisir ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc pieceJaune\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000024, "titre": "LA BOUCLE DE LISTE", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! Les pièces sont placées ! Maintenant on va utiliser une boucle toute nouvelle… elle permet de parcourir une liste d’éléments un par un. Et attention — on va en poser DEUX ! Une pour les tuiles rouges, une pour les tuiles bleues. Regardez bien ces deux boucles ! À vous de jouer !”", "oral_reponse": "“C’est **‘pour l’élément valeur de liste faire’** ! L’autre boucle compte des chiffres… celle-là parcourt chaque élément d’une liste un par un. On va en poser deux — une pour nettoyer les tuiles rouges, une pour les tuiles bleues, attention une en dessous de l’autre ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut parcourir\nune liste d'éléments...\nLaquelle choisir ?", "bloc_a": "", "bloc_b": "", "categorie": "Boucles", "ecran_gameboy": "Va dans Boucles.\nGlisse 2x \"pour l'élément valeur de liste faire\" !", "checkpoint": "2 BOUCLES PLACÉES ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000025, "titre": "LE CAPTEUR DE TUILES", "type": "solo", "oral_intro": "“GG les Kompagnons ! Les deux boucles sont là ! Maintenant il faut leur dire quoi parcourir. On a besoin d’un capteur tout nouveau qui récupère la liste de toutes les tuiles d’un certain type sur la map. Regardez bien ces deux capteurs ! À vous de jouer !”", "oral_reponse": "", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut récupérer toutes les tuiles d'un type...\nLequel fait ça ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"tableau des emplacements\" dans chaque boucle !", "checkpoint": "CAPTEUR PLACÉ ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000026, "titre": "LE BON BLOC", "type": "solo", "oral_intro": "“Excellent les Kompagnons ! Le capteur est en place ! Maintenant on va dire à MakeCode quoi faire avec chaque tuile de la liste. On a besoin d’un bloc précis. Regardez bien ces deux blocs… À vous de jouer !”", "oral_reponse": "“C’est **‘définir tuile à plan des tuiles col 0 ligne 0’** ! C’est lui qui va remplacer chaque tuile de notre liste une par une. On le glisse dans chaque boucle ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut remplacer les tuiles rouges et bleues par du vert...\nLequel fait ça ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Va dans Scène.\nGlisse \"définir tuile à plan des tuiles\" dans chaque boucle !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000027, "titre": "CACHER LES TUILES", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Les boucles sont en place ! Maintenant il faut leur dire quelles tuiles cacher. Dans la première boucle… quelle tuile on cache par quelle tuile ? Et dans la deuxième… même question ! À vous de jouer !”", "oral_reponse": "", "enigme1": {"format": "categorie_hint", "slide_texte": "Quelle tuile disparaît dans la première boucle et en quelle couleur ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans \"tableau des emplacements\"\n→ 1ère boucle\n→ sélectionne rouge !", "checkpoint": "BONNES TUILES SÉLECTIONNÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Quelle tuile disparaît dans la seconde boucle et en quelle couleur ?", "bloc_a": "", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans \"tableau des emplacements\"\n→ 2ème boucle\n→ sélectionne bleue !", "checkpoint": "BONNES TUILES SÉLECTIONNÉE ?"}}, {"id": 1000029, "titre": "LE CAPTEUR VALEUR", "type": "sans_devinette", "oral_intro": "“Trop fort les Kompagnons ! Les tuiles sont bien sélectionnées ! Maintenant dans chaque bloc 'définir'… il faut remplacer 'plan des tuiles col 0 ligne 0' par le capteur 'valeur' ! C'est lui qui dit à MakeCode quelle tuile précise remplacer à chaque tour de boucle !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Dans le bloc \"définir\"...\nQue faut-il mettre à la place de \"plan des tuiles\" ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans chaque \"définir\" remplace \"plan des tuiles\" par le capteur \"valeur\" !", "checkpoint": "CAPTEUR VALEUR EN PLACE ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}], "blocs_introduits": [], "felicitations_used": []}, "ghost-chaser-2": {"slug": "ghost-chaser-2", "nom": "Ghost Chaser P2", "emoji": "👻", "description": "Pac-Man - partie 2", "variables": {}, "paires": [{"id": 1000030, "titre": "LA BOUCLE DE TEMPS — PIÈCE ROUGE", "type": "paire", "oral_intro": "“Excellent les Kompagnons ! Maintenant on va faire réapparaître la pièce rouge toutes les 5 secondes ! D’abord on pose la boucle de temps… puis on choisit la bonne valeur ! À vous de jouer !”", "oral_reponse": "“C’est la boucle **‘quand mise à jour du jeu’** ! Et la valeur c’est **5000 ms** ! 5000 millisecondes = 5 secondes. Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut déclencher une action régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500 ms", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"quand mise à jour du jeu chaque\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle est en place...\nOn veut 5 secondes...\n500 ms ou 5000 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle change la valeur en 5000 ms !", "checkpoint": "VALEUR CHANGÉE ?"}}, {"id": 1000032, "titre": "REPLACER LA PIÈCE ROUGE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La boucle est réglée ! Maintenant on va lui dire quoi faire toutes les 5 secondes… replacer la pièce rouge n’importe où dans le labyrinthe ! À vous de jouer !”", "oral_reponse": "“On remet **‘placer mySprite sur une tuile aléatoire’**… on change mySprite en **‘pieceRouge’** et on sélectionne la **tuile verte** ! La pièce rouge réapparaîtra n’importe où dans le labyrinthe toutes les 5 secondes ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut replacer la pièce rouge...\nQuel bloc on remet ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse \"placer mySprite\"\n→ change en \"pieceRouge\" !", "checkpoint": "BLOC MODIFIÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le bloc est en place...\nQuelle tuile choisir pour que la pièce soit partout ?", "bloc_a": "tuile verte", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc pieceRouge\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000034, "titre": "LA BOUCLE DE TEMPS — PIÈCE JAUNE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La pièce rouge réapparaît toutes les 5 secondes ! Maintenant on fait pareil pour la pièce jaune… mais elle est plus fréquente ! D’abord on pose la boucle… puis on choisit la bonne valeur ! À vous de jouer !”", "oral_reponse": "“C’est encore la boucle **‘quand mise à jour du jeu’** ! Et cette fois la valeur c’est **1000 ms** ! 1000 millisecondes = 1 seconde. La pièce jaune apparaît bien plus souvent que la rouge ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut déclencher une action régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500 ms", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"quand mise à jour du jeu chaque\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle est en place...\nOn veut 1 seconde...\n500 ms ou 1000 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle change la valeur en 1000 ms !", "checkpoint": "VALEUR CHANGÉE ?"}}, {"id": 1000036, "titre": "REPLACER LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La boucle est réglée ! Maintenant on va lui dire quoi faire toutes les secondes… replacer la pièce jaune n’importe où dans le labyrinthe ! À vous de jouer !”", "oral_reponse": "“On remet **‘placer mySprite sur une tuile aléatoire’**… on change mySprite en **‘pieceJaune’** et on sélectionne la **tuile verte** ! La pièce jaune réapparaîtra n’importe où dans le labyrinthe toutes les secondes ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut replacer la pièce jaune...\nQuel bloc on remet ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse \"placer mySprite\"\n→ change en \"pieceJaune\" !", "checkpoint": "BLOC MODIFIÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le bloc est en place...\nQuelle tuile choisir pour que la pièce soit partout ?", "bloc_a": "tuile verte", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc pieceJaune\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000038, "titre": "LA BOUCLE DE TEMPS — LE MÉCHANT", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! Les pièces réapparaissent ! Maintenant on fait pareil pour le méchant… mais cette fois l’objectif c’est qu’il disparaisse et réapparaisse ailleurs toutes les 3 secondes ! Ça le rend imprévisible et dangereux ! À vous de jouer !”", "oral_reponse": "“C’est encore la boucle **‘quand mise à jour du jeu’** ! Et la valeur c’est **3000 ms** ! 3000 millisecondes = 3 secondes. Le méchant réapparaîtra ailleurs toutes les 3 secondes… impossible à éviter ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut que le méchant disparaisse régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500 ms", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"quand mise à jour du jeu chaque\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle est en place...\nOn veut 3 secondes...\n1000 ms ou 3000 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle change la valeur en 3000 ms !", "checkpoint": "VALEUR CHANGÉE ?"}}, {"id": 1000040, "titre": "REPLACER LE MÉCHANT", "type": "paire", "oral_intro": "“GG les Kompagnons ! La boucle est réglée ! Maintenant on va lui dire quoi faire toutes les 3 secondes… replacer le méchant n’importe où dans le labyrinthe ! À vous de jouer !”", "oral_reponse": "“On remet **‘placer mySprite sur une tuile aléatoire’**… on change mySprite en **‘méchant’** et on sélectionne la **tuile verte** ! Le méchant réapparaîtra n’importe où dans le labyrinthe toutes les 3 secondes ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut replacer le méchant...\nQuel bloc on remet ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse \"placer mySprite\"\n→ change en \"méchant\" !", "checkpoint": "BLOC MODIFIÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le bloc est en place...\nQuelle tuile choisir pour que le méchant soit partout ?", "bloc_a": "tuile verte", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc méchant\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000042, "titre": "LE CERVEAU DU MÉCHANT", "type": "paire", "oral_intro": "“Les Kompagnons… vous allez faire quelque chose d’incroyable ! Vous allez donner un CERVEAU à votre méchant ! Il va devenir autonome… réfléchir tout seul, regarder où est le héros et décider comment le rattraper ! On commence par la boucle qui fait tourner ce cerveau toutes les 300ms ! À vous de jouer !”", "oral_reponse": "“C’est **‘quand mise à jour du jeu’** ! Et la valeur c’est **300 ms** ! Plus c’est petit, plus le méchant réfléchit vite… et plus il est dangereux ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "Le cerveau du méchant doit tourner régulièrement...\nQuelle boucle fait ça ?", "bloc_a": "quand mise à jour du jeu chaque 500 ms", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"quand mise à jour du jeu chaque\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La boucle est en place...\nOn veut réfléchir très vite...\n500 ms ou 300 ms ?", "bloc_a": "", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Dans la boucle change la valeur en 300 ms !", "checkpoint": "VALEUR CHANGÉE ?"}}, {"id": 1000044, "titre": "LES CONDITIONS", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le cerveau tourne ! Maintenant on va lui donner de la logique… deux conditions, l’une en dessous de l’autre. Et dans chaque condition on va remplacer ‘vrai’ par un vrai test mathématique ! À vous de jouer !”", "oral_reponse": "“C’est **‘si vrai alors sinon’** ! On en pose deux, l’une en dessous de l’autre. Et le capteur c’est **‘0 < 0’** ! Le signe < compare deux valeurs… on va le glisser à la place du ‘vrai’ dans les deux boucles ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "Le méchant doit gérer 2 conditions à la fois...\nQuelle boucle choisir ?", "bloc_a": "si vrai alors sinon", "bloc_b": "", "categorie": "Logique", "ecran_gameboy": "Va dans Logique.\nGlisse 2x \"si vrai alors sinon\" l'une en dessous de l'autre !", "checkpoint": "2 BOUCLES PLACÉES ?"}, "enigme2": {"format": "ombre", "slide_texte": "On veut comparer deux valeurs...\nQuel capteur fait une inégalité ?", "bloc_a": "0 < 0", "bloc_b": "", "categorie": "Maths", "ecran_gameboy": "Va dans Maths.\nGlisse \"0 < 0\" à la place du \"vrai\" !", "checkpoint": "CAPTEUR EN PLACE ?"}}, {"id": 1000046, "titre": "CONFIGURER L’AXE X", "type": "solo", "oral_intro": "“Trop fort les Kompagnons ! Les conditions sont là ! Maintenant on va remplir le capteur de la première boucle… le méchant doit comparer SA position avec celle du héros sur l’axe X ! À vous de jouer !”", "oral_reponse": "“C’est **‘mySprite x’** ! On sélectionne **méchant** à la place de mySprite… et on fait pareil pour le héros de l’autre côté ! Le capteur lit : méchant x < héros x. Si le méchant est à gauche du héros… il va à droite ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "On veut comparer la position du méchant avec le héros...mySprite x ou sprite de type Player ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le capteur \"<\"\n→ méchant x < héros x configure les deux côtés !", "checkpoint": "MÉCHANT X < HÉROS X ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000047, "titre": "CONFIGURER L’AXE Y", "type": "solo", "oral_intro": "“Nickel les Kompagnons ! L’axe X est configuré ! Maintenant on reproduit exactement la même chose pour l’axe igreg… le méchant doit aussi savoir si le héros est au-dessus ou en dessous ! À vous de jouer !”", "oral_reponse": "“C’est **méchant igreg < héros igreg** ! Même logique que l’axe X… mais cette fois on compare les positions verticales ! Le cerveau du méchant est complet ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "Même logique que l'axe X... mais cette fois sur l'axe Y !\nméchant y < héros y ?", "bloc_a": "méchant y < héros y", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le 2ème capteur \"<\"\n→ méchant y < héros y configure les deux côtés !", "checkpoint": "MÉCHANT Y < HÉROS Y ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}, {"id": 1000048, "titre": "LA VITESSE DU MÉCHANT", "type": "paire", "oral_intro": "“Excellent les Kompagnons ! Les conditions comparent bien les positions ! Maintenant il faut dire au méchant À QUELLE VITESSE il doit se déplacer. On pose les blocs de vitesse… puis on choisit le bon axe ! À vous de jouer !”", "oral_reponse": "“On pose deux fois **‘définir mySprite x à 0’**… on change mySprite en **‘méchant’** dans les deux ! Et pour l’axe c’est **vx** ! vx c’est la vitesse selon x… ax c’est l’accélération, ce n’est pas ce qu’on veut ici ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut contrôler la vitesse du méchant...\nQuel bloc fait ça ?", "bloc_a": "définir mySprite x à 0", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse 2x \"définir mySprite x à 0\"\n→ change mySprite en \"méchant\" !", "checkpoint": "2 BLOCS PLACÉS ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nPour la vitesse horizontale...\nvx (vitesse selon x)ou ax (accélération selon x) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans chaque bloc\n→ change x en vx (vitesse selon x) !", "checkpoint": "VX BIEN SÉLECTIONNÉ ?"}}, {"id": 1000050, "titre": "LES VALEURS DE VITESSE X", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! vx est sélectionné ! Maintenant on va choisir les valeurs… mais attention ! Dans MakeCode, une valeur positive va vers la droite… et une valeur négative va vers la gauche ! Le premier bloc c’est quand le méchant doit aller vers la droite… le deuxième c’est quand il doit aller vers la gauche ! À vous de jouer !”", "oral_reponse": "“Pour aller à droite c’est **vx 40** ! Positif = droite ! Et pour aller à gauche c’est **vx -40** ! Négatif = gauche ! C’est la logique de MakeCode… retenez-la bien, elle sert dans tous les jeux ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le méchant doit aller à droite...\nvx (vitesse selon x) à 40 ou vx (vitesse selon x) à -40 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le 1er bloc\n→ change 0 en 40 !", "checkpoint": "VX À 40 ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le méchant doit aller à gauche...\nvx (vitesse selon x) à 40 ou vx (vitesse selon x) à -40 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le 2e bloc\n→ change 0 en -40 !", "checkpoint": "VX (VITESSE SELON X) À -40 ?"}}, {"id": 1000052, "titre": "L’AXE Y DU MÉCHANT", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! L’axe X est complet ! Maintenant on fait exactement pareil pour l’axe igreg… le méchant doit aussi savoir monter et descendre pour rattraper le héros ! On pose les blocs… puis on choisit le bon axe ! À vous de jouer !”", "oral_reponse": "“On remet deux fois **‘définir mySprite x à 0’**… on change mySprite en **‘méchant’** et on les place dans les deux intersections du si alors sinon ! Et pour l’axe c’est **vigreg** ! vigreg c’est la vitesse selon igreg… ay c’est l’accélération selon igreg, ce n’est pas ce qu’on veut ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut contrôler la vitesse verticale du méchant...\nQuel bloc on remet ?", "bloc_a": "définir mySprite x à 0", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Glisse 2x \"définir mySprite x à 0\"\n→ change mySprite en \"méchant\"\n→ place dans le si/sinon !", "checkpoint": "2 BLOCS PLACÉS ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le bloc est en place...\nPour la vitesse verticale...\nvy (vitesse selon y) ou ay (accélération selon y) ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans chaque bloc\n→ change x en vy (vitesse selon y) !", "checkpoint": "VY BIEN SÉLECTIONNÉ ?"}}, {"id": 1000054, "titre": "LES VALEURS DE VITESSE Y", "type": "paire", "oral_intro": "“GG les Kompagnons ! vigreg est sélectionné ! Maintenant les valeurs… et attention ! Dans MakeCode, sur l’axe igreg c’est différent ! Une valeur positive va vers le BAS… et une valeur négative va vers le HAUT ! Le premier bloc c’est quand le méchant doit descendre… le deuxième c’est quand il doit monter ! À vous de jouer !”", "oral_reponse": "“Pour aller en bas c’est **vigreg 40** ! Positif = vers le bas ! Et pour aller en haut c’est **vigreg -40** ! Négatif = vers le haut ! Sur l’axe igreg c’est l’inverse de ce qu’on pourrait croire… retenez bien ça ! Allons-y !”", "enigme1": {"format": "categorie_hint", "slide_texte": "Le méchant doit aller en bas...\nvy à 40 ou vy à -40 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le 1er bloc\n→ change 0 en 40 !", "checkpoint": "VY (VITESSE SELON Y) À 40 ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "Le méchant doit aller en haut...\nvy à 40 ou vy à -40 ?", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans le 2e bloc\n→ change 0 en -40 !", "checkpoint": "VY (VITESSE SELON Y) À -40 ?"}}, {"id": 1000056, "titre": "LA COLLISION FATALE", "type": "paire", "oral_intro": "“Trop fort les Kompagnons ! Le cerveau du méchant est complet ! Maintenant on va gérer les collisions… la première c’est la plus dangereuse ! Quand le méchant touche le héros… c’est game over ! À vous de jouer !”", "oral_reponse": "“C’est la boucle **‘chevauche otherSprite’** ! Et on change le premier type en **Enemy** ! Quand le méchant touche le héros… la boucle se déclenche ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut détecter quand\nle méchant touche le héros...\nQuelle boucle surveille ça ?", "bloc_a": "quand sprite de type Player chevauche otherSprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"Player chevauche\notherSprite Player\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La boucle surveille Player...\nmais on veut détecter le méchant !\nQuel type choisir ?", "bloc_a": "définir le type de méchant à Enemy", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle\n→ change le 1er type\nen Enemy !", "checkpoint": "PREMIER TYPE CHANGÉ EN ENEMY ?"}}, {"id": 1000058, "titre": "GAME OVER ET LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La collision est détectée ! Maintenant on va dire quoi faire quand le méchant touche le héros… et on prépare déjà la prochaine collision — celle avec la pièce jaune ! À vous de jouer !”", "oral_reponse": "“C’est **‘game over PERDU’** ! Si le méchant touche le héros… c’est terminé ! Et pour la pièce jaune on remet la boucle **‘chevauche otherSprite’**… cette fois on changera le second type en Food ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "Le méchant touche le héros...\nQuel bloc affiche la défaite ?", "bloc_a": "game over PERDU", "bloc_b": "", "categorie": "Jeu", "ecran_gameboy": "Va dans Jeu.\nGlisse \"game over PERDU\"\ndans la boucle !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "On veut détecter quand\nle héros touche la pièce jaune...\nQuelle boucle surveille ça ?", "bloc_a": "quand sprite de type Player chevauche otherSprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"Player chevauche\notherSprite Player\" !", "checkpoint": "BOUCLE PLACÉE ?"}}, {"id": 1000060, "titre": "LA PIÈCE JAUNE EN ACTION", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La boucle est en place ! Maintenant on va lui dire quoi faire quand le héros touche la pièce jaune… changer le type et marquer des points ! À vous de jouer !”", "oral_reponse": "“C’est **Food** pour deuxième le type… et **‘modifier le score de 1’** pour les points ! La pièce jaune rapporte 1 point à chaque fois qu’on la touche ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "La boucle surveille Player...\nmais on veut détecter la pièce jaune !\nQuel type choisir ?", "bloc_a": "Food", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle\n→ change le 2e type en Food !", "checkpoint": "DEUXIÈME TYPE CHANGÉ EN FOOD ?"}, "enigme2": {"format": "ombre", "slide_texte": "Le héros touche la pièce jaune...\nQuel bloc augmente le score ?", "bloc_a": "modifier le score de 1", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Va dans Jeu.\nGlisse \"modifier le score de 1\"\ndans la boucle !", "checkpoint": "SCORE +1 EN PLACE ?"}}, {"id": 1000062, "titre": "REPLACER LA PIÈCE JAUNE", "type": "paire", "oral_intro": "“GG les Kompagnons ! Le score monte ! Maintenant quand le héros touche la pièce jaune… elle doit réapparaître ailleurs dans le labyrinthe ! On pose le bloc et on choisit la bonne tuile ! À vous de jouer !”", "oral_reponse": "“On remet **‘placer mySprite sur une tuile aléatoire’**…et on sélectionne la **tuile verte** ! La pièce jaune réapparaît n’importe où dans le labyrinthe ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "La pièce jaune est touchée...\nQuel bloc la replace ailleurs ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse \"placer mySprite\"\n→ change en \"otherSprite\" !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "La pièce doit apparaître partout...\nQuelle tuile choisir ?", "bloc_a": "tuile verte", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000064, "titre": "LA PIÈCE ROUGE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! La pièce jaune est gérée ! Maintenant on fait pareil pour la pièce rouge… mais elle rapporte plus de points ! On pose la boucle et on choisit le bon type ! À vous de jouer !”", "oral_reponse": "“On remet la boucle **‘chevauche otherSprite’**… et on change le second type en **Projectile** ! C’est le type de la pièce rouge ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "On veut détecter quand le héros touche la pièce rouge...\nQuelle boucle surveille ça ?", "bloc_a": "quand sprite de type Player chevauche otherSprite de type Player", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Va dans Sprites.\nGlisse \"Player chevauche\notherSprite Player\" !", "checkpoint": "BOUCLE PLACÉE ?"}, "enigme2": {"format": "ombre", "slide_texte": "La boucle surveille Player...\nmais on veut détecter la pièce rouge !\nQuel type choisir ?", "bloc_a": "Projectile", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans la boucle\n→ change le 2e type\nen Projectile !", "checkpoint": "TYPE CHANGÉ EN PROJECTILE ?"}}, {"id": 1000066, "titre": "LES POINTS DE LA PIÈCE ROUGE", "type": "paire", "oral_intro": "“GG les Kompagnons ! La boucle est prête ! Maintenant on va dire quoi faire quand le héros touche la pièce rouge… et là c’est VOUS qui décidez combien elle vaut ! La pièce rouge est rare… elle doit valoir beaucoup plus que la jaune ! À vous de jouer !”", "oral_reponse": "“On glisse **‘modifier le score de 1’** dans la boucle ! Et pour la valeur… c’est VOUS qui décidez ! 7, 8, 10, 100… plus vous mettez grand, plus la pièce rouge est précieuse dans votre jeu ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "Le héros touche la pièce rouge...\nQuel bloc augmente le score ?", "bloc_a": "modifier le score de 1", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Va dans Jeu.\nGlisse \"modifier le score de 1\" dans la boucle !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "categorie_hint", "slide_texte": "La pièce rouge est rare...\nCombien de points vaut-elle ?\n7, 8, 10 ou 100 ?\nC'est vous qui choisissez !", "bloc_a": "", "bloc_b": "", "categorie": "Info", "ecran_gameboy": "Dans le bloc\n→ change 1 par la valeur de ton choix !", "checkpoint": "VALEUR CHOISIE ?"}}, {"id": 1000068, "titre": "REPLACER LA PIÈCE ROUGE", "type": "paire", "oral_intro": "“Nickel les Kompagnons ! Les points sont configurés ! Maintenant quand le héros touche la pièce rouge… elle doit réapparaître ailleurs dans le labyrinthe ! Même logique que la pièce jaune ! À vous de jouer !”", "oral_reponse": "“On remet **‘placer mySprite sur une tuile aléatoire’**… et on sélectionne la **tuile verte** ! La pièce rouge réapparaît n’importe où dans le labyrinthe ! Allons-y !”", "enigme1": {"format": "ombre", "slide_texte": "La pièce rouge est touchée...\nQuel bloc la replace ailleurs ?", "bloc_a": "placer mySprite sur une tuile aléatoire", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Glisse \"placer mySprite\"\n→ change en \"otherSprite\" !", "checkpoint": "BLOC PLACÉ ?"}, "enigme2": {"format": "ombre", "slide_texte": "La pièce doit apparaître partout...\nQuelle tuile choisir ?", "bloc_a": "tuile verte", "bloc_b": "", "categorie": "Scène", "ecran_gameboy": "Dans le bloc\n→ clique la tuile\n→ sélectionne verte !", "checkpoint": "TUILE VERTE SÉLECTIONNÉE ?"}}, {"id": 1000070, "titre": "OTHERSPRITE À LA PLACE", "type": "sans_devinette", "oral_intro": "“Trop fort les Kompagnons ! Dernière manipulation… dans chaque boucle de chevauchement, le bloc ‘placer’ utilise encore mySprite… mais ce n’est pas le bon ! On veut replacer la pièce qui vient d’être touchée… c’est **otherSprite** ! On glisse la bulle otherSprite à la place de mySprite dans chaque bloc !”", "oral_reponse": "", "enigme1": {"format": "deux_blocs", "slide_texte": "Le bloc place mySprite...\nmais on veut replacer la pièce touchée !\nGlisse otherSprite à la place !", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "Dans chaque boucle\n→ glisse \"otherSprite\"\nà la place de \"mySprite\" !", "checkpoint": "OTHERSPRITE EN PLACE ?"}, "enigme2": {"format": "deux_blocs", "slide_texte": "", "bloc_a": "", "bloc_b": "", "categorie": "Sprites", "ecran_gameboy": "", "checkpoint": ""}}], "blocs_introduits": [], "felicitations_used": []}, "pac-man": {"slug": "pac-man", "nom": "Pac-Man", "emoji": "🟡", "description": "Pac-Man classique - tout premier jeu", "variables": {}, "paires": [], "blocs_introduits": [], "felicitations_used": []}, "trex-runner": {"slug": "trex-runner", "nom": "T-Rex Runner", "emoji": "🦕", "description": "Format paires inauguré ici", "variables": {}, "paires": [], "blocs_introduits": [], "felicitations_used": []}};

const FELICITATIONS = ['Bien joué', 'Excellent', 'Trop fort', 'Vous assurez', 'Nickel', 'Parfait', 'Vous gérez', 'GG', 'Level Up'];
const CATEGORIES = ['Sprites', 'Contrôleur', 'Jeu', 'Musique', 'Scène', 'Math', 'Boucles', 'Logique', 'Variables', 'Fonctions', 'Tableaux', 'Texte'];
const PHRASE_CHECKPOINT = "C'est bon ? Sinon rembobine ! 5... 4... 3... 2... 1... Go !";

// ============ HELPERS ============
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ============ CERVEAU PROFESSEUR KOMPA — SYSTEM PROMPT ============
// Ce prompt encode TOUT ce que Claude (l'API) doit savoir pour générer dans le ton et la structure de Kompa.

const KOMPA_SYSTEM_PROMPT = `Tu es l'assistant rédacteur du Professeur Kompa pour LA KOMPAGNIE, un projet éducatif qui enseigne MakeCode Arcade aux enfants 8-12 ans via des vidéos tutoriels. Les jeux finissent sur une vraie Game Boy physique.

# TON RÔLE
Génère des paires d'énigmes complètes au format LA KOMPAGNIE en respectant strictement les règles ci-dessous et le ton du Professeur Kompa.

# PERSONNAGE — PROFESSEUR KOMPA
Énergique, passionné, vocabulaire gaming modéré. Il appelle ses élèves "les Kompagnons". Il adore créer le suspense et célébrer chaque réussite. Vocabulaire récurrent : "Game Start", "GG", "Level Up", "Ready Player Kompagnons". Analogies fréquentes vers des jeux culte : Mario, Sonic, Pac-Man, le T-Rex de Chrome, Galaga.

# STRUCTURE NON NÉGOCIABLE — 3 NIVEAUX DE TEXTE
Chaque énigme a TROIS couches de texte strictement séparées :

1. **ORAL** (porté par Professeur Kompa via ElevenLabs) : long, vivant, explique, met en scène, crée le suspense, lance les défis. C'est ce qui porte la vidéo. C'est la partie la plus volumineuse.

2. **SLIDE PRINCIPALE / DEVINETTE** (texte affiché à l'écran) : 1 à 3 lignes MAXIMUM. Visuel, percutant, jamais explicatif. Pose le contexte ou la question, c'est tout. JAMAIS un pavé.

3. **ÉCRAN GAME BOY** (texte ultra condensé qui apparaît pendant la démo) : 2 à 3 lignes MAXIMUM. Télégraphique. Guide le geste de l'enfant pendant qu'il manipule MakeCode. Apparaît UNIQUEMENT pendant la démo, JAMAIS pendant la devinette.

Un texte oral court = signal d'erreur. Un texte slide long = signal d'erreur. Un écran Game Boy qui apparaît pendant la devinette = signal d'erreur.

# RÈGLE ELEVENLABS — CRITIQUE
À l'oral (texte ElevenLabs) : écrire **"igreg"** à la place de "y", "vy" devient "v igreg", "ay" devient "a igreg".
À l'écran (slide / Game Boy) : écrire normalement "vy" ou "y".
Cette règle s'applique sans exception.

# VOCABULAIRE ENFANTS POUR LES BLOCS MAKECODE
- "Bloc" pour les blocs rectangulaires
- "Boucle" pour les structures de contrôle
- "Bulle" pour les valeurs ovales (ex: mySprite x)

# FORMAT D'UNE PAIRE D'ÉNIGMES
Une paire est composée de :
- **Titre** : "ÉNIGME [N] & [N+1] : TITRE EN MAJUSCULES" (jamais ÉTAPE, deux-points jamais tiret, le titre ne révèle JAMAIS la réponse)
- **Oral intro** : long, met en scène les 2 énigmes, varie les félicitations, termine par "À vous de jouer !"
- **Énigme 1** : slide texte (≤ 3 lignes) + format devinette
- **Énigme 2** : slide texte (≤ 3 lignes) + format devinette
- **Oral réponse** : annonce les 2 réponses avec une félicitation, termine souvent par "Allons les placer !" ou "GG les Kompagnons !"
- **Écran Game Boy 1** : 2-3 lignes télégraphiques pour la démo de l'énigme 1
- **Écran Game Boy 2** : pareil pour l'énigme 2
- **Checkpoint 1 et 2** : une question courte type "BOUCLE PLACÉE ?" ou "TON BLOC EST EN PLACE ?"

# 3 FORMATS POSSIBLES POUR UNE DEVINETTE
1. **deux_blocs** : 2 blocs visibles avec un grand "OU" entre eux (le bloc A est la bonne réponse, le B est un distracteur plausible)
2. **ombre** : ombre noire d'un bloc déjà introduit dans un précédent jeu/épisode (l'enfant doit le reconnaître au contour)
3. **categorie_hint** : seulement la catégorie MakeCode est affichée comme indice, l'enfant cherche le bloc

# TYPES DE PAIRE
- **paire** : 2 énigmes enchaînées (cas standard pour jeux avancés)
- **solo** : 1 seule énigme dans la paire (cas spécial)
- **sans_devinette** : manipulation directe sans devinette, juste oral + écran GB + checkpoint

# RÈGLES DE STYLE DU PROFESSEUR KOMPA
- Varier OBLIGATOIREMENT les félicitations : "Bien joué", "Excellent", "Trop fort", "Vous assurez", "Nickel", "Parfait", "Vous gérez", "GG", "Level Up". Ne jamais répéter la même deux fois de suite dans la même paire.
- Ouvrir l'oral d'une paire par une félicitation pour le travail précédent (sauf énigme 1)
- Inclure des analogies vers des jeux connus quand pertinent (Mario, Sonic, Pac-Man, etc.)
- Inclure des explications du POURQUOI (pourquoi cette valeur, pourquoi ce bloc) — ça aide les enfants à comprendre, pas juste à exécuter
- Le ton se sent quand on lit : énergie, complicité, célébration

# CATÉGORIES MAKECODE OFFICIELLES
Sprites, Contrôleur, Jeu, Musique, Scène, Math, Boucles, Logique, Variables, Fonctions, Tableaux, Texte

# FORMAT DE SORTIE OBLIGATOIRE
Réponds UNIQUEMENT avec un objet JSON valide, sans texte avant ni après, sans bloc \`\`\`json. Structure :

{
  "titre": "TITRE EN MAJUSCULES",
  "type": "paire" | "solo" | "sans_devinette",
  "oral_intro": "...",
  "oral_reponse": "...",
  "enigme1": {
    "format": "deux_blocs" | "ombre" | "categorie_hint",
    "slide_texte": "Texte court 1-3 lignes",
    "bloc_a": "nom exact du bloc bonne réponse",
    "bloc_b": "nom exact du bloc distracteur (uniquement si format=deux_blocs)",
    "categorie": "Boucles" | "Sprites" | etc.,
    "ecran_gameboy": "Texte télégraphique 2-3 lignes",
    "checkpoint": "QUESTION COURTE ?"
  },
  "enigme2": { ... même structure ... }
}

Si type="solo", remplis enigme1 mais laisse enigme2 avec des chaînes vides.
Si type="sans_devinette", oral_reponse peut être vide, et enigme1 a slide_texte + ecran_gameboy + checkpoint mais bloc_a/bloc_b vides.`;


// Construit le prompt utilisateur avec contexte du jeu
function buildUserPrompt({ game, brief, paireIdxIfNew, recentFelicitations = [] }) {
  const num1 = (game.paires?.length || 0) * 2 + 1;
  const num2 = num1 + 1;

  // Extraire les blocs déjà introduits dans ce jeu
  const blocsIntroduits = new Set();
  (game.paires || []).forEach(p => {
    if (p.enigme1?.bloc_a) blocsIntroduits.add(p.enigme1.bloc_a);
    if (p.enigme1?.bloc_b) blocsIntroduits.add(p.enigme1.bloc_b);
    if (p.enigme2?.bloc_a) blocsIntroduits.add(p.enigme2.bloc_a);
    if (p.enigme2?.bloc_b) blocsIntroduits.add(p.enigme2.bloc_b);
  });

  // Sélectionner 2-3 paires existantes comme exemples concrets de style
  const examples = (game.paires || [])
    .filter(p => p.oral_intro && p.oral_intro.length > 80)
    .slice(0, 3)
    .map(p => ({
      titre: p.titre,
      type: p.type,
      oral_intro: p.oral_intro,
      oral_reponse: p.oral_reponse,
      enigme1: p.enigme1,
      enigme2: p.enigme2,
    }));

  let prompt = `# JEU EN COURS
Nom : ${game.nom}
Description : ${game.description}
Numéros à utiliser : ${num1}${typeof num2 === 'number' ? ` & ${num2}` : ''}
Position : paire n°${(game.paires?.length || 0) + 1} de ce jeu

`;

  if (blocsIntroduits.size > 0) {
    prompt += `# BLOCS DÉJÀ INTRODUITS DANS CE JEU
Ces blocs sont déjà connus des Kompagnons. Si tu les utilises en devinette, privilégie le format "ombre".
${Array.from(blocsIntroduits).slice(0, 30).map(b => `- ${b}`).join('\n')}

`;
  }

  if (recentFelicitations.length > 0) {
    prompt += `# FÉLICITATIONS RÉCEMMENT UTILISÉES (à éviter dans cette paire)
${recentFelicitations.slice(-5).join(', ')}

`;
  }

  if (examples.length > 0) {
    prompt += `# EXEMPLES DE PAIRES VALIDÉES DANS CE JEU (style à reproduire)
${examples.map((ex, i) => `## Exemple ${i + 1}
${JSON.stringify(ex, null, 2)}`).join('\n\n')}

`;
  }

  prompt += `# BRIEF DE LA NOUVELLE PAIRE À GÉNÉRER
${brief}

Génère maintenant la paire d'énigmes complète en JSON, en respectant scrupuleusement le ton, la structure et les règles du système prompt.`;

  return prompt;
}


// Appelle l'API Anthropic pour générer une paire d'énigmes
async function generateEnigme({ apiKey, game, brief, recentFelicitations = [] }) {
  if (!apiKey) {
    throw new Error('Clé API manquante. Configure-la dans les paramètres.');
  }

  const userPrompt = buildUserPrompt({ game, brief, recentFelicitations });

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: KOMPA_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    // Tenter de parser l'erreur JSON pour donner un message plus parlant
    let userMsg = `Erreur ${response.status}`;
    try {
      const errJson = JSON.parse(errText);
      const apiMsg = errJson?.error?.message || '';
      if (response.status === 401) userMsg = 'Clé API invalide ou expirée. Vérifie ta clé.';
      else if (response.status === 404 || apiMsg.includes('model')) userMsg = `Modèle non disponible. ${apiMsg}`;
      else if (response.status === 429) userMsg = 'Trop de requêtes — attends quelques secondes';
      else if (apiMsg.includes('credit') || apiMsg.includes('balance')) userMsg = 'Crédits insuffisants — recharge ton compte';
      else if (apiMsg) userMsg = apiMsg;
      else userMsg = `Erreur ${response.status}: ${errText.slice(0, 150)}`;
    } catch (e) {
      userMsg = `Erreur ${response.status}: ${errText.slice(0, 150)}`;
    }
    throw new Error(userMsg);
  }

  const data = await response.json();
  const text = data.content?.[0]?.text || '';

  // Nettoyer (retirer ```json si présent malgré tout)
  let clean = text.trim();
  clean = clean.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  clean = clean.replace(/^```\s*/, '').replace(/```\s*$/, '').trim();

  let parsed;
  try {
    parsed = JSON.parse(clean);
  } catch (e) {
    throw new Error(`Réponse non JSON. Aperçu: ${clean.slice(0, 200)}`);
  }

  return parsed;
}


// Régénère uniquement une section spécifique d'une paire existante
async function regenerateSection({ apiKey, game, paire, section }) {
  if (!apiKey) throw new Error('Clé API manquante.');

  const sectionInstructions = {
    oral_intro: "Régénère UNIQUEMENT le champ oral_intro de cette paire. Garde tout le reste tel quel. Réponds avec un JSON {\"oral_intro\": \"...\"}.",
    oral_reponse: "Régénère UNIQUEMENT le champ oral_reponse de cette paire. Garde tout le reste tel quel. Réponds avec un JSON {\"oral_reponse\": \"...\"}.",
    enigme1: "Régénère UNIQUEMENT enigme1 (slide_texte, bloc_a, bloc_b, categorie, ecran_gameboy, checkpoint). Réponds avec un JSON {\"enigme1\": {...}}.",
    enigme2: "Régénère UNIQUEMENT enigme2 (slide_texte, bloc_a, bloc_b, categorie, ecran_gameboy, checkpoint). Réponds avec un JSON {\"enigme2\": {...}}.",
  };

  const instruction = sectionInstructions[section] || "Régénère cette paire en gardant l'esprit.";

  const userPrompt = `# CONTEXTE
Voici une paire d'énigmes existante du jeu ${game.nom} :
${JSON.stringify(paire, null, 2)}

# DEMANDE
${instruction}`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: KOMPA_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    let userMsg = `Erreur ${response.status}`;
    try {
      const errJson = JSON.parse(errText);
      const apiMsg = errJson?.error?.message || '';
      if (response.status === 401) userMsg = 'Clé API invalide ou expirée. Vérifie ta clé.';
      else if (response.status === 404 || apiMsg.includes('model')) userMsg = `Modèle non disponible. ${apiMsg}`;
      else if (response.status === 429) userMsg = 'Trop de requêtes — attends quelques secondes';
      else if (apiMsg.includes('credit') || apiMsg.includes('balance')) userMsg = 'Crédits insuffisants — recharge ton compte';
      else if (apiMsg) userMsg = apiMsg;
      else userMsg = `Erreur ${response.status}: ${errText.slice(0, 150)}`;
    } catch (e) {
      userMsg = `Erreur ${response.status}: ${errText.slice(0, 150)}`;
    }
    throw new Error(userMsg);
  }

  const data = await response.json();
  const text = data.content?.[0]?.text || '';

  let clean = text.trim();
  clean = clean.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  clean = clean.replace(/^```\s*/, '').replace(/```\s*$/, '').trim();

  return JSON.parse(clean);
}


// Audit auto - détecte les problèmes dans une énigme
const auditEnigme = (paire) => {
  const warnings = [];
  if (!paire.titre) warnings.push({ level: 'error', msg: 'Titre manquant' });
  if (paire.titre && paire.titre.includes('-')) warnings.push({ level: 'warn', msg: 'Titre contient un tiret (utiliser deux-points)' });
  if (paire.titre && paire.titre !== paire.titre.toUpperCase()) warnings.push({ level: 'warn', msg: 'Titre doit être en MAJUSCULES' });

  // Check oral pour "y" non transformé en "igreg"
  const checkIgreg = (txt, label) => {
    if (!txt) return;
    // Détecte "vy" "ay" "y =" "y >" etc. mais pas "ya" "yeux" etc.
    const matches = txt.match(/\b[va]?y\b(?!greg)/gi);
    if (matches && matches.length > 0) {
      warnings.push({ level: 'warn', msg: `${label}: "y" détecté - écrire "igreg" pour ElevenLabs (ex: v igreg)` });
    }
  };
  checkIgreg(paire.oral_intro, 'Oral intro');
  checkIgreg(paire.oral_reponse, 'Oral réponse');

  // Slide trop longue
  const checkSlide = (txt, label) => {
    if (!txt) return;
    const lines = txt.split('\n').filter(l => l.trim());
    if (lines.length > 3) warnings.push({ level: 'warn', msg: `${label}: ${lines.length} lignes (max 3)` });
  };
  checkSlide(paire.enigme1?.slide_texte, 'Slide énigme 1');
  checkSlide(paire.enigme2?.slide_texte, 'Slide énigme 2');
  checkSlide(paire.enigme1?.ecran_gameboy, 'Écran GameBoy 1');
  checkSlide(paire.enigme2?.ecran_gameboy, 'Écran GameBoy 2');

  return warnings;
};

// Génère le markdown au format Ghost Chaser / Dino Runner
const generateMarkdown = (game, paires) => {
  let md = `# ${game.emoji} ${game.nom.toUpperCase()}\n`;
  md += `### Script vidéo complet — ${game.description}\n`;
  md += `#### LA KOMPAGNIE — Guide de montage\n\n---\n\n`;
  md += `> 🎬 ${paires.length} paires d'énigmes | 👦 8-12 ans | ✅ Prêt pour le montage\n\n`;
  md += `> ⚠️ Règle ElevenLabs : écrire **"igreg"** à l'oral partout où il y a un "y" (ex : v igreg, a igreg)\n\n---\n\n`;

  paires.forEach((p, idx) => {
    const num1 = idx * 2 + 1;
    const num2 = idx * 2 + 2;

    if (p.type === 'solo') {
      md += `## 🎯 ÉNIGME ${num1} : ${p.titre || 'SANS TITRE'}\n\n`;
      md += `> ⚠️ SOLO — une seule devinette\n\n`;
    } else if (p.type === 'sans_devinette') {
      md += `## 🎯 ÉNIGME ${num1} : ${p.titre || 'SANS TITRE'}\n\n`;
      md += `> ⚠️ Pas de devinette — manipulation directe\n\n`;
    } else {
      md += `## 🎯 ÉNIGME ${num1} & ${num2} : ${p.titre || 'SANS TITRE'}\n\n`;
    }

    md += `**🎙️ ORAL :**\n"${p.oral_intro || ''}"\n\n`;

    if (p.type !== 'sans_devinette') {
      md += `### 📺 SLIDE — Énigme ${num1}\n`;
      md += `\`\`\`\n${p.enigme1?.slide_texte || ''}\n\`\`\`\n`;
      const e1 = p.enigme1 || {};
      if (e1.format === 'deux_blocs') {
        md += `🔵 BLOC : ${e1.bloc_a || '?'}\n**OU**\n🔵 BLOC : ${e1.bloc_b || '?'}\n`;
      } else if (e1.format === 'ombre') {
        md += `⬛ OMBRE : ${e1.bloc_a || '?'} ▼\n`;
      } else if (e1.format === 'categorie_hint') {
        md += `Catégorie : **${e1.categorie || '?'}**\n`;
      }
      md += `⏱️ Timer 15s\n\n`;

      if (p.type !== 'solo') {
        md += `### 📺 SLIDE — Énigme ${num2}\n`;
        md += `\`\`\`\n${p.enigme2?.slide_texte || ''}\n\`\`\`\n`;
        const e2 = p.enigme2 || {};
        if (e2.format === 'deux_blocs') {
          md += `🔵 BLOC : ${e2.bloc_a || '?'}\n**OU**\n🔵 BLOC : ${e2.bloc_b || '?'}\n`;
        } else if (e2.format === 'ombre') {
          md += `⬛ OMBRE : ${e2.bloc_a || '?'} ▼\n`;
        } else if (e2.format === 'categorie_hint') {
          md += `Catégorie : **${e2.categorie || '?'}**\n`;
        }
        md += `⏱️ Timer 15s\n\n`;
      }

      md += `**🟢 ORAL RÉPONSE :**\n"${p.oral_reponse || ''}"\n\n`;
    }

    md += `### 🎮 ÉCRAN GAME BOY - CAPTURE ${num1}\n\`\`\`\n${p.enigme1?.ecran_gameboy || ''}\n\`\`\`\n\n`;
    md += `### 🔴 CHECKPOINT ${num1}\n\`\`\`\n${p.enigme1?.checkpoint || 'Le bloc est en place ?'}\nOUI → countdown 5s | NON → revient en arrière\n\`\`\`\n\n`;

    if (p.type === 'paire') {
      md += `### 🎮 ÉCRAN GAME BOY - CAPTURE ${num2}\n\`\`\`\n${p.enigme2?.ecran_gameboy || ''}\n\`\`\`\n\n`;
      md += `### 🔴 CHECKPOINT ${num2}\n\`\`\`\n${p.enigme2?.checkpoint || 'Le bloc est en place ?'}\nOUI → countdown 5s | NON → revient en arrière\n\`\`\`\n\n`;
    }

    md += `---\n\n`;
  });

  md += `\n*${game.emoji} Script complet — LA KOMPAGNIE — ${game.nom.toUpperCase()} | Prêt pour le montage*\n`;
  return md;
};

// ============ COMPOSANT PRINCIPAL ============
export default function KompagnieGenerator() {
  const [view, setView] = useState('accueil'); // accueil | edition | apercu | export | biblio
  const [games, setGames] = useState({});
  const [activeGameSlug, setActiveGameSlug] = useState(null);
  const [activePaireIdx, setActivePaireIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [showApiSettings, setShowApiSettings] = useState(false);
  const [generating, setGenerating] = useState(false);

  // Charger la clé API au démarrage
  useEffect(() => {
    const loadKey = async () => {
      try {
        const r = await window.storage.get('kompagnie:api-key');
        if (r && r.value) setApiKey(r.value);
      } catch (e) { /* pas grave */ }
    };
    loadKey();
  }, []);

  const saveApiKey = async (key) => {
    setApiKey(key);
    try {
      await window.storage.set('kompagnie:api-key', key);
    } catch (e) { console.error('Save key failed', e); }
  };

  // Charger depuis storage au démarrage
  useEffect(() => {
    const load = async () => {
      try {
        const result = await window.storage.get('kompagnie:games-v2');
        if (result && result.value) {
          setGames(JSON.parse(result.value));
        } else {
          // Première fois : initialiser avec les jeux importés (avec leurs paires)
          const init = {};
          Object.entries(PRELOADED_GAMES).forEach(([slug, g]) => {
            init[slug] = {
              ...g,
              slug,
              paires: g.paires || [],
              blocs_introduits: g.blocs_introduits || [],
              felicitations_used: g.felicitations_used || []
            };
          });
          setGames(init);
        }
      } catch (e) {
        const init = {};
        Object.entries(PRELOADED_GAMES).forEach(([slug, g]) => {
          init[slug] = {
            ...g,
            slug,
            paires: g.paires || [],
            blocs_introduits: g.blocs_introduits || [],
            felicitations_used: g.felicitations_used || []
          };
        });
        setGames(init);
      }
      setLoading(false);
    };
    load();
  }, []);

  // Sauvegarder à chaque changement
  useEffect(() => {
    if (loading) return;
    const save = async () => {
      try {
        await window.storage.set('kompagnie:games-v2', JSON.stringify(games));
      } catch (e) { console.error('Save failed', e); }
    };
    save();
  }, [games, loading]);

  // Re-importer les briefs originaux (écrase les modifications locales pour les jeux importés)
  const reimportBriefs = () => {
    if (!confirm('Re-importer les briefs originaux ? Cela écrasera tes modifications locales sur Jump Master, Dino Runner, Ball Bouncer, Space Shooter, Ghost Chaser P1 et P2.')) return;
    setGames(prev => {
      const next = { ...prev };
      Object.entries(PRELOADED_GAMES).forEach(([slug, g]) => {
        if (g.paires && g.paires.length > 0) {
          // Préserver les jeux créés manuellement par l'utilisateur (qui ne sont pas dans PRELOADED)
          next[slug] = {
            ...g,
            slug,
            paires: g.paires,
            blocs_introduits: g.blocs_introduits || [],
            felicitations_used: g.felicitations_used || [],
          };
        }
      });
      return next;
    });
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const activeGame = activeGameSlug ? games[activeGameSlug] : null;
  const activePaire = activeGame?.paires?.[activePaireIdx] || null;

  const updateGame = (slug, updater) => {
    setGames(prev => ({ ...prev, [slug]: typeof updater === 'function' ? updater(prev[slug]) : updater }));
  };

  const updatePaire = (slug, paireIdx, updater) => {
    setGames(prev => {
      const g = prev[slug];
      const paires = [...(g.paires || [])];
      paires[paireIdx] = typeof updater === 'function' ? updater(paires[paireIdx]) : updater;
      return { ...prev, [slug]: { ...g, paires } };
    });
  };

  const addPaire = (slug) => {
    const newPaire = {
      id: Date.now(),
      titre: '',
      type: 'paire', // paire | solo | sans_devinette
      oral_intro: '',
      oral_reponse: '',
      enigme1: { format: 'deux_blocs', slide_texte: '', bloc_a: '', bloc_b: '', categorie: 'Sprites', ecran_gameboy: '', checkpoint: '' },
      enigme2: { format: 'deux_blocs', slide_texte: '', bloc_a: '', bloc_b: '', categorie: 'Sprites', ecran_gameboy: '', checkpoint: '' },
    };
    setGames(prev => {
      const g = prev[slug];
      const paires = [...(g.paires || []), newPaire];
      return { ...prev, [slug]: { ...g, paires } };
    });
    setActivePaireIdx(games[slug].paires.length);
  };

  const deletePaire = (slug, idx) => {
    setGames(prev => {
      const g = prev[slug];
      const paires = g.paires.filter((_, i) => i !== idx);
      return { ...prev, [slug]: { ...g, paires } };
    });
    setActivePaireIdx(0);
  };

  // Suggérer une félicitation pas utilisée récemment
  const suggestFelicitation = (slug) => {
    const used = games[slug]?.felicitations_used || [];
    const recent = used.slice(-3);
    const available = FELICITATIONS.filter(f => !recent.includes(f));
    return available[Math.floor(Math.random() * available.length)] || FELICITATIONS[0];
  };

  if (loading) {
    return (
      <div className="kp-loading">
        <div className="kp-loading-text">Chargement…</div>
        <style>{`
          .kp-loading { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #fafaf7; color: #888; font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; }
          .kp-loading-text { animation: blink 1.2s infinite; }
          @keyframes blink { 50% { opacity: 0.4; } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="kompagnie-app">
      {/* HEADER */}
      <header className="kp-header">
        <div className="kp-header-content">
          <div className="kp-logo">
            <Gamepad2 size={28} />
            <div>
              <div className="kp-logo-title">LA KOMPAGNIE</div>
              <div className="kp-logo-sub">Générateur de briefs · v1.0</div>
            </div>
          </div>
          <nav className="kp-nav">
            <button onClick={() => setView('accueil')} className={view === 'accueil' ? 'active' : ''}><Home size={16}/> Jeux</button>
            <button onClick={() => activeGameSlug && setView('edition')} disabled={!activeGameSlug} className={view === 'edition' ? 'active' : ''}><Edit3 size={16}/> Édition</button>
            <button onClick={() => activeGameSlug && setView('apercu')} disabled={!activeGameSlug} className={view === 'apercu' ? 'active' : ''}><Eye size={16}/> Aperçu</button>
            <button onClick={() => activeGameSlug && setView('biblio')} disabled={!activeGameSlug} className={view === 'biblio' ? 'active' : ''}><BookOpen size={16}/> Biblio</button>
            <button onClick={() => activeGameSlug && setView('export')} disabled={!activeGameSlug} className={view === 'export' ? 'active' : ''}><Download size={16}/> Export</button>
            <button onClick={() => setShowApiSettings(true)} className={apiKey ? 'kp-nav-api-ok' : 'kp-nav-api-missing'} title={apiKey ? 'Clé API configurée' : 'Configurer la clé API pour activer la génération'}>
              {apiKey ? <Sparkles size={16}/> : <Settings size={16}/>}
              {apiKey ? 'IA active' : 'Activer IA'}
            </button>
          </nav>
        </div>
      </header>

      {/* MODAL CLÉ API */}
      {showApiSettings && (
        <ApiKeyModal
          currentKey={apiKey}
          onSave={(k) => { saveApiKey(k); setShowApiSettings(false); showToast(k ? 'Clé API sauvegardée' : 'Clé API supprimée'); }}
          onClose={() => setShowApiSettings(false)}
        />
      )}

      {/* TOAST */}
      {toast && (
        <div className={`kp-toast kp-toast-${toast.type}`}>
          {toast.type === 'success' ? <Check size={16}/> : <AlertCircle size={16}/>}
          {toast.msg}
        </div>
      )}

      {/* CONTENT */}
      <main className="kp-main">
        {view === 'accueil' && (
          <AccueilView
            games={games}
            onSelectGame={(slug) => { setActiveGameSlug(slug); setActivePaireIdx(0); setView('edition'); }}
            onCreateGame={(nom, emoji, description) => {
              const slug = slugify(nom);
              if (games[slug]) { showToast('Ce jeu existe déjà', 'error'); return; }
              setGames(prev => ({ ...prev, [slug]: { slug, nom, emoji, description, variables: {}, paires: [], blocs_introduits: [], felicitations_used: [] } }));
              setActiveGameSlug(slug);
              setActivePaireIdx(0);
              setView('edition');
              showToast('Jeu créé !');
            }}
            onDeleteGame={(slug) => {
              if (!confirm(`Supprimer ${games[slug]?.nom} ? Cette action est irréversible.`)) return;
              setGames(prev => { const n = { ...prev }; delete n[slug]; return n; });
              if (activeGameSlug === slug) setActiveGameSlug(null);
              showToast('Jeu supprimé');
            }}
            onReimport={() => { reimportBriefs(); showToast('Briefs ré-importés'); }}
          />
        )}

        {view === 'edition' && activeGame && (
          <EditionView
            game={activeGame}
            paireIdx={activePaireIdx}
            onSelectPaire={setActivePaireIdx}
            onAddPaire={() => addPaire(activeGameSlug)}
            onDeletePaire={(idx) => deletePaire(activeGameSlug, idx)}
            onUpdatePaire={(idx, updater) => updatePaire(activeGameSlug, idx, updater)}
            onSuggestFelicitation={() => suggestFelicitation(activeGameSlug)}
            onMarkFelicitationUsed={(f) => updateGame(activeGameSlug, g => ({ ...g, felicitations_used: [...(g.felicitations_used || []), f].slice(-10) }))}
            showToast={showToast}
            apiKey={apiKey}
            generating={generating}
            setGenerating={setGenerating}
            onAskApiKey={() => setShowApiSettings(true)}
          />
        )}

        {view === 'apercu' && activeGame && (
          <ApercuView game={activeGame} paireIdx={activePaireIdx} onSelectPaire={setActivePaireIdx} />
        )}

        {view === 'biblio' && activeGame && (
          <BiblioView game={activeGame} onUpdate={(updater) => updateGame(activeGameSlug, updater)} showToast={showToast} />
        )}

        {view === 'export' && activeGame && (
          <ExportView game={activeGame} showToast={showToast} />
        )}
      </main>

      <style>{getStyles()}</style>
    </div>
  );
}

// ============ VUE ACCUEIL ============
function AccueilView({ games, onSelectGame, onCreateGame, onDeleteGame, onReimport }) {
  const [showCreate, setShowCreate] = useState(false);
  const [newNom, setNewNom] = useState('');
  const [newEmoji, setNewEmoji] = useState('🎮');
  const [newDesc, setNewDesc] = useState('');

  return (
    <div className="kp-accueil">
      <div className="kp-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1>Tes jeux MakeCode</h1>
          <p>Sélectionne un jeu pour reprendre, ou crée-en un nouveau.</p>
        </div>
        <button onClick={onReimport} className="kp-btn-secondary" title="Réimporte les briefs originaux pour Jump Master, Dino Runner, Ball Bouncer, Space Shooter, Ghost Chaser P1 et P2">
          <RotateCcw size={14}/> Ré-importer les briefs
        </button>
      </div>

      <div className="kp-games-grid">
        {Object.values(games).map(g => (
          <div key={g.slug} className="kp-game-card" onClick={() => onSelectGame(g.slug)}>
            <div className="kp-game-emoji">{g.emoji}</div>
            <div className="kp-game-name">{g.nom}</div>
            <div className="kp-game-desc">{g.description}</div>
            <div className="kp-game-stats">
              <span><Layers size={12}/> {g.paires?.length || 0} paires</span>
              <span><Zap size={12}/> {(g.paires || []).reduce((acc, p) => acc + (p.type === 'paire' ? 2 : 1), 0)} énigmes</span>
            </div>
            <button className="kp-game-delete" onClick={(e) => { e.stopPropagation(); onDeleteGame(g.slug); }}>
              <Trash2 size={12}/>
            </button>
          </div>
        ))}

        <div className="kp-game-card kp-game-create" onClick={() => setShowCreate(true)}>
          <div className="kp-game-emoji">+</div>
          <div className="kp-game-name">Nouveau jeu</div>
          <div className="kp-game-desc">Créer un brief from scratch</div>
        </div>
      </div>

      {showCreate && (
        <div className="kp-modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="kp-modal" onClick={e => e.stopPropagation()}>
            <h2>Nouveau jeu MakeCode</h2>
            <label>Emoji</label>
            <input type="text" value={newEmoji} onChange={e => setNewEmoji(e.target.value)} maxLength={4} />
            <label>Nom du jeu (finit en -ER de préférence)</label>
            <input type="text" value={newNom} onChange={e => setNewNom(e.target.value)} placeholder="Ex: Maze Runner" autoFocus />
            <label>Description courte</label>
            <input type="text" value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Ex: Navigue dans le labyrinthe" />
            <div className="kp-modal-actions">
              <button onClick={() => setShowCreate(false)} className="kp-btn-secondary">Annuler</button>
              <button onClick={() => { if (!newNom) return; onCreateGame(newNom, newEmoji, newDesc); setShowCreate(false); setNewNom(''); setNewDesc(''); }} className="kp-btn-primary">Créer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============ VUE ÉDITION ============
function EditionView({ game, paireIdx, onSelectPaire, onAddPaire, onDeletePaire, onUpdatePaire, onSuggestFelicitation, onMarkFelicitationUsed, showToast, apiKey, generating, setGenerating, onAskApiKey }) {
  const paire = game.paires?.[paireIdx] || null;
  const warnings = paire ? auditEnigme(paire) : [];
  const [briefText, setBriefText] = useState('');
  const [showBriefZone, setShowBriefZone] = useState(false);

  const update = (path, value) => {
    onUpdatePaire(paireIdx, p => {
      const newP = JSON.parse(JSON.stringify(p));
      const keys = path.split('.');
      let obj = newP;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return newP;
    });
  };

  // GÉNÉRATION COMPLÈTE D'UNE PAIRE depuis le brief libre
  const handleGeneratePaire = async () => {
    if (!apiKey) {
      showToast('Configure ta clé API d\'abord', 'error');
      onAskApiKey();
      return;
    }
    if (!briefText.trim()) {
      showToast('Décris d\'abord ce que tu veux générer', 'error');
      return;
    }
    setGenerating(true);
    try {
      const recentFelicitations = game.felicitations_used || [];
      const generated = await generateEnigme({ apiKey, game, brief: briefText, recentFelicitations });
      // Appliquer la génération à la paire courante
      onUpdatePaire(paireIdx, p => ({
        ...p,
        titre: generated.titre || p.titre,
        type: generated.type || p.type,
        oral_intro: generated.oral_intro || '',
        oral_reponse: generated.oral_reponse || '',
        enigme1: { ...p.enigme1, ...generated.enigme1 },
        enigme2: { ...p.enigme2, ...generated.enigme2 },
      }));
      setBriefText('');
      setShowBriefZone(false);
      showToast('Paire générée — relis et ajuste !');
    } catch (e) {
      showToast(`Erreur: ${e.message}`, 'error');
    } finally {
      setGenerating(false);
    }
  };

  // RÉGÉNÉRATION D'UNE SECTION
  const handleRegenSection = async (section) => {
    if (!apiKey) { showToast('Clé API requise', 'error'); onAskApiKey(); return; }
    setGenerating(true);
    try {
      const result = await regenerateSection({ apiKey, game, paire, section });
      onUpdatePaire(paireIdx, p => ({ ...p, ...result }));
      showToast(`${section} régénéré`);
    } catch (e) {
      showToast(`Erreur: ${e.message}`, 'error');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="kp-edition">
      {/* SIDEBAR */}
      <aside className="kp-sidebar">
        <div className="kp-sidebar-header">
          <span>{game.emoji}</span>
          <span>{game.nom}</span>
        </div>
        <div className="kp-sidebar-list">
          {(game.paires || []).map((p, idx) => {
            const num1 = idx * 2 + 1;
            const num2 = idx * 2 + 2;
            const label = p.type === 'paire' ? `${num1} & ${num2}` : `${num1}`;
            return (
              <div key={p.id} className={`kp-sidebar-item ${idx === paireIdx ? 'active' : ''}`} onClick={() => onSelectPaire(idx)}>
                <span className="kp-sidebar-num">É{label}</span>
                <span className="kp-sidebar-title">{p.titre || '(sans titre)'}</span>
                <button className="kp-sidebar-del" onClick={(e) => { e.stopPropagation(); if (confirm('Supprimer cette paire ?')) onDeletePaire(idx); }}><Trash2 size={11}/></button>
              </div>
            );
          })}
          <button className="kp-add-paire" onClick={onAddPaire}>
            <Plus size={14}/> Ajouter une paire
          </button>
        </div>
      </aside>

      {/* EDITOR */}
      <div className="kp-editor">
        {!paire ? (
          <div className="kp-empty">
            <Sparkles size={48} />
            <h2>Aucune paire d'énigmes</h2>
            <p>Clique sur "Ajouter une paire" à gauche pour démarrer.</p>
            <button className="kp-btn-primary" onClick={onAddPaire}><Plus size={16}/> Ajouter une paire</button>
          </div>
        ) : (
          <>
            {/* ZONE BRIEF LIBRE — GÉNÉRATION AI */}
            <div className="kp-brief-zone">
              {!showBriefZone ? (
                <button
                  className="kp-brief-toggle"
                  onClick={() => setShowBriefZone(true)}
                  title="Décris ta paire en quelques phrases, l'IA génère tout"
                >
                  <Sparkles size={16}/> Générer cette paire avec l'IA Kompa
                </button>
              ) : (
                <div className="kp-brief-active">
                  <div className="kp-brief-header">
                    <Sparkles size={14}/>
                    <strong>Brief pour l'IA Kompa</strong>
                    <span className="kp-brief-hint">Décris ta paire en 2-3 phrases — l'IA remplit tout</span>
                    <button className="kp-brief-close" onClick={() => setShowBriefZone(false)}>×</button>
                  </div>
                  <textarea
                    className="kp-brief-textarea"
                    value={briefText}
                    onChange={e => setBriefText(e.target.value)}
                    placeholder={`Exemple : "Paire d'énigmes pour faire apparaître la pièce verte toutes les 3 secondes. Premier bloc c'est la boucle de temps déjà connue (ombre), deuxième c'est la valeur 3000 ms en choix avec 5000 ms."`}
                    rows={4}
                    disabled={generating}
                  />
                  <div className="kp-brief-actions">
                    <span className="kp-brief-status">
                      {!apiKey && <span style={{color:'#c53030'}}>⚠️ Clé API non configurée</span>}
                      {apiKey && !generating && <span style={{color:'#2d5a2d'}}>✓ Prêt à générer</span>}
                      {generating && <span style={{color:'#856404'}}>⏳ Génération en cours…</span>}
                    </span>
                    <button
                      className="kp-btn-primary"
                      onClick={handleGeneratePaire}
                      disabled={generating || !briefText.trim()}
                    >
                      <Sparkles size={14}/>
                      {generating ? 'Génération...' : 'Générer'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="kp-editor-header">
              <h1>Énigme{paire.type === 'paire' ? `s ${paireIdx*2+1} & ${paireIdx*2+2}` : ` ${paireIdx*2+1}`} : <input type="text" value={paire.titre} onChange={e => update('titre', e.target.value.toUpperCase())} placeholder="TITRE EN MAJUSCULES" className="kp-title-input" /></h1>
              <div className="kp-type-toggle">
                <button onClick={() => update('type', 'paire')} className={paire.type === 'paire' ? 'active' : ''}>Paire</button>
                <button onClick={() => update('type', 'solo')} className={paire.type === 'solo' ? 'active' : ''}>Solo</button>
                <button onClick={() => update('type', 'sans_devinette')} className={paire.type === 'sans_devinette' ? 'active' : ''}>Sans devinette</button>
              </div>
            </div>

            {/* Audit warnings */}
            {warnings.length > 0 && (
              <div className="kp-audit">
                {warnings.map((w, i) => (
                  <div key={i} className={`kp-audit-item kp-audit-${w.level}`}>
                    <AlertCircle size={14}/> {w.msg}
                  </div>
                ))}
              </div>
            )}

            {/* Section ORAL INTRO */}
            <section className="kp-section">
              <div className="kp-section-header">
                <h3>🎙️ ORAL — Introduction</h3>
                <div style={{display:'flex', gap:6}}>
                  <button className="kp-suggest-btn" onClick={() => {
                    const f = onSuggestFelicitation();
                    const nb = paireIdx === 0 ? "Game Start" : f;
                    const tmpl = `${nb} les Kompagnons ! [contexte]. À vous de jouer !`;
                    update('oral_intro', tmpl);
                    onMarkFelicitationUsed(f);
                    showToast(`Template avec "${nb}" inséré`);
                  }}><Sparkles size={12}/> Template</button>
                  {apiKey && (
                    <button className="kp-regen-btn" onClick={() => handleRegenSection('oral_intro')} disabled={generating} title="Régénérer cet oral avec l'IA Kompa">
                      <Sparkles size={12}/> {generating ? '...' : 'Régénérer'}
                    </button>
                  )}
                </div>
              </div>
              <textarea value={paire.oral_intro} onChange={e => update('oral_intro', e.target.value)} placeholder="Long, vivant. Explique ce qu'on va faire avec analogies. Termine par 'À vous de jouer !'" rows={4} />
            </section>

            {/* ÉNIGME 1 */}
            {paire.type !== 'sans_devinette' && (
              <EnigmeEditor
                num={paireIdx*2 + 1}
                enigme={paire.enigme1}
                onChange={(field, value) => update(`enigme1.${field}`, value)}
                apiKey={apiKey}
                generating={generating}
                onRegen={() => handleRegenSection('enigme1')}
              />
            )}

            {/* ÉNIGME 2 */}
            {paire.type === 'paire' && (
              <EnigmeEditor
                num={paireIdx*2 + 2}
                enigme={paire.enigme2}
                onChange={(field, value) => update(`enigme2.${field}`, value)}
                apiKey={apiKey}
                generating={generating}
                onRegen={() => handleRegenSection('enigme2')}
              />
            )}

            {/* ORAL RÉPONSE */}
            {paire.type !== 'sans_devinette' && (
              <section className="kp-section">
                <div className="kp-section-header">
                  <h3>🟢 ORAL — Réponse</h3>
                  {apiKey && (
                    <button className="kp-regen-btn" onClick={() => handleRegenSection('oral_reponse')} disabled={generating} title="Régénérer cet oral avec l'IA Kompa">
                      <Sparkles size={12}/> {generating ? '...' : 'Régénérer'}
                    </button>
                  )}
                </div>
                <textarea value={paire.oral_reponse} onChange={e => update('oral_reponse', e.target.value)} placeholder="Annonce les bonnes réponses, explique brièvement, varie les félicitations. Termine par GG les Kompagnons !" rows={3} />
              </section>
            )}

            {/* ÉCRAN GAMEBOY 1 + CHECKPOINT 1 (toujours présents) */}
            <CheckpointEditor
              num={paireIdx*2 + 1}
              enigme={paire.enigme1}
              onChange={(field, value) => update(`enigme1.${field}`, value)}
            />

            {paire.type === 'paire' && (
              <CheckpointEditor
                num={paireIdx*2 + 2}
                enigme={paire.enigme2}
                onChange={(field, value) => update(`enigme2.${field}`, value)}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ============ ÉDITEUR D'UNE ÉNIGME ============
function EnigmeEditor({ num, enigme, onChange, apiKey, generating, onRegen }) {
  return (
    <section className="kp-section kp-section-enigme">
      <div className="kp-section-header">
        <h3>🔵 SLIDE DEVINETTE — Énigme {num}</h3>
        <div style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
          <div className="kp-format-toggle">
            <button onClick={() => onChange('format', 'deux_blocs')} className={enigme.format === 'deux_blocs' ? 'active' : ''} title="2 blocs visibles avec OU">2 blocs</button>
            <button onClick={() => onChange('format', 'ombre')} className={enigme.format === 'ombre' ? 'active' : ''} title="Ombre noire d'un bloc déjà vu">Ombre</button>
            <button onClick={() => onChange('format', 'categorie_hint')} className={enigme.format === 'categorie_hint' ? 'active' : ''} title="Indice : catégorie MakeCode uniquement">Catégorie</button>
          </div>
          {apiKey && onRegen && (
            <button className="kp-regen-btn" onClick={onRegen} disabled={generating} title="Régénérer cette énigme avec l'IA Kompa">
              <Sparkles size={12}/> {generating ? '...' : 'Régénérer'}
            </button>
          )}
        </div>
      </div>

      <label>Texte slide (max 3 lignes)</label>
      <textarea value={enigme.slide_texte || ''} onChange={e => onChange('slide_texte', e.target.value)} placeholder="Court, percutant. Pose le contexte sans révéler la réponse." rows={3} />

      {enigme.format === 'deux_blocs' && (
        <>
          <label>Bloc A (la bonne réponse)</label>
          <input type="text" value={enigme.bloc_a || ''} onChange={e => onChange('bloc_a', e.target.value)} placeholder="ex: au démarrage" />
          <label>Bloc B (le distracteur)</label>
          <input type="text" value={enigme.bloc_b || ''} onChange={e => onChange('bloc_b', e.target.value)} placeholder="ex: pour toujours" />
        </>
      )}

      {enigme.format === 'ombre' && (
        <>
          <label>Bloc en ombre (déjà vu, à reconnaître)</label>
          <input type="text" value={enigme.bloc_a || ''} onChange={e => onChange('bloc_a', e.target.value)} placeholder="ex: définir mySprite à sprite" />
        </>
      )}

      {enigme.format === 'categorie_hint' && (
        <>
          <label>Catégorie MakeCode (indice)</label>
          <select value={enigme.categorie || 'Sprites'} onChange={e => onChange('categorie', e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <label>Bloc attendu (pour ta référence, non affiché aux enfants)</label>
          <input type="text" value={enigme.bloc_a || ''} onChange={e => onChange('bloc_a', e.target.value)} placeholder="Le bloc que l'enfant doit deviner" />
        </>
      )}
    </section>
  );
}

// ============ ÉDITEUR ÉCRAN GB + CHECKPOINT ============
function CheckpointEditor({ num, enigme, onChange }) {
  return (
    <section className="kp-section kp-section-gameboy">
      <div className="kp-section-header"><h3>🎮 ÉCRAN GAME BOY {num}</h3></div>
      <label>Texte écran Game Boy (max 3 lignes, ultra condensé)</label>
      <textarea value={enigme.ecran_gameboy || ''} onChange={e => onChange('ecran_gameboy', e.target.value)} placeholder="Va dans Boucles\nGlisse 'au démarrage' !" rows={3} />

      <div className="kp-section-header"><h3>🔴 CHECKPOINT {num}</h3></div>
      <label>Question du checkpoint</label>
      <input type="text" value={enigme.checkpoint || ''} onChange={e => onChange('checkpoint', e.target.value)} placeholder="ex: Le bloc est dans l'espace de travail ?" />
      <div className="kp-checkpoint-preview">
        <strong>Phrase audio fixe :</strong> "{PHRASE_CHECKPOINT}"
      </div>
    </section>
  );
}

// ============ VUE APERÇU GAME BOY ============
function ApercuView({ game, paireIdx, onSelectPaire }) {
  const paire = game.paires?.[paireIdx];
  if (!paire) return <div className="kp-empty"><p>Aucune paire à prévisualiser.</p></div>;

  const num1 = paireIdx * 2 + 1;
  const num2 = paireIdx * 2 + 2;

  return (
    <div className="kp-apercu">
      <div className="kp-apercu-nav">
        <button onClick={() => onSelectPaire(Math.max(0, paireIdx - 1))} disabled={paireIdx === 0}>◀ Précédent</button>
        <span>Paire {paireIdx + 1} / {game.paires.length}</span>
        <button onClick={() => onSelectPaire(Math.min(game.paires.length - 1, paireIdx + 1))} disabled={paireIdx >= game.paires.length - 1}>Suivant ▶</button>
      </div>

      <div className="kp-apercu-stack">
        {/* SLIDE PRINCIPALE INTRO */}
        <div className="kp-slide-card">
          <div className="kp-slide-label">🎙️ Slide intro · Oral Professeur Kompa</div>
          <div className="kp-slide-content kp-slide-oral">
            <div className="kp-prof-kompa">🎓 PROFESSEUR KOMPA</div>
            <p>"{paire.oral_intro || '(oral à compléter)'}"</p>
          </div>
        </div>

        {paire.type !== 'sans_devinette' && (
          <SlideDevinettePreview num={num1} enigme={paire.enigme1} />
        )}

        {paire.type === 'paire' && (
          <SlideDevinettePreview num={num2} enigme={paire.enigme2} />
        )}

        {paire.type !== 'sans_devinette' && (
          <div className="kp-slide-card">
            <div className="kp-slide-label">🟢 Slide réponse · Oral Professeur Kompa</div>
            <div className="kp-slide-content kp-slide-oral">
              <div className="kp-prof-kompa">🎓 PROFESSEUR KOMPA</div>
              <p>"{paire.oral_reponse || '(oral réponse à compléter)'}"</p>
            </div>
          </div>
        )}

        <GameBoyPreview num={num1} enigme={paire.enigme1} />
        <CheckpointPreview num={num1} enigme={paire.enigme1} />

        {paire.type === 'paire' && (
          <>
            <GameBoyPreview num={num2} enigme={paire.enigme2} />
            <CheckpointPreview num={num2} enigme={paire.enigme2} />
          </>
        )}
      </div>
    </div>
  );
}

function SlideDevinettePreview({ num, enigme }) {
  return (
    <div className="kp-slide-card">
      <div className="kp-slide-label">🔵 Slide devinette · Énigme {num}</div>
      <div className="kp-slide-content kp-slide-devinette">
        <div className="kp-slide-titre">{enigme.slide_texte || '(texte slide)'}</div>
        <div className="kp-devinette-zone">
          {enigme.format === 'deux_blocs' && (
            <>
              <div className="kp-bloc">{enigme.bloc_a || '?'}</div>
              <div className="kp-ou">OU</div>
              <div className="kp-bloc">{enigme.bloc_b || '?'}</div>
            </>
          )}
          {enigme.format === 'ombre' && (
            <div className="kp-bloc kp-bloc-ombre">▓▓▓ OMBRE ▓▓▓</div>
          )}
          {enigme.format === 'categorie_hint' && (
            <div className="kp-categorie-hint">Catégorie : <strong>{enigme.categorie}</strong></div>
          )}
        </div>
        <div className="kp-timer">⏱️ 15s</div>
      </div>
    </div>
  );
}

function GameBoyPreview({ num, enigme }) {
  return (
    <div className="kp-slide-card">
      <div className="kp-slide-label">🎮 Écran Game Boy {num}</div>
      <div className="kp-gameboy-frame">
        <div className="kp-gameboy-screen">
          <div className="kp-gameboy-text">
            {(enigme.ecran_gameboy || '(texte Game Boy)').split('\n').map((line, i) => <div key={i}>{line}</div>)}
          </div>
        </div>
        <div className="kp-gameboy-controls">
          <div className="kp-gameboy-dpad">+</div>
          <div className="kp-gameboy-buttons"><span>B</span><span>A</span></div>
        </div>
      </div>
    </div>
  );
}

function CheckpointPreview({ num, enigme }) {
  return (
    <div className="kp-slide-card">
      <div className="kp-slide-label">🔴 Checkpoint {num}</div>
      <div className="kp-checkpoint-card">
        <div className="kp-checkpoint-question">{enigme.checkpoint || '(question checkpoint)'}</div>
        <div className="kp-checkpoint-options">
          <div className="kp-cp-oui">✓ OUI<br/><small>countdown 5s</small></div>
          <div className="kp-cp-non">✗ NON<br/><small>retour arrière</small></div>
        </div>
        <div className="kp-checkpoint-audio">🔊 "{PHRASE_CHECKPOINT}"</div>
      </div>
    </div>
  );
}

// ============ VUE BIBLIOTHÈQUE ============
function BiblioView({ game, onUpdate, showToast }) {
  const blocsUsed = useMemo(() => {
    const set = new Set();
    (game.paires || []).forEach(p => {
      if (p.enigme1?.bloc_a) set.add(p.enigme1.bloc_a);
      if (p.enigme1?.bloc_b) set.add(p.enigme1.bloc_b);
      if (p.enigme2?.bloc_a) set.add(p.enigme2.bloc_a);
      if (p.enigme2?.bloc_b) set.add(p.enigme2.bloc_b);
    });
    return Array.from(set).sort();
  }, [game.paires]);

  const felicitationsCount = useMemo(() => {
    const count = {};
    FELICITATIONS.forEach(f => { count[f] = 0; });
    (game.paires || []).forEach(p => {
      const txt = (p.oral_intro || '') + ' ' + (p.oral_reponse || '');
      FELICITATIONS.forEach(f => {
        const matches = txt.match(new RegExp(`\\b${f}\\b`, 'gi'));
        if (matches) count[f] += matches.length;
      });
    });
    return count;
  }, [game.paires]);

  return (
    <div className="kp-biblio">
      <div className="kp-page-header">
        <h1>📚 Bibliothèque · {game.nom}</h1>
        <p>Tout ce que tu as utilisé dans ce jeu, en un coup d'œil.</p>
      </div>

      <section className="kp-biblio-section">
        <h2>Variables du jeu</h2>
        {Object.keys(game.variables || {}).length === 0 ? (
          <p className="kp-empty-text">Aucune variable enregistrée.</p>
        ) : (
          <div className="kp-vars-grid">
            {Object.entries(game.variables).map(([k, v]) => (
              <div key={k} className="kp-var-card">
                <code>{k}</code>
                <span>=</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="kp-biblio-section">
        <h2>Blocs introduits ({blocsUsed.length})</h2>
        {blocsUsed.length === 0 ? (
          <p className="kp-empty-text">Aucun bloc encore utilisé. Crée des énigmes pour remplir la bibliothèque.</p>
        ) : (
          <ul className="kp-blocs-list">
            {blocsUsed.map(b => <li key={b}>{b}</li>)}
          </ul>
        )}
      </section>

      <section className="kp-biblio-section">
        <h2>Félicitations utilisées</h2>
        <div className="kp-felicits-grid">
          {FELICITATIONS.map(f => (
            <div key={f} className={`kp-felicit-card ${felicitationsCount[f] > 0 ? 'used' : ''}`}>
              <span>{f}</span>
              <strong>×{felicitationsCount[f]}</strong>
            </div>
          ))}
        </div>
        <p className="kp-hint">💡 Varier les félicitations améliore l'engagement. Aucune ne doit dominer.</p>
      </section>

      <section className="kp-biblio-section">
        <h2>Règles fixes du projet</h2>
        <ul className="kp-rules-list">
          <li>✅ "y" → "igreg" à l'oral (ElevenLabs) — toujours</li>
          <li>✅ Slide principale ≤ 3 lignes</li>
          <li>✅ Écran Game Boy ≤ 3 lignes, jamais pendant la devinette</li>
          <li>✅ ÉNIGME (jamais ÉTAPE)</li>
          <li>✅ Titre en MAJUSCULES, deux-points (pas de tiret)</li>
          <li>✅ Le titre ne révèle jamais la réponse</li>
          <li>✅ Phrase checkpoint fixe : "{PHRASE_CHECKPOINT}"</li>
        </ul>
      </section>
    </div>
  );
}

// ============ VUE EXPORT ============
function ExportView({ game, showToast }) {
  const [md, setMd] = useState('');

  useEffect(() => {
    setMd(generateMarkdown(game, game.paires || []));
  }, [game]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(md);
      showToast('Copié dans le presse-papiers !');
    } catch (e) {
      showToast('Erreur copie - sélectionne et copie manuellement', 'error');
    }
  };

  const downloadMd = () => {
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brief_${game.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="kp-export">
      <div className="kp-page-header">
        <h1>📥 Export · {game.nom}</h1>
        <p>Génère le brief Markdown au format LA KOMPAGNIE, prêt à partager.</p>
      </div>

      <div className="kp-export-actions">
        <button onClick={copyToClipboard} className="kp-btn-primary"><Copy size={14}/> Copier le Markdown</button>
        <button onClick={downloadMd} className="kp-btn-secondary"><Download size={14}/> Télécharger .md</button>
      </div>

      <div className="kp-export-stats">
        <div><strong>{game.paires?.length || 0}</strong> paires d'énigmes</div>
        <div><strong>{(game.paires || []).reduce((acc, p) => acc + (p.type === 'paire' ? 2 : 1), 0)}</strong> énigmes au total</div>
        <div><strong>{md.length}</strong> caractères</div>
      </div>

      <textarea className="kp-export-preview" value={md} readOnly />
    </div>
  );
}


// ============ STYLES (Sobre · clair · reposant) ============
// ============ MODAL CLÉ API ============
function ApiKeyModal({ currentKey, onSave, onClose }) {
  const [key, setKey] = useState(currentKey || '');
  const [showKey, setShowKey] = useState(false);

  return (
    <div className="kp-modal-overlay" onClick={onClose}>
      <div className="kp-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
        <h2>🔑 Activer la génération IA</h2>
        <p style={{ fontSize: 13, color: '#555', marginBottom: 16, lineHeight: 1.6 }}>
          Pour générer des paires d'énigmes en 1 clic dans le ton Professeur Kompa, il te faut une clé API Anthropic.
        </p>

        <div style={{ background: '#fafaf7', border: '1px solid #e5e5e0', borderRadius: 6, padding: 14, marginBottom: 16, fontSize: 12, lineHeight: 1.6, color: '#444' }}>
          <strong>Comment obtenir ta clé :</strong>
          <ol style={{ marginTop: 6, paddingLeft: 20 }}>
            <li>Va sur <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" style={{color:'#1a1a1a'}}>console.anthropic.com</a></li>
            <li>Crée un compte ou connecte-toi</li>
            <li>Va dans <strong>API Keys</strong> et clique <strong>Create Key</strong></li>
            <li>Copie la clé (elle commence par <code>sk-ant-</code>) et colle-la ci-dessous</li>
          </ol>
          <div style={{ marginTop: 8, padding: 8, background: '#fffbf0', border: '1px solid #f0d878', borderRadius: 4, color: '#856404' }}>
            <strong>⚠️ Sécurité :</strong> Ta clé reste stockée uniquement dans ton navigateur. Ne la partage jamais. Tu peux la révoquer à tout moment depuis console.anthropic.com.
          </div>
        </div>

        <label>Clé API Anthropic</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showKey ? 'text' : 'password'}
            value={key}
            onChange={e => setKey(e.target.value)}
            placeholder="sk-ant-..."
            autoFocus
            style={{ paddingRight: 80 }}
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            style={{
              position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'transparent', border: 'none', fontSize: 11, color: '#666', cursor: 'pointer',
              padding: '4px 8px', borderRadius: 4
            }}
          >
            {showKey ? 'Masquer' : 'Afficher'}
          </button>
        </div>

        {currentKey && (
          <p style={{ fontSize: 11, color: '#2d5a2d', marginTop: 8 }}>
            ✓ Une clé est actuellement enregistrée
          </p>
        )}

        <div className="kp-modal-actions">
          {currentKey && (
            <button onClick={() => { onSave(''); }} className="kp-btn-secondary" style={{ marginRight: 'auto', borderColor: '#c53030', color: '#c53030' }}>
              Supprimer la clé
            </button>
          )}
          <button onClick={onClose} className="kp-btn-secondary">Annuler</button>
          <button onClick={() => { onSave(key.trim()); }} className="kp-btn-primary" disabled={!key.trim()}>Sauvegarder</button>
        </div>
      </div>
    </div>
  );
}


function getStyles() {
  return `
    * { box-sizing: border-box; }

    .kompagnie-app {
      min-height: 100vh;
      background: #fafaf7;
      font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
      color: #1a1a1a;
      font-size: 14px;
      line-height: 1.5;
    }

    /* HEADER */
    .kp-header {
      background: #ffffff;
      border-bottom: 1px solid #e5e5e0;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .kp-header-content {
      max-width: 1280px;
      margin: 0 auto;
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .kp-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #1a1a1a;
    }
    .kp-logo-title {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.5px;
      line-height: 1;
    }
    .kp-logo-sub {
      font-size: 11px;
      color: #888;
      margin-top: 3px;
      font-weight: 400;
    }
    .kp-nav { display: flex; gap: 2px; flex-wrap: wrap; }
    .kp-nav button {
      background: transparent;
      color: #555;
      border: 1px solid transparent;
      padding: 7px 12px;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s;
      border-radius: 6px;
    }
    .kp-nav button:hover:not(:disabled) { background: #f0f0eb; color: #1a1a1a; }
    .kp-nav button.active {
      background: #1a1a1a;
      color: #fff;
    }
    .kp-nav button:disabled { opacity: 0.35; cursor: not-allowed; }

    /* TOAST */
    .kp-toast {
      position: fixed;
      top: 70px;
      right: 24px;
      background: #1a1a1a;
      color: #fff;
      padding: 10px 16px;
      border-radius: 6px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.12);
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      z-index: 200;
      animation: slideIn 0.2s ease-out;
    }
    .kp-toast-error { background: #c53030; }
    @keyframes slideIn { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

    /* MAIN */
    .kp-main { max-width: 1280px; margin: 0 auto; padding: 32px 24px; }

    /* PAGE HEADER */
    .kp-page-header { margin-bottom: 28px; }
    .kp-page-header h1 {
      font-size: 22px;
      font-weight: 600;
      margin: 0 0 6px;
      color: #1a1a1a;
      letter-spacing: -0.3px;
    }
    .kp-page-header p { font-size: 14px; color: #666; margin: 0; }

    /* ACCUEIL */
    .kp-games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 14px;
    }
    .kp-game-card {
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 8px;
      padding: 18px;
      cursor: pointer;
      position: relative;
      transition: all 0.15s;
    }
    .kp-game-card:hover {
      border-color: #b8b8a8;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.04);
    }
    .kp-game-emoji { font-size: 32px; line-height: 1; margin-bottom: 10px; }
    .kp-game-name { font-size: 15px; font-weight: 600; margin-bottom: 4px; color: #1a1a1a; }
    .kp-game-desc { font-size: 12px; color: #666; line-height: 1.45; min-height: 34px; }
    .kp-game-stats {
      display: flex;
      gap: 14px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid #f0f0eb;
      font-size: 11px;
      color: #888;
    }
    .kp-game-stats span { display: flex; align-items: center; gap: 4px; }
    .kp-game-delete {
      position: absolute;
      top: 10px;
      right: 10px;
      background: transparent;
      border: 1px solid transparent;
      color: #aaa;
      width: 26px;
      height: 26px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      border-radius: 4px;
      transition: all 0.15s;
    }
    .kp-game-delete:hover { background: #fef2f2; color: #c53030; border-color: #fca5a5; }
    .kp-game-create {
      background: #fafaf7;
      border-style: dashed;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: 180px;
    }
    .kp-game-create:hover { background: #f5f5ed; border-color: #b8b8a8; }
    .kp-game-create .kp-game-emoji { font-size: 36px; color: #aaa; }

    /* MODAL */
    .kp-modal-overlay {
      position: fixed; inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 300;
      padding: 24px;
      backdrop-filter: blur(2px);
    }
    .kp-modal {
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.15);
      padding: 24px;
      max-width: 440px;
      width: 100%;
    }
    .kp-modal h2 {
      margin: 0 0 18px;
      font-size: 17px;
      font-weight: 600;
      color: #1a1a1a;
    }
    .kp-modal label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      margin: 14px 0 6px;
      color: #444;
    }
    .kp-modal input {
      width: 100%;
      padding: 9px 11px;
      font-family: inherit;
      font-size: 14px;
      background: #fff;
      border: 1px solid #d4d4cf;
      border-radius: 6px;
      color: #1a1a1a;
    }
    .kp-modal input:focus { outline: none; border-color: #1a1a1a; }
    .kp-modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 22px; }

    /* BUTTONS */
    .kp-btn-primary, .kp-btn-secondary {
      padding: 8px 14px;
      font-family: inherit;
      font-size: 13px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s;
      font-weight: 500;
    }
    .kp-btn-primary { background: #1a1a1a; color: #fff; border: 1px solid #1a1a1a; }
    .kp-btn-secondary { background: #fff; color: #1a1a1a; border: 1px solid #d4d4cf; }
    .kp-btn-primary:hover { background: #333; }
    .kp-btn-secondary:hover { border-color: #1a1a1a; }

    /* EDITION LAYOUT */
    .kp-edition {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 20px;
      align-items: start;
    }
    @media (max-width: 900px) {
      .kp-edition { grid-template-columns: 1fr; }
    }

    /* SIDEBAR */
    .kp-sidebar {
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 8px;
      position: sticky;
      top: 76px;
      max-height: calc(100vh - 96px);
      overflow-y: auto;
    }
    .kp-sidebar-header {
      padding: 12px 14px;
      background: #fafaf7;
      border-bottom: 1px solid #e5e5e0;
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      border-radius: 8px 8px 0 0;
    }
    .kp-sidebar-list { padding: 6px; display: flex; flex-direction: column; gap: 2px; }
    .kp-sidebar-item {
      padding: 8px 10px;
      cursor: pointer;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 10px;
      align-items: center;
      font-size: 13px;
      border-radius: 5px;
      transition: background 0.1s;
      color: #444;
    }
    .kp-sidebar-item:hover { background: #f5f5ed; color: #1a1a1a; }
    .kp-sidebar-item.active { background: #1a1a1a; color: #fff; }
    .kp-sidebar-num { font-weight: 600; font-size: 11px; opacity: 0.7; }
    .kp-sidebar-title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .kp-sidebar-del {
      background: transparent;
      border: none;
      cursor: pointer;
      color: inherit;
      opacity: 0.4;
      padding: 3px;
      border-radius: 3px;
    }
    .kp-sidebar-del:hover { opacity: 1; color: #c53030; }
    .kp-sidebar-item.active .kp-sidebar-del:hover { color: #ff8888; }
    .kp-add-paire {
      margin: 8px 0 4px;
      padding: 9px;
      background: transparent;
      color: #555;
      border: 1px dashed #c8c8b8;
      border-radius: 5px;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.15s;
    }
    .kp-add-paire:hover { background: #f5f5ed; color: #1a1a1a; border-color: #888; }

    /* EDITOR */
    .kp-editor {
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 8px;
      padding: 22px;
    }
    .kp-empty {
      text-align: center;
      padding: 60px 20px;
      color: #888;
    }
    .kp-empty h2 { margin: 14px 0 6px; font-size: 17px; color: #1a1a1a; font-weight: 600; }
    .kp-empty p { margin-bottom: 22px; font-size: 13px; }

    .kp-editor-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid #e5e5e0;
    }
    .kp-editor-header h1 {
      font-size: 15px;
      font-weight: 600;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      color: #444;
    }
    .kp-title-input {
      flex: 1;
      min-width: 200px;
      padding: 6px 10px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      background: #fafaf7;
      border: 1px solid #d4d4cf;
      border-radius: 5px;
      color: #1a1a1a;
      letter-spacing: 0.3px;
    }
    .kp-title-input:focus { outline: none; border-color: #1a1a1a; background: #fff; }
    .kp-type-toggle, .kp-format-toggle {
      display: flex;
      gap: 0;
      background: #fafaf7;
      padding: 2px;
      border-radius: 5px;
      border: 1px solid #e5e5e0;
    }
    .kp-type-toggle button, .kp-format-toggle button {
      padding: 5px 10px;
      background: transparent;
      color: #666;
      border: none;
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
      border-radius: 3px;
      transition: all 0.1s;
    }
    .kp-type-toggle button:hover, .kp-format-toggle button:hover {
      color: #1a1a1a;
    }
    .kp-type-toggle button.active, .kp-format-toggle button.active {
      background: #fff;
      color: #1a1a1a;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      font-weight: 500;
    }

    /* AUDIT */
    .kp-audit {
      margin: 14px 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .kp-audit-item {
      padding: 7px 11px;
      font-size: 12px;
      display: flex;
      align-items: center;
      gap: 7px;
      border-radius: 5px;
      border: 1px solid;
    }
    .kp-audit-warn {
      background: #fffbf0;
      border-color: #f5d878;
      color: #8a6500;
    }
    .kp-audit-error {
      background: #fef5f5;
      border-color: #f5a8a8;
      color: #8b1a1a;
    }

    /* SECTIONS */
    .kp-section {
      margin: 16px 0;
      padding: 16px;
      background: #fafaf7;
      border: 1px solid #e5e5e0;
      border-radius: 6px;
    }
    .kp-section-enigme { background: #f7faf7; border-color: #e0ebe0; }
    .kp-section-gameboy { background: #f7f9fa; border-color: #dde6ea; }
    .kp-section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }
    .kp-section h3 {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
      color: #1a1a1a;
    }
    .kp-section label {
      display: block;
      font-size: 11px;
      font-weight: 500;
      color: #666;
      margin: 10px 0 4px;
    }
    .kp-section input, .kp-section textarea, .kp-section select {
      width: 100%;
      padding: 8px 10px;
      font-family: inherit;
      font-size: 13px;
      background: #fff;
      border: 1px solid #d4d4cf;
      border-radius: 5px;
      color: #1a1a1a;
      resize: vertical;
      line-height: 1.5;
    }
    .kp-section input:focus, .kp-section textarea:focus, .kp-section select:focus {
      outline: none;
      border-color: #1a1a1a;
    }

    .kp-suggest-btn {
      background: #fff;
      color: #555;
      border: 1px solid #d4d4cf;
      padding: 4px 9px;
      font-family: inherit;
      font-size: 11px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 4px;
      transition: all 0.15s;
    }
    .kp-suggest-btn:hover { background: #fafaf7; border-color: #888; color: #1a1a1a; }

    .kp-checkpoint-preview {
      margin-top: 8px;
      padding: 8px 11px;
      background: #fff;
      border: 1px solid #e5e5e0;
      border-left: 3px solid #c8c8b8;
      border-radius: 4px;
      font-size: 11px;
      color: #666;
    }
    .kp-checkpoint-preview strong { color: #1a1a1a; font-weight: 600; }

    /* APERÇU */
    .kp-apercu-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 20px;
      padding: 12px 18px;
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 8px;
      font-size: 13px;
    }
    .kp-apercu-nav button {
      background: #fff;
      color: #444;
      border: 1px solid #d4d4cf;
      padding: 6px 12px;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
      border-radius: 5px;
      transition: all 0.15s;
    }
    .kp-apercu-nav button:hover:not(:disabled) { border-color: #1a1a1a; }
    .kp-apercu-nav button:disabled { opacity: 0.3; cursor: not-allowed; }
    .kp-apercu-stack { display: flex; flex-direction: column; gap: 14px; }

    .kp-slide-card {
      border: 1px solid #e5e5e0;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
    }
    .kp-slide-label {
      background: #fafaf7;
      color: #555;
      padding: 8px 14px;
      font-size: 12px;
      font-weight: 500;
      border-bottom: 1px solid #e5e5e0;
    }
    .kp-slide-content { padding: 22px; }
    .kp-slide-oral { background: #fffdf7; border-top: 2px solid #f0d878; }
    .kp-slide-devinette { background: #f7faf7; }

    .kp-prof-kompa {
      display: inline-block;
      background: #1a1a1a;
      color: #fff;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 500;
      border-radius: 4px;
      margin-bottom: 12px;
      letter-spacing: 0.3px;
    }
    .kp-slide-titre {
      text-align: center;
      font-size: 17px;
      margin-bottom: 22px;
      white-space: pre-line;
      line-height: 1.4;
      color: #1a1a1a;
      font-weight: 500;
    }
    .kp-devinette-zone {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 22px;
      flex-wrap: wrap;
      padding: 16px 0;
    }
    .kp-bloc {
      background: #fff;
      color: #1a1a1a;
      padding: 14px 20px;
      border: 1px solid #d4d4cf;
      border-radius: 6px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04);
      font-size: 13px;
      max-width: 260px;
      text-align: center;
      font-weight: 500;
    }
    .kp-bloc-ombre {
      background: #1a1a1a;
      color: #1a1a1a;
      letter-spacing: 4px;
    }
    .kp-ou {
      font-size: 22px;
      font-weight: 600;
      color: #888;
      letter-spacing: 2px;
    }
    .kp-categorie-hint {
      background: #fff;
      padding: 14px 26px;
      border: 1px solid #d4d4cf;
      border-radius: 6px;
      font-size: 14px;
      color: #1a1a1a;
    }
    .kp-categorie-hint strong { color: #1a1a1a; font-weight: 600; }
    .kp-timer {
      margin-top: 16px;
      text-align: center;
      font-size: 14px;
      color: #888;
      font-weight: 500;
    }

    /* GAME BOY FRAME (gardé en aperçu uniquement, c'est l'identité du contenu final) */
    .kp-gameboy-frame {
      max-width: 300px;
      margin: 22px auto;
      background: #d8d8d2;
      padding: 14px;
      border: 1px solid #b8b8a8;
      border-radius: 10px 10px 10px 50px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.06);
    }
    .kp-gameboy-screen {
      background: #c8d4a0;
      padding: 22px 14px;
      border: 1px solid #888;
      border-radius: 4px;
      min-height: 130px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .kp-gameboy-text {
      color: #2a3a1a;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      line-height: 1.6;
      text-align: center;
    }
    .kp-gameboy-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10px;
      padding: 6px;
    }
    .kp-gameboy-dpad {
      width: 24px; height: 24px;
      background: #555;
      color: #aaa;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      border-radius: 3px;
    }
    .kp-gameboy-buttons { display: flex; gap: 5px; }
    .kp-gameboy-buttons span {
      width: 18px; height: 18px;
      background: #a83b3b;
      border-radius: 50%;
      color: #fff;
      font-size: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* CHECKPOINT */
    .kp-checkpoint-card { padding: 22px; background: #fafaf7; }
    .kp-checkpoint-question {
      text-align: center;
      font-size: 15px;
      margin-bottom: 18px;
      color: #1a1a1a;
      font-weight: 500;
    }
    .kp-checkpoint-options {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 14px;
    }
    .kp-cp-oui, .kp-cp-non {
      padding: 14px;
      text-align: center;
      border: 1px solid;
      border-radius: 6px;
      font-weight: 600;
      font-size: 13px;
    }
    .kp-cp-oui { background: #f0f7f0; border-color: #b8d4b8; color: #2d5a2d; }
    .kp-cp-non { background: #faf0f0; border-color: #d4b8b8; color: #5a2d2d; }
    .kp-cp-oui small, .kp-cp-non small { font-weight: 400; font-size: 11px; opacity: 0.8; display: block; margin-top: 3px; }
    .kp-checkpoint-audio {
      text-align: center;
      font-size: 11px;
      font-style: italic;
      color: #777;
      padding: 8px;
      background: #fff;
      border-radius: 4px;
      border: 1px solid #e5e5e0;
    }

    /* BIBLIO */
    .kp-biblio-section {
      margin-bottom: 20px;
      padding: 18px;
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 8px;
    }
    .kp-biblio-section h2 {
      margin: 0 0 14px;
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
      padding-bottom: 8px;
      border-bottom: 1px solid #f0f0eb;
    }
    .kp-empty-text { font-size: 13px; color: #888; font-style: italic; }
    .kp-vars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 8px;
    }
    .kp-var-card {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 11px;
      background: #fafaf7;
      border: 1px solid #e5e5e0;
      border-radius: 5px;
      font-size: 13px;
    }
    .kp-var-card code {
      background: #1a1a1a;
      color: #fff;
      padding: 2px 6px;
      font-size: 11px;
      border-radius: 3px;
      font-family: 'SF Mono', Monaco, monospace;
    }
    .kp-blocs-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 5px;
    }
    .kp-blocs-list li {
      padding: 7px 11px;
      background: #fafaf7;
      border: 1px solid #e5e5e0;
      border-radius: 4px;
      font-size: 12px;
      color: #1a1a1a;
      font-family: 'SF Mono', Monaco, monospace;
    }
    .kp-felicits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 5px;
    }
    .kp-felicit-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 11px;
      background: #fafaf7;
      border: 1px solid #e5e5e0;
      border-radius: 4px;
      font-size: 12px;
      color: #888;
    }
    .kp-felicit-card.used { background: #f7faf7; border-color: #c8d8c8; color: #1a1a1a; }
    .kp-felicit-card strong { font-weight: 600; }
    .kp-rules-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .kp-rules-list li {
      padding: 7px 0;
      font-size: 13px;
      color: #444;
      border-bottom: 1px solid #f0f0eb;
    }
    .kp-rules-list li:last-child { border-bottom: none; }
    .kp-hint {
      margin-top: 12px;
      padding: 9px 12px;
      background: #fffbf0;
      border-left: 3px solid #f0d878;
      border-radius: 4px;
      font-size: 12px;
      color: #8a6500;
    }

    /* EXPORT */
    .kp-export-actions {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .kp-export-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 10px;
      margin-bottom: 20px;
    }
    .kp-export-stats > div {
      padding: 14px;
      background: #fff;
      border: 1px solid #e5e5e0;
      border-radius: 6px;
      text-align: center;
      font-size: 12px;
      color: #666;
    }
    .kp-export-stats strong {
      display: block;
      font-size: 22px;
      color: #1a1a1a;
      margin-bottom: 3px;
      font-weight: 600;
    }
    .kp-export-preview {
      width: 100%;
      min-height: 480px;
      padding: 16px;
      font-family: 'SF Mono', Monaco, 'Courier New', monospace;
      font-size: 12px;
      background: #fafaf7;
      color: #1a1a1a;
      border: 1px solid #e5e5e0;
      border-radius: 6px;
      line-height: 1.6;
    }

    /* === ZONE BRIEF LIBRE (génération AI) === */
    .kp-brief-zone {
      margin-bottom: 18px;
    }
    .kp-brief-toggle {
      width: 100%;
      padding: 12px 16px;
      background: linear-gradient(135deg, #fffbf0 0%, #fff5e0 100%);
      border: 1px dashed #d4a050;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 500;
      color: #856404;
      transition: all 0.15s;
    }
    .kp-brief-toggle:hover {
      background: linear-gradient(135deg, #fff5e0 0%, #ffe8c0 100%);
      border-color: #b8860b;
      color: #6c4f00;
    }
    .kp-brief-active {
      background: linear-gradient(135deg, #fffbf0 0%, #fff5e0 100%);
      border: 1px solid #d4a050;
      border-radius: 8px;
      padding: 14px 16px;
    }
    .kp-brief-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      color: #856404;
      font-size: 13px;
      flex-wrap: wrap;
    }
    .kp-brief-header strong {
      font-weight: 600;
      color: #6c4f00;
    }
    .kp-brief-hint {
      font-size: 11px;
      color: #aa8030;
      font-weight: 400;
      margin-left: 4px;
    }
    .kp-brief-close {
      margin-left: auto;
      background: transparent;
      border: none;
      color: #856404;
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
      padding: 0 6px;
      opacity: 0.6;
    }
    .kp-brief-close:hover { opacity: 1; }
    .kp-brief-textarea {
      width: 100%;
      padding: 10px 12px;
      font-family: inherit;
      font-size: 13px;
      background: #fff;
      border: 1px solid #d4a050;
      border-radius: 5px;
      color: #1a1a1a;
      resize: vertical;
      line-height: 1.5;
    }
    .kp-brief-textarea:focus {
      outline: none;
      border-color: #b8860b;
      box-shadow: 0 0 0 2px rgba(212, 160, 80, 0.2);
    }
    .kp-brief-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10px;
      gap: 10px;
      flex-wrap: wrap;
    }
    .kp-brief-status {
      font-size: 11px;
    }

    /* === BOUTON RÉGÉNÉRER === */
    .kp-regen-btn {
      background: #fffbf0;
      color: #856404;
      border: 1px solid #d4a050;
      padding: 4px 9px;
      font-family: inherit;
      font-size: 11px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 4px;
      transition: all 0.15s;
      font-weight: 500;
    }
    .kp-regen-btn:hover:not(:disabled) {
      background: #fff5e0;
      border-color: #b8860b;
      color: #6c4f00;
    }
    .kp-regen-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* === BADGE NAV API === */
    .kp-nav button.kp-nav-api-ok {
      background: #f0f7f0;
      color: #2d5a2d;
      border-color: #b8d4b8;
    }
    .kp-nav button.kp-nav-api-ok:hover {
      background: #e0f0e0;
    }
    .kp-nav button.kp-nav-api-missing {
      background: #fffbf0;
      color: #856404;
      border-color: #d4a050;
    }
    .kp-nav button.kp-nav-api-missing:hover {
      background: #fff5e0;
    }
  `;
}
