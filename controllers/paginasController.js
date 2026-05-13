import { Viaje } from "../models/Viaje.js";
import { Testimonial } from "../models/Testimoniales.js";

const paginaInicio = async (req, res) => {
  const promiseDb = [];
  promiseDb.push(Viaje.findAll({limit:3}));
  promiseDb.push(Testimonial.findAll({limit:3}));
  try {
    const resultado = await Promise.all(promiseDb) //las consultas se resuelven en el orden en que estan en el array promiseDb
    res.render('inicio', {
      pagina: 'Inicio',
      clase: 'home',
      viajes: resultado[0],
      testimoniales: resultado[1]
    });
  } catch (error) {
    console.error(error);
  }
  
}
const paginaNosotros = (req, res) => {
  res.render('nosotros', {
    pagina: 'Nosotros'
  });
}
const paginaViajes = async (req, res) => {
  //consultar DB
  const viajes = await Viaje.findAll();

  res.render('viajes', {
    pagina: 'Próximos Viajes',
    viajes
  });
}
const paginaTestimoniales = async (req, res) => {
  try {
    const testimoniales = await Testimonial.findAll();
    res.render('testimoniales', {
      pagina: 'Testimoniales',
      testimoniales
    });
  } catch (error) {
    console.error(error)
  }
  
}
//muestra un viaje en base a valores de la columna slug en la BD
const paginaDetalleViaje = async (req, res) => {
  const {slug} = req.params;

  try {
    const viaje = await Viaje.findOne({where: {slug}});
    res.render('viaje', {
      pagina: 'Información del Viaje',
      viaje
    })
  } catch (error) {
    console.error(error);
  }
}
export{
  paginaInicio,
  paginaNosotros,
  paginaViajes,
  paginaTestimoniales,
  paginaDetalleViaje
}