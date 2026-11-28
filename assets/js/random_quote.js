async function fetchQuotes() {
    try {
        const response = await fetch('/quotes.json');

        if (!response.ok) {
            throw new Error('Could not fetch the quotes file');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching quotes:', error.message);
        return [];
    }
}

async function getRandomQuote() {
    try {
        const quotes = await fetchQuotes();

        if (quotes.length > 0) {
            const randomIndex = Math.floor(Math.random() * quotes.length);
            return quotes[randomIndex];
        }

        return null;
    } catch (error) {
        console.error('Error getting random quote:', error.message);
        return null;
    }
}

document.addEventListener('DOMContentLoaded', async function() {
    const quoteText = document.getElementById('random-quote-text');
    const quoteAuthor = document.getElementById('random-quote-author');

    const randomQuote = await getRandomQuote();

    if (randomQuote) {
        quoteText.textContent = randomQuote.quote;
        quoteAuthor.textContent = randomQuote.author;
    }
});
