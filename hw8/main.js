const apikey = document.getElementById("apikey");
const form = document.getElementById("form");
const searchTerm = document.getElementById("searchInput");
const articleList = document.getElementById("articleList");

let baseUrl = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=`;

form.addEventListener("submit", async () => {
    console.log("yo", apikey.value, searchTerm.value);
    articleList.innerHTML = "";
    const res = await fetch(
        `${baseUrl}${searchTerm.value}&api-key=${apikey.value}`,
    );
    console.log(res);

    if (res.ok) {
        const articles = await res.json();
        console.log(articles);
        for (const a of articles.response.docs) {
            articleList.insertAdjacentHTML(
                "beforeend",
                `
            <article>
                <a href="${a.web_url}">
                   <h2>${a.headline.main}</h2> 
                    <p>${a.abstract}</p>
                </a>
            </article>

            `,
            );
        }
    } else {
        articleList.appendChild("<p>Error, please input your API key.</p>");
    }
});
