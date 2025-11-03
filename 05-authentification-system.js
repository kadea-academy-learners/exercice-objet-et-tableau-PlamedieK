// 1. Crée un tableau nommé `baseDeDonnees` qui contiendra des objets représentant des utilisateurs.
//    Chaque utilisateur doit avoir les propriétés suivantes :
//    - id: number (identifiant unique)
//    - nom: string
//    - email: string
//    - password: string
//    - estConnecte: boolean (indique si l'utilisateur est connecté)
//    - estBloque: boolean (indique si l'utilisateur est bloqué)

// 2. Écris une fonction `signUp(nom, email, password, confirmPassword)` qui :
//    - Vérifie si l'email existe déjà dans `baseDeDonnees`. Si oui, retourne un message d'erreur.
//    - Vérifie si `password` et `confirmPassword` sont identiques. Si non, retourne un message d'erreur.
//    - Sinon, ajoute le nouvel utilisateur à `baseDeDonnees` (avec un id unique, estConnecte à false, estBloque à false) et retourne l'objet utilisateur créé.

// 3. Écris une fonction `login(email, password)` qui :
//    - Recherche l'utilisateur correspondant à l'email dans `baseDeDonnees`.
//    - Si l'utilisateur n'existe pas ou si le mot de passe est incorrect, retourne un message d'erreur.
//    - Si l'utilisateur est bloqué (`estBloque` à true), retourne un message d'erreur spécifique.
//    - Sinon, met à jour `estConnecte` à true pour cet utilisateur et retourne l'objet utilisateur connecté.
// 1️⃣ Création de la base de données (tableau d'utilisateurs)
// 1️⃣ Création de la base de données (tableau d'utilisateurs)

const baseDeDonnees = [];

function signUp(nom, email, password, confirmPassword) {
  const userExist = baseDeDonnees.find(user => user.email === email);
  if(userExist){
    return "Erreur: cet email existe déjà";
  }
  if(password !== confirmPassword){
    return "Erreur: les mots de passe ne correspondent pas";
  }
  const createNewUser = {
     id: baseDeDonnees.length + 1,
      nom: nom,
      email: email,
      password: password,
      estConnecte: false,
      estBloque: false,
    };

    baseDeDonnees.push(createNewUser);

    return createNewUser;
}

function login(email, password){
  const loginUser = baseDeDonnees.find(user => user.email === email);

  if (!loginUser){
    return "Erreur: utilisateur non trouvé";
  }

  if(loginUser.estBloque)
    {
    return "Erreur: utilisateur bloqué";
  }
  if (loginUser.password !== password) {
     return "Erreur: mot de passe incorrect";
  }

  loginUser.estConnecte = true;
  return loginUser;
  
}

function logout(email){
  const loginUser = baseDeDonnees.find(user=>user.email === email);
  if(!loginUser){
    return "Erreur: utilisateur non trouvé";
  }

  if(!loginUser.estConnecte){
    return "Erreur: l'utilisateur n'est pas connecté";
  }
  loginUser.estConnecte = false;
  return `${loginUser.nom} s'est déconnecté avec succès`;
}

function blockUser(email){
  const loginUser = baseDeDonnees.find(user => user.email === email);
  if(!loginUser) {
     return "Erreur: utilisateur non trouvé";
  }

  loginUser.estBloque = true;
  loginUser.estConnecte = false;

    return `${loginUser.nom} a été bloqué`;
}

console.log(signUp("Alice", "alice@email.com", "mdp123", "mdp123"));
console.log(signUp("Bob", "bob@email.com", "autre", "autre"));
console.log(signUp("Charlie", "charlie@email.com", "secret", "secret"));
console.log(login("charlie@email.com", " 1234"));
console.log(blockUser("bob@email.com"));
console.log(login("bob@email.com","abcd"));
console.log(logout("alice@email.com"));


module.exports = {
  baseDeDonnees, signUp, login, logout, blockUser,
};