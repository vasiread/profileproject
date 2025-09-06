const mysql = require("mysql2");
const bodyparser = require("body-parser");
const cors = require("cors");
const express = require("express");
const bcrypt = require("bcrypt");

const PORT = 8000;

const app = express();
app.use(cors());

app.use(bodyparser.json());
app.use(bodyparser.urlencoded({
    extended: true
}));

const connectivity = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Mysql#7",
    database: "reactdb",

})


connectivity.connect((error) => {
    if (error) {
        console.log(error)
    } else {
        console.log("DB connected")
    }
});



app.post("/registerdata", async (req, res) => {
    const {
        firstname,
        email,
        password
    } = req.body;
    const querypost = "insert into registerinfo (firstname,email,password) values(?,?,?)";

    try {
        const gensalt = 5;
        const encrpt = await bcrypt.hash(password, gensalt);

        connectivity.query(querypost, [firstname, email, encrpt], (error, result) => {
            if (error) {
                console.log("Error Posting Details", error);
                res.json(error)
            } else {
                res.json(result);

            }
        })
    } catch (error) {
        console.log(error)
    }




})
app.post("/emailavailability", (req, res) => {

    const newEmail = req.body.email;
    const emailavailquery = 'select email from registerinfo where email = ?';
    connectivity.query(emailavailquery, [newEmail], (error, result) => {
        if (error) {
            console.log("There is an issue with email retrieving",error)
        } else {
            console.log(result)
            res.json(result)
        } 
    })
    
})

app.post("/checklogin", async (req, res) => {
    
    const { email, password } = req.body;
    console.log("emailpassword"+email+password)

    const sqlQuery = "select * from registerinfo where email = ?";
    console.log(email)
    connectivity.query(sqlQuery, [email], (err, result) => {
        if (err) {
            console.log(err)
        }
        else if (result && result.length > 0) {
           
            const accessbcryptpassword = result[0].password;
            bcrypt.compare(password, accessbcryptpassword , (err, match) => {
                if (err) {
                    console.log(err)
                }
                else if (match) {
                    console.log("Login Successfull") 
                    res.json(result) 
                } else {
                    console.log("Login Failed")
                }
                
            })
            
        }
    })
})

app.listen(PORT, () => {
    console.log(PORT + " is connected");

})