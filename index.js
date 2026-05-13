import express from 'express';
import router from './routes/index.js';
import db from './config/db.js';

const app = express();

//conectar la base de datos
db.authenticate()
  .then(() => console.log('base de datos conectada'))
  .catch(error => console.error(error))

//definir el puerto
const port = process.env.PORT || 3000;

//habilitar pug
app.set('view engine', 'pug');

//obtener año actual
app.use((req, res, next)=>{
  const year = new Date();
  res.locals.actualYear = year.getFullYear();
  res.locals.nombreSitio = "Agencia de Viajes"
  return next();
});

//agregar body parser para leer los datos del formulario
app.use(express.urlencoded({extended:true}));

//habilitar carpeta publica
app.use(express.static('public'));

//agregar router
app.use('/', router);

app.listen(port, () => {
  console.log(`El servidor esta funcionando en el puerto ${port}`);
})