//* In questo esercizio, utilizzerai Promise.all() per creare la funzione getDashboardData(query),
//* che accetta una città come input e recupera simultaneamente:
//* Nome completo della città e paese da  /destinations?search=[query]
//* (result.name, result.country, nelle nuove proprietà city e country).
//* Il meteo attuale da /weathers?search={query}
//* (result.temperature e result.weather_description nella nuove proprietà temperature e weather).
//* Il nome dell’aeroporto principale da /airports?search={query}
//* (result.name nella nuova proprietà airport).
//* Utilizzerai Promise.all() per eseguire queste richieste in parallelo e poi restituirai un oggetto con i dati aggregati.
//* Scrivi la funzione getDashboardData(query), che deve:
//* Essere asincrona (async).
//* Utilizzare Promise.all() per eseguire più richieste in parallelo.
//* Restituire una Promise che risolve un oggetto contenente i dati aggregati.
//* Stampare i dati in console in un messaggio ben formattato.
//* Testa la funzione con la query "london"
// * getDashboardData('london')
// *     .then(data => {
// *         console.log('Dasboard data:', data);
// *         console.log(
// *             `${data.city} is in ${data.country}.\n` +
// *             `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n`+
// *             `The main airport is ${data.airport}.\n`
// *         );
// *     })
// *     .catch(error => console.error(error));

const UrlApi = "http://localhost:3333";

async function fetchJson(url) {
  const response = await fetch(url);
  const obj = await response.json();
  return obj;
}

async function getDashboardData(query) {
  try {
    const cityResponce = await fetchJson(`${UrlApi}/destinations?search=${query}`);

    const weatherResponce = await fetchJson(`${UrlApi}/weathers?search=${query}`);
    const airportResponce = await fetchJson(`${UrlApi}/airports?search=${query}`);

    const promessa = await Promise.all([cityResponce, weatherResponce, airportResponce]);

    const destination = cityResponce[0];
    const weather = weatherResponce[0];
    const airport = airportResponce[0];

    return {
      city: destination ? destination.name : null,
      country: destination ? destination.country : null,
      temperature: weather ? weather.temperature : null,
      weather: weather ? weather.weather_description : null,
      airport: airport ? airport.name : null,
    };
  } catch (err) {
    if (err) {
      throw new Error(`Errore nell'eseguzione della Promise: ${err.message}`);
    }
  }
}

getDashboardData("london")
  .then((data) => {
    console.log("Dasboard data:", data);
    let frase = "";
    if (data.city && data.country) {
      frase += `${data.city} is in ${data.country}.\n`;
    }
    if (data.temperature && data.weather) {
      frase += `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n`;
    }
    if (data.airport) {
      frase += `The main airport is ${data.airport}.\n`;
    }
    console.log(frase);
  })
  .catch((error) => console.error(error));
