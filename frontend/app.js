async function loadVenues() {

    const response = await fetch(
        'http://localhost:5000/api/venues'
    );

    const venues = await response.json();

    let output = '';

    venues.forEach(venue => {

        output += `

        <div class="card">

            <a href="venue.html?id=${venue.id}">

                <img src="${venue.image}">

            </a>

            <h2>${venue.name}</h2>

            <p>${venue.sport}</p>

            <p>${venue.location}</p>

            <p>₹${venue.price}</p>

        </div>
        `;
    });

    document.getElementById('venues').innerHTML = output;
}

loadVenues();