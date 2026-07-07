const CLICKUP_API_KEY = process.env.CLICKUP_API_KEY;
const BASE = 'https://api.clickup.com/api/v2';

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': 'https://spissoni.github.io',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { method, path, body } = JSON.parse(event.body || '{}');
    const res = await fetch(`${BASE}${path}`, {
      method: method || 'GET',
      headers: {
        'Authorization': CLICKUP_API_KEY,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
