const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/venues', (req, res) => {

    const venues = JSON.parse(
        fs.readFileSync('./data/venues.json')
    );

    res.json(venues);
});

app.get('/api/venue/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const venues = JSON.parse(
        fs.readFileSync('./data/venues.json')
    );

    const bookings = JSON.parse(
        fs.readFileSync('./data/bookings.json')
    );

    const reviews = JSON.parse(
        fs.readFileSync('./data/reviews.json')
    );

    const venue = venues.find(v => v.id === id);

    const venueBookings =
        bookings.filter(b => b.venueId === id);

    const venueReviews =
        reviews.filter(r => r.venueId === id);

    res.json({

        venue,

        bookings: venueBookings,

        reviews: venueReviews
    });
});

app.post('/api/bookings', (req, res) => {

    const bookings = JSON.parse(
        fs.readFileSync('./data/bookings.json')
    );

    bookings.push(req.body);

    fs.writeFileSync(
        './data/bookings.json',
        JSON.stringify(bookings, null, 2)
    );

    res.json({
        message: 'Venue Booked'
    });
});

app.listen(5000, () => {

    console.log('Server running on port 5000');
});