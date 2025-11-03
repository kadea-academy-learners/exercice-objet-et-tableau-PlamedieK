// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

const notes = [12, 8, 15, 9, 10];
function averageNote (notes) {
   const total = notes.reduce((sum, note) => sum + note, 0);

   const  moyenne = total / notes.length;

   if (moyenne >= 10) {
     return "Réussi";
   }
   else {
    return "Échoué";
   }
}

console.log(averageNote(notes));

module.exports = {
    averageNote,
};