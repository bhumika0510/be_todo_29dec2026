require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const PORT = process.env.PORT;
const URL = process.env.URL;
const DATABASE = process.env.DATABASE;
const COLLECTION = process.env.COLLECTION;

const app = express();
app.use(cors());
app.use(express.json());

const con = new MongoClient(URL);

app.post("/st", (req, res) => {       
        const con = new MongoClient(URL);
        const db = con.db(DATABASE);
        const coll = db.collection(COLLECTION);
        
        let doc = {"task":req.body.task};
        coll.insertOne(doc)
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });

});

app.get("/gt", (req, res) => {
        const con = new MongoClient(URL);
        const db = con.db(DATABASE);
        const coll = db.collection(COLLECTION);

        coll.find().toArray()
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });
});

app.delete("/dt", (req, res) => {       
        const con = new MongoClient(URL);
        const db = con.db(DATABASE);
        const coll = db.collection(COLLECTION);
        
        let doc = {"_id":new ObjectId(req.body._id)};
	console.log(doc);
        coll.deleteOne(doc)
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });

});


app.listen(PORT, () => {
        console.log("ready @ " + PORT);
});
