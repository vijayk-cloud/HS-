const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS || '';

const OBJECT_TYPE = 'contacts';
const HUBSPOT_API_BASE = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
const PROPERTIES = 'firstname,lastname,email,phone';

const getHeaders = () => ({
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
});

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom object data. Pass this data along to the front-end and create a new pug template in the views folder.
app.get('/', async (req, res) => {
    const url = `${HUBSPOT_API_BASE}?properties=${PROPERTIES}`;

    try {
        const resp = await axios.get(url, { headers: getHeaders() });
        const records = resp.data.results || [];
        res.render('homepage', {
            title: 'Contacts | HubSpot Practicum',
            records
        });
    } catch (error) {
        console.error('Error fetching contacts:', error.response?.data || error.message);
        res.status(500).send('Error retrieving contact data from HubSpot.');
    }
});

// TODO: ROUTE 2 - Create a new app.get route for the form to create or update new custom object data. Send this data along in the next route.
app.get('/update-cobj', async (req, res) => {
    const { id } = req.query;

    try {
        if (id) {
            const url = `${HUBSPOT_API_BASE}/${id}?properties=${PROPERTIES}`;
            const resp = await axios.get(url, { headers: getHeaders() });
            return res.render('updates', {
                title: 'Update Contact | Integrating With HubSpot I Practicum',
                record: resp.data
            });
        }

        res.render('updates', {
            title: 'Create Contact | Integrating With HubSpot I Practicum',
            record: null
        });
    } catch (error) {
        console.error('Error loading form:', error.response?.data || error.message);
        res.status(500).send('Error loading contact form.');
    }
});

// TODO: ROUTE 3 - Create a new app.post route for the custom objects form to create or update your custom object data. Once executed, redirect the user to the homepage.
app.post('/update-cobj', async (req, res) => {
    const { id, firstname, lastname, email, phone } = req.body;

    const payload = {
        properties: {
            firstname,
            lastname,
            email,
            phone
        }
    };

    try {
        if (id) {
            await axios.patch(`${HUBSPOT_API_BASE}/${id}`, payload, { headers: getHeaders() });
        } else {
            await axios.post(HUBSPOT_API_BASE, payload, { headers: getHeaders() });
        }
        res.redirect('/');
    } catch (error) {
        console.error('Error saving contact:', error.response?.data || error.message);
        res.status(500).send('Error saving contact data to HubSpot.');
    }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));
