const articles = [
    { id: 1, title: "Articolo 1", description: "Descrizione breve dell'articolo 1." },
    { id: 2, title: "Articolo 2", description: "Descrizione breve dell'articolo 2." },
    { id: 3, title: "Articolo 3", description: "Descrizione breve dell'articolo 3." },
    { id: 4, title: "Articolo 4", description: "Descrizione breve dell'articolo 4." },
    { id: 5, title: "Articolo 5", description: "Descrizione breve dell'articolo 5." },
    { id: 6, title: "Articolo 6", description: "Descrizione breve dell'articolo 6." },
    { id: 7, title: "Articolo 7", description: "Descrizione breve dell'articolo 7." },
    { id: 8, title: "Articolo 8", description: "Descrizione breve dell'articolo 8." },
    { id: 9, title: "Articolo 9", description: "Descrizione breve dell'articolo 9." },
];

const add_button = document.querySelector('.add-btn');
const reset_button = document.querySelector('.reset-btn');
const articles_section = document.querySelector('.article-section');
let index = 0;

add_button.addEventListener('click', () => {
    const extracted_articles = articles.slice(index, index + 3);

    if (extracted_articles.length === 0) {
        alert('Articoli Finiti');

        add_button.style.display = 'none';
    } else {
        extracted_articles.forEach(article => {
            const single_article = document.createElement("div");
            single_article.classList.add('card');

            single_article.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title">${article.title}</h5>
                    <p class="card-text">${article.description}</p>
                </div>
                `

            articles_section.appendChild(single_article);
        })

        index += 3;
    }
})

reset_button.addEventListener('click', () => {
    index = 0;
    add_button.style.display = 'block';
    articles_section.innerHTML = '';
})