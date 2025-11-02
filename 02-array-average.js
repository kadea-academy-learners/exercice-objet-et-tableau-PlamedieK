// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

const notes = [12, 8, 15, 9, 10];
function averageNote (notes) {
    let somme = 0;
    
    for (i=0; i < notes.length; i++){
        somme = somme + notes[i];
    }
    const moyenne = somme / notes.length;

    moyenne >= 10 ? console.log("Réussi") : console.log("Echec");
}

averageNote(notes);