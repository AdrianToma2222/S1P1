// EXTRA Crea con JavaScript la funzionalità per rimuovere il link "twitter" sotto alla sezione "Altro" nell'elemento "aside". Deve avvenire al caricamento della pagina, automticamente.
document.querySelectorAll("aside div:last-of-type li").forEach((li) => {
    if (li.textContent.trim() === "Twitter") li.remove();
});
// EXTRA Crea con JavaScript la funzionalità per rimuovere il corrispondente elemento padre dal DOM cliccando sul link "Continua a leggere".
document.querySelectorAll("a").forEach((a) => {
    if (a.textContent.includes("Continua a leggere")) {
        a.onclick = (e) => {
            e.preventDefault();
            a.parentElement.remove();
        };
    }
});
// EXTRA Crea con JavaScript la funzionalità per creare un alert col nome dell'autore ogni volta che il cursore passa sopra l'autore del post.
document.querySelectorAll(".blog-post-meta a").forEach((author) => {
    author.addEventListener("mouseenter", () => alert(author.textContent));
});