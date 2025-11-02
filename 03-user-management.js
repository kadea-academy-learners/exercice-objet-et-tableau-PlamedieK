// Crée une fonction whoIsAdmin qui affiche les noms des utilisateurs qui sont admin qui prends en paramètre un tableau d'objet d'utilisateurs .
// Chaque objet utilisateur a les propriétés suivantes :
// - nom (string)
// - age (number)
// - estAdmin (boolean)
// La fonction doit retourner un tableau contenant les noms des utilisateurs qui sont admin.
// Déclaration de la fonction whoIsAdmin
function whoIsAdmin(utilisateurs) {
  return utilisateurs
    .filter(utilisateur => utilisateur.estAdmin === true)
    .map(utilisateur => utilisateur.nom);
}

// Exemple d'utilisation :
const users = [
  { nom: "Plamedie", age: 25, estAdmin: true },
  { nom: "Jean", age: 30, estAdmin: false },
  { nom: "Alice", age: 22, estAdmin: true },
  { nom: "Marc", age: 27, estAdmin: false }
];

// Appel de la fonction
const admins = whoIsAdmin(users);

// Affichage du résultat
console.log(admins); // ["Plamedie", "Alice"]

// function whoIsAdmin(user) {
//     const Admin = [];
     
//     for(i =0; i=user.length; i++) {
//         const users = user[i];

//         if (user.estAdmin === true ){
//             Admin.push(user.nom)
//         }
//     }
//     return Admin;
// }

// const userss = [
//   { nom: "Plamedie", age: 25, estAdmin: true },
//   { nom: "Jean", age: 30, estAdmin: false },
//   { nom: "Alice", age: 22, estAdmin: true },
//   { nom: "Marc", age: 27, estAdmin: false }
// ];

// let test = whoIsAdmin(userss);

// console.log(test);