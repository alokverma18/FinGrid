module.exports = async function handler(req, res) {
  const symbol = req.query.symbol || 'AAPL';
  const range = req.query.range || '1mo';
  const interval = req.query.interval || '1d';

  try {
    const url =
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}` +
      `?range=${range}&interval=${interval}`;

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Yahoo API error',
        status: response.status
      });
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error('Yahoo fetch failed:', error);
    return res.status(500).json({ error: 'Yahoo fetch failed' });
  }
};
