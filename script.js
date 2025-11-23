document.addEventListener('DOMContentLoaded', function(){
    async function getCountryInfo(){
        const name = document.querySelector('#input').value.trim();
        const status = document.querySelector('#status');
        status.innerText = 'Loading...';

        try{
            const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
            const data = await response.json();
            const country = data[0];

            const languages = Object.values(country.languages || {}).join(`, `);

            document.querySelector('#countryName').innerHTML = `${country.name.common}`;
            document.querySelector('#countryFlag').innerHTML = `<img src="${country.flags.png}" alt="Flag of ${country.name.common}">`;
            document.querySelector('#countryCapital').innerHTML = `Capital: ${country.capital}`;
            document.querySelector('#countryRegion').innerHTML = `Region: ${country.region}`
            document.querySelector('#countryPopulation').innerHTML = `Population: ${country.population.toLocaleString()}`;
            document.querySelector('#countryLanguages').innerHTML = `Languages: ${languages}`
            status.innerText = '';

        } catch(error){
            status.innerText = `Error: ${error.message}`       
        }
    }

    document.querySelector('#buttonSearch').addEventListener('click', function(){
        getCountryInfo();
    })
})