function searchAQI() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    const url = `http://localhost:8080/api/aqi/${city}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.status === "error") {
                document.getElementById("result").innerHTML =
                    "<h3>City not found</h3>";
                return;
            }

            const aqi = data.data.aqi;
            const location = data.data.city.name;
            const pollutants = data.data.iaqi;

            let pollutantHTML = "";
            for (let key in pollutants) {
                pollutantHTML += `<li>${key.toUpperCase()} : ${pollutants[key].v}</li>`;
            }

            document.getElementById("result").innerHTML = `
                <h2>${location}</h2>
                <h3>AQI : ${aqi}</h3>
                <h4>Pollutants</h4>
                <ul>${pollutantHTML}</ul>
            `;
        })
        .catch(error => {
            document.getElementById("result").innerHTML =
                "<h3>Error fetching data</h3>";
        });
}
