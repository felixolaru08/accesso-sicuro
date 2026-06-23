function controllaPassword() {
    // Prendiamo il testo scritto dall'utente
    const password = document.getElementById("passwordInput").value;

    // Eseguiamo i controlli RegEx
    const haLunghezza = password.length >= 16;
    const haMaiuscola = /[A-Z]/.test(password);
    const haMinuscola = /[a-z]/.test(password);
    const haNumero = /[0-9]/.test(password);
    const haSimbolo = /[^A-Za-z0-9]/.test(password);

    // Aggiorniamo la grafica per ogni regola
    aggiornaStato("reqLunghezza", haLunghezza);
    aggiornaStato("reqMaiuscola", haMaiuscola);
    aggiornaStato("reqMinuscola", haMinuscola);
    aggiornaStato("reqNumero", haNumero);
    aggiornaStato("reqSimbolo", haSimbolo);

    // Se tutte le regole sono rispettate, sblocca il pulsante
    const pulsante = document.getElementById("btnAccedi");
    if (haLunghezza && haMaiuscola && haMinuscola && haNumero && haSimbolo) {
        pulsante.disabled = false;
    } else {
        pulsante.disabled = true;
    }
}

// Funzione di supporto per cambiare colore e testo ai requisiti
function aggiornaStato(idElemento, rispettaRegola) {
    const elemento = document.getElementById(idElemento);
    if (rispettaRegola) {
        elemento.className = "valido";
        // Sostituiamo la X con il segno di spunta
        elemento.innerText = elemento.innerText.replace("✖", "✔");
    } else {
        elemento.className = "errore";
        elemento.innerText = elemento.innerText.replace("✔", "✖");
    }
}

// Cosa succede quando si clicca su Accedi
function accedi() {
    alert("Password sicura! Accesso consentito.");
}