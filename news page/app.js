document.addEventListener('DOMContentLoaded', () => {
    const newsContainer = document.getElementById('newsContainer');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // **Replace with your News API Key**
    const API_KEY = 'e554e8dec0654761924aa1968cd0f161';
    const BASE_URL = 'https://newsapi.org/v2/everything?';

    async function fetchNews(query) {
        // News API requires the 'q' parameter for the query
        const url = `${BASE_URL}q=${encodeURIComponent(query)}&apiKey=${API_KEY}`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            displayNews(data.articles);
        } catch (error) {
            console.error('Error fetching news:', error);
            newsContainer.innerHTML = '<p>Failed to load news. Please try again later.</p>';
        }
    }

    function displayNews(articles) {
        newsContainer.innerHTML = ''; // Clear previous articles
        if (articles.length === 0) {
            newsContainer.innerHTML = '<p>No articles found for this topic.</p>';
            return;
        }

        articles.forEach(article => {
            const articleDiv = document.createElement('div');
            articleDiv.className = 'news-article';
            
            // Handle missing image
            const imageURL = article.urlToImage || 'https://via.placeholder.com/400x200?text=No+Image';

            articleDiv.innerHTML = `
                <img src="${imageURL}" alt="${article.title}" class="article-image">
                <h3>${article.title}</h3>
                <p>${article.description || 'No description available.'}</p>
                <a href="${article.url}" target="_blank" class="read-more">Read Full Article</a>
            `;
            newsContainer.appendChild(articleDiv);
        });
    }

    // Initial load: fetch general cybersecurity news
    fetchNews('cybersecurity');

    // Event listener for the search button
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            fetchNews(query);
            // Clear active state from filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
        }
    });

    // Event listeners for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');
            
            const keyword = button.dataset.keyword;
            fetchNews(keyword);
            searchInput.value = ''; // Clear the search input
        });
    });
});
