# Recevoir les commandes : configuration

Le site enregistre chaque commande dans un tableur Google et vous prévient sur WhatsApp.
Tant que ces réglages ne sont pas faits, la page de paiement propose à la cliente
d'envoyer sa commande sur WhatsApp.

## 1. Le tableur Google (5 minutes)

1. Créez un tableur sur sheets.google.com, par exemple « Commandes Houleye ».
2. Menu **Extensions > Apps Script**. Effacez le contenu et collez celui de
   `docs/google-sheets-commandes.gs`.
3. Ligne `const SECRET = ...` : remplacez la valeur par un long mot de passe de votre choix.
4. **Déployer > Nouveau déploiement**, type **Application Web** :
   - Exécuter en tant que : **moi** ;
   - Qui a accès : **tout le monde**.
5. Autorisez l'accès quand Google le demande, puis copiez l'**URL de l'application Web**
   (elle se termine par `/exec`).

L'onglet « Commandes » se crée tout seul à la première commande.

## 2. L'alerte WhatsApp (CallMeBot, gratuit)

1. Suivez les instructions de la page WhatsApp sur callmebot.com : depuis le téléphone
   qui doit recevoir les alertes, envoyez le message d'autorisation au numéro indiqué.
2. CallMeBot vous répond avec votre **apikey**.

## 3. Les réglages du site (Lovable)

Dans les paramètres du projet Lovable, ajoutez ces secrets :

| Nom | Valeur |
| --- | --- |
| `ORDERS_SHEET_URL` | l'URL `/exec` de l'étape 1 |
| `ORDERS_SHEET_SECRET` | le mot de passe choisi à l'étape 1 |
| `CALLMEBOT_API_KEY` | l'apikey de l'étape 2 |
| `ORDER_ALERT_PHONE` | facultatif, par défaut `221774805106` |

Et pour le paiement en ligne :

| Nom | Valeur |
| --- | --- |
| `PAYTECH_API_KEY` / `PAYTECH_API_SECRET` | vos clés PayTech |
| `PAYTECH_ENV` | `prod` pour encaisser réellement |

## Ce qui se passe à chaque commande

- **À la livraison** : une ligne « À livrer, paiement à la livraison » et une alerte WhatsApp immédiate.
- **En ligne** : une ligne « Paiement en ligne en attente », puis, quand PayTech confirme,
  le statut passe à « Payée en ligne » et l'alerte WhatsApp part. Un paiement abandonné
  reste « en attente » : vous pouvez relancer la cliente.

Les prix sont recalculés par le serveur à partir du catalogue : une cliente ne peut pas
modifier le montant de sa commande.
