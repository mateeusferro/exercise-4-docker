import express from "express"
import { DBConnection } from "./db_connect.js"
const app = express()
const port = process.env.PORT || 8080

app.get('/', async (req, res) => {
    const db = new DBConnection();

    try {
        const results = await db.execute("SELECT * FROM pessoa");
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json("Error while retrieving the people");
    }
})

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})