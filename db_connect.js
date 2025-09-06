import mysql from "mysql"

export class DBConnection {
    constructor() {
        this.db = mysql.createConnection({
            host: "localhost",
            user: "test",
            password: "123456",
            database: "exercicio4"
        });

        this.db.connect((err) => {
            if (err) {
                console.error("Error connecting MySQL:", err);
                return;
            }
            console.log("Connected MySQL!");
        });
    }

    execute(query) {
        return new Promise((resolve, reject) => {
            this.db.query(query, (err, results) => {
                if (err) {
                    console.error("Query error:", err);
                    return reject(err);
                }
                resolve(results);
            });
        });
    }
}