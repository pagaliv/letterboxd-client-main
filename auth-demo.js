const Client = require('./dist/index.js').default;

async function main() {
  const apiKey = process.env.LETTERBOXD_API_KEY;
  const apiSecret = process.env.LETTERBOXD_API_SECRET;
  const username = process.env.LETTERBOXD_USERNAME;
  const password = process.env.LETTERBOXD_PASSWORD;

  if (!apiKey || !apiSecret || !username || !password) {
    console.error('Faltan variables de entorno. Copia .env.example a .env y rellena los valores.');
    process.exit(1);
  }

  const client = new Client(apiKey, apiSecret);
  const result = await client.auth.requestAuthToken(username, password);

  console.log('status:', result.status);
  console.log('token:', result.data?.access_token);
}

main().catch(error => {
  console.error('Error al autenticar:', error);
  process.exit(1);
});
