export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ message: 'Method not allowed' });
  }

  const apiKey = globalThis.process.env.TMDB_API_KEY;
  if (!apiKey) {
    return response
      .status(500)
      .json({ message: 'TMDB_API_KEY is not configured.' });
  }

  const { query, page = '1' } = request.query;
  if (typeof query !== 'string' || !query.trim()) {
    return response
      .status(400)
      .json({ message: 'A movie search query is required.' });
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    query: query.trim(),
    page: String(page),
    language: 'en-US'
  });

  try {
    const tmdbResponse = await fetch(
      `https://api.themoviedb.org/3/search/movie?${params}`
    );
    const data = await tmdbResponse.json();
    return response.status(tmdbResponse.status).json(data);
  } catch {
    return response.status(502).json({ message: 'Could not reach TMDB.' });
  }
}
