const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

let cachedList = null;
let cachedAt = 0;
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hora

async function fetchAllPokemonList() {
  const now = Date.now();
  if (cachedList && (now - cachedAt) < CACHE_TTL_MS) return cachedList;

  const url = 'https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0';
  const resp = await axios.get(url);
  cachedList = resp.data.results || [];
  cachedAt = now;
  return cachedList;
}

app.get('/pokemon', async (req, res) => {
  const { name } = req.query;
  try {
    if (!name) {
      const resp = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=100');
      return res.json(resp.data);
    }

    const q = String(name).trim().toLowerCase();

    try {
      const exact = await axios.get(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(q)}`);
      return res.json({ type: 'exact', count: 1, results: [exact.data] });
    } catch (err) {
      // continuar con búsqueda parcial
    }

    const list = await fetchAllPokemonList();
    const matches = list.filter(p => p.name.includes(q));
    const LIMIT = 50;
    const limited = matches.slice(0, LIMIT).map(p => ({ name: p.name, url: p.url }));

    return res.json({ type: 'partial', query: q, count: matches.length, results: limited });
  } catch (error) {
    console.error('Error /pokemon', error?.message || error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
