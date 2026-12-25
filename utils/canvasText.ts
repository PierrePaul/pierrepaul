// Labels, help text and badges come from the Drupal modules themselves: keep them exact.
export const canvasText = {
  en: {
    locale: 'en-CA', look: 'Look at the page', inCanvas: 'In Canvas', settings: 'Settings', select: 'Select',
    published: 'Published', nowShown: 'On the page', nothing: 'no scheduled or restricted content',
    note: 'A simplified recreation of the Drupal Canvas editor. Nothing is saved.',
    schedule: {
      views: { visitor: 'As a visitor' }, component: 'Scheduled', page: 'Opening hours', path: '/opening-hours',
      heading: 'Opening hours', body: 'Monday to Friday, 9:00 to 18:00.\nSaturday, 10:00 to 16:00.',
      today: 'Pretend today is',
      pub: 'Publish date', pubHelp: 'Optional. The content is hidden before this moment.',
      unpub: 'Unpublish date', unpubHelp: 'Optional. The content is hidden from this moment on.',
      items: [['Closed for the holidays', 'We are back on Monday, January 4.'], ['Winter book club', 'Registration is open until all seats are taken.']],
      none: 'Shown. No dates set.', open: 'Shown. No end date.', never: 'Never shown. The unpublish date must be after the publish date.',
      hiddenUntil: 'Hidden until ', shownUntil: 'Shown until ', hiddenSince: 'Hidden since '
    },
    roles: {
      views: { anonymous: 'As anonymous', member: 'As a member', editor: 'As an editor' }, component: 'Role visibility',
      page: 'Community home', path: '/community', heading: 'Community', body: 'Read, comment and share with other readers.',
      role: 'User role', roleHelp: 'Leave empty to show the content to everyone.', all: 'Everyone',
      hide: 'Hide from the selected role', hideHelp: 'By default, only users with the selected role see the content.',
      names: { anonymous: 'Anonymous', member: 'Member', editor: 'Editor' },
      items: [['Join our community', 'Create a free account to save articles and follow your favorite authors.'], ['Your reading list', 'Pick up where you left off and explore your saved articles.'], ['Internal notice', 'Content freeze this Friday at noon.']],
      everyone: 'Visible to everyone', only: (r: string) => `Visible only to ${r.toLowerCase()}`, from: (r: string) => `Hidden from ${r.toLowerCase()}`
    }
  },
  fr: {
    locale: 'fr-CA', look: 'Regarder la page', inCanvas: 'Dans Canvas', settings: 'Paramètres', select: 'Sélectionner',
    published: 'Publié', nowShown: 'Sur la page', nothing: 'aucun contenu planifié ou restreint',
    note: 'Une version simplifiée de l’éditeur Drupal Canvas. Rien n’est enregistré.',
    schedule: {
      views: { visitor: 'En visite' }, component: 'Planifié', page: 'Heures d’ouverture', path: '/heures-ouverture',
      heading: 'Heures d’ouverture', body: 'Du lundi au vendredi, de 9 h à 18 h.\nLe samedi, de 10 h à 16 h.',
      today: 'Imaginons qu’on est le',
      pub: 'Date de publication', pubHelp: 'Facultatif. Le contenu est masqué avant ce moment.',
      unpub: 'Date de dépublication', unpubHelp: 'Facultatif. Le contenu est masqué à partir de ce moment.',
      items: [['Fermé pour les Fêtes', 'De retour le lundi 4 janvier.'], ['Club de lecture d’hiver', 'Inscriptions ouvertes jusqu’à ce que ce soit complet.']],
      none: 'Visible. Aucune date définie.', open: 'Visible. Aucune date de fin.', never: 'Jamais visible. La date de dépublication doit suivre la date de publication.',
      hiddenUntil: 'Masqué jusqu’au ', shownUntil: 'Visible jusqu’au ', hiddenSince: 'Masqué depuis le '
    },
    roles: {
      views: { anonymous: 'En anonyme', member: 'Comme membre', editor: 'À la rédaction' }, component: 'Visibilité par rôle',
      page: 'Accueil communauté', path: '/communaute', heading: 'Communauté', body: 'Lisez, commentez et échangez avec d’autres lecteurs.',
      role: 'Rôle de l’utilisateur', roleHelp: 'Laissez ce champ vide pour afficher le contenu à tout le monde.', all: 'Tout le monde',
      hide: 'Masquer pour le rôle sélectionné', hideHelp: 'Par défaut, seules les personnes ayant le rôle sélectionné voient le contenu.',
      names: { anonymous: 'Anonyme', member: 'Membre', editor: 'Rédaction' },
      items: [['Joignez-vous à nous', 'Créez un compte gratuit pour garder des articles et suivre vos auteurs préférés.'], ['Votre liste de lecture', 'Reprenez où vous étiez et retrouvez vos articles.'], ['Avis interne', 'Gel du contenu ce vendredi à midi.']],
      everyone: 'Visible pour tout le monde', only: (r: string) => `Visible uniquement pour le rôle ${r}`, from: (r: string) => `Masqué pour le rôle ${r}`
    }
  }
};
