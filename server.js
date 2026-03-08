const express = require('express');
require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const client = new MongoClient(process.env.MONGO_URI);

async function connectarDB() {
    try {
        await client.connect();
        const db = client.db('meteoDB');
        const alertesCol = db.collection('alertes');
        console.log('Connectat a MongoDB Atlas');

        app.get('/api/alertes', async (req, res) => {
            const resultat = await alertesCol.find().toArray();
            res.json(resultat);
        });

        app.post('/api/alertes', async (req, res) => {
            const resultat = await alertesCol.insertOne(req.body);
            res.status(201).json(resultat);
        });

        app.put('/api/alertes/:id', async (req, res) => {
            const id = req.params.id;
            await alertesCol.updateOne(
                { _id: new ObjectId(id) },
                { $set: req.body }
            );
            res.json({ missatge: 'Actualitzat' });
        });

        app.delete('/api/alertes/:id', async (req, res) => {
            const id = req.params.id;
            await alertesCol.deleteOne({ _id: new ObjectId(id) });
            res.json({ missatge: 'Eliminat' });
        });

    } catch (err) {
        console.error('Error connectant a Mongo:', err);
    }
}

connectarDB();

app.listen(process.env.PORT || 3000, () => {
    console.log('Servidor a http://localhost:' + (process.env.PORT || 3000));
});

