import {Router} from "express"
import {nuevoContacto, mostrarContacto, buscarporId, editarContacto, borrarContacto, buscarContacto} from "../bd/contactoBD.js"
const router = Router()

var artistas = ["Britney Spears", "Jimmy Eat World", "Taylor Swift"]

router.get("/", function(req, res){
      res.render("home", {artistas})
})

router.get("/info/:c", function(req, res){
      var c = req.params.c
      console.log(c)
	res.render("info", {c})
})

router.get("/contacto", function(req, res){
      res.render("contacto")
})

router.post("/contacto", async function(req, res){
      var nombre = req.body.nombre
      var edad = req.body.edad
      //console.log("Nombre: "+nombre+" Edad: "+edad)
      const respuestaMongo=await nuevoContacto(req.body)
      //console.log(respuestaMongo)
      res.render("respuesta", {nombre, edad})
})

router.get("/mostrarContactos", async function(req, res){
      const contactosBD = await mostrarContacto()
      res.render("mostrarContacto", {contactosBD})
      //res.end()
})

router.get("/editar/:id", async function (req, res){
      const id=req.params.id
      const contactoBD = await buscarPorId()
      res.render("editarContacto", {contactoBD})
})

router.post("/editarContacto", async function(req,res){
      const respuestaMongo = await editarContacto(req.body)
      console.log(respuestaMongo)
      res.redirect("/mostrarContactos")
})

router.get("/borrar/:id", async function(req, res){
      const respuestaMongo = await borrarContacto(id)
      res.redirect("mostrarContactos")
})

router.post("/buscarContacto", async function(req, res){
      const nombre = req.body.nombre
      const contactosBD = await buscarContacto(nombre)
      res.render("/mostrarContactos",{contactosBD})
})

export default router