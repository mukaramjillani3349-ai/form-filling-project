const express= require("express")
const app = express();
const {Pool}= require('pg')
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(express.static(__dirname));

const pool = new Pool({
host : "localhost",
user : "postgres",
password : "Buggatichiron1.",
database : "mj_studios",
port : 5432
}) ;
app.post ("/signup", async (req,res) =>{
 const {username, email, password} = req.body;
    try{
        const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
 if(result.rows.length > 0){
         return res.send("Email exists");
    }
 await pool.query("INSERT INTO users(username, email, password) VALUES($1, $2, $3)",[username, email, password]);
 return res.send("signup Successful")
}

catch(err){
    console.error(err)
    return res.send("Error occurred")
}});

app.post("/login", async (req, res) => {
const { email, password } = req.body;

try {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1 AND password = $2",
        [email, password]
    );

    if (result.rows.length === 1) {
        return res.send("login Successful");
    } else {
        return res.send("Wrong datails");
    }

} catch (err) {
    console.error(err);
    return res.send("Error occurred");
}
});
app.listen(8080, () => {
  console.log("Server running at http://localhost:8080");
});