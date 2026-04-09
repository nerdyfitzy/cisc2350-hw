const apikey = document.getElementById("apikey").value
const form = document.getElementById("form")
const searchTerm = document.getElementById("searchInput").value
const articleList = document.getElementById("articleList")

let baseUrl = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=`

form.on('submit', async () => {
    articleList.innerHTML = ''
    const res = await fetch(`${baseUrl}${searchTerm}&api-key=${apikey}`)

    if (res.ok) {
        const articles = res.body
        for (const a of articles.response.docs) {
            articleList.appendChild(`
            <article>
                <a href="${a.web_url}">
                   <h2>${a.headline.main}</h2> 
                    <p>${a.abstract}</p>
                </a>
            </article>

            `)
        }
    } else {
        articleList.appendChild("<p>Error, please input your API key.</p>")
    }
})
