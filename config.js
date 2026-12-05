// Réglages de la page Christmas Contest
window.CONTEST_CONFIG = {
  // Code demandé pour ouvrir l'onglet « Saisie » (à changer !). Laisse "" pour ne pas en demander.
  pin: "2026",
  // URL de ta base Firebase Realtime Database, sans / à la fin. Laisse "" pour le mode un seul appareil.
  // Exemple : "https://christmas-contest-default-rtdb.europe-west1.firebasedatabase.app"
  firebaseUrl: "https://christmas-contest-56c62-default-rtdb.europe-west1.firebasedatabase.app",
  // Fréquence de synchronisation entre appareils, en secondes
  pollSeconds: 4,
  // Nom du dossier de données dans la base (change-le pour repartir de zéro)
  dataKey: "christmas-contest-2026"
};
