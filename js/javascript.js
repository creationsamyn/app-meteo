function buscarClima() {
    const ciudad = document.getElementById('ciudad').value.trim();

    if (ciudad === "") {
        alert("Veuillez entrer une ville");
        return;
    }

    const apiKey = '89e80e19d3d47959ac85899541b22548';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=fr`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const resultado = document.getElementById('resultado');

            if (data.cod === 200) {
                const icono = data.weather[0].icon;
                const iconoUrl = `http://openweathermap.org/img/wn/${icono}@2x.png`;

                resultado.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="${iconoUrl}" alt="Icône météo">
            <p><strong>🌡 Température :</strong> ${data.main.temp} °C</p>
            <p><strong>🌤 Conditions :</strong> ${data.weather[0].description}</p>
          `;
            } else {
                resultado.innerHTML = `<p>Ville introuvable 😢</p>`;
            }
        })
        .catch(error => {
            console.error('Erreur lors de la récupération des données météo :', error);
        });
}
