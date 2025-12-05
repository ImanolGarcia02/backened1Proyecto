import express from "express"
import session from "express-session"
import 'dotenv/config'

const app = express()
const CONTADOR ="contador_cookie"
app.use(session({
	secret:process.env.KEY_MONGO,
	name: "contador_cookie",
	resave:false,
	saveUninitialized:false,
	cookie: {
		secure:false
	}
}))

app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/", (req, res)=>{
	res.render("home", {
		titulo: "Inicio",
        artistas: ["Britney Spears", "Jimmy Eat World", "Taylor Swift"]
	});
});


//app.get("/contador",(req, res)=>{
	//if (req.session.views){
		//req.session.views++
		//res.send("Has entrado "+req.session.views+" veces")

	//}
	//else{
		//req.session.views=1
		//res.send("Has entrado por primera vez al sitio")
	//}
//})

//app.get("/otra", (req,res)=>{
	//req.session.views++
	//res.send("A este sitio has entrado "+req.session.views+" veces")
//})

//app.get("/cerrarSesion", (req,res)=>{
	//req.session.destroy()
	//res.clearCookie("contador_cookie",{path:"/"})
	//res.send("Sesion cerrada correctamente")
//})




const PORT = process.env.PORT || 3000
app.listen(PORT, function(){
	console.log("Aplicación en http://localhost:"+PORT)
})

