import { check,validationResult } from "express-validator"
import Usuarios from "../models/Usuarios.js"

const formularioRegister = (req,resp)=>{
        resp.render('./Auth/register.pug',{
        pagina:"Crear cuenta"
    })
}

const Registra = async (req,resp)=>{
        // Validaciones de los campos del fromaulario 

        await check('nombre').notEmpty().withMessage('El nombre no debe estar vacio').run(req);
        await check('email').isEmail().withMessage('El campo correo debe tener formato de correo electrónico').run(req);
        await check('password').isLength({min:6}).withMessage('El campo password debe tener al menos 6 carácteres').run(req);
        await check('repite_password').equals('password').withMessage('El password no coincide').run(req);
        /*await check('repite_password').custom((value,{req} )=> {
            if (!value==req.body.password) {
                return resp.send('El password no coincide')
            }
        })
        */

        let resultado=validationResult(req);        
      
        // Verificar que el resultado este vacio 
        if(!resultado.isEmpty()) {
            
            console.log(resultado)//errores
            return resp.render('./Auth/register.pug',{
                pagina: "Crear página",  
                errores:resultado.array(),
                   usuario: {
                    nombre: req.body.nombre,
                    correo: req.body.email
                   }
                   
            })
        }

        // Verificar que el usuario no tenga un correo ya registrado
        const existeUsuario = await Usuarios.findOne({where:{email:req.body.email}})

        if (existeUsuario) {
            return resp.render('./Auth/register.pug',{
                   pagina: "Crear Cuenta",
                   errores:[{msg:"El correo esta registrado"}],
                   usuario: {
                    nombre: req.body.nombre,
                    correo: req.body.email
                   }            
            })
        }

        const usuario = await Usuarios.create(req.body)
        resp.write('Bienvenido eres usuario')
        resp.end()
        //resp.json(usuario)
        console.log(req.body,"informacion de la peticion")
        console.log(usuario,"Informacion de la respuesta")
}

const formularioLogin = (req,resp)=>{
        resp.render('./Auth/login.pug',{
        pagina:"Inicia Sesión"
    })
}

const formularioOlvide_password = (req,resp)=>{
    resp.render('./Auth/olvide_password.pug',{
        pagina:"Recupera tu Password"
    })
}

export {
    formularioLogin,
    formularioRegister,
    Registra,
    formularioOlvide_password
}