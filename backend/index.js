
const express = require('express');        
const morgan = require('morgan');           
const cors = require('cors');               
const app = express();                      
require('./database');                      



app.set('port', process.env.PORT || 3000);



app.use(morgan('dev'));          
app.use(express.json());         
app.use(cors());                 


app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/usuarios', require('./routes/user.routes'));
app.use('/api/productos', require('./routes/product.routes'));
app.use('/api/servicios', require('./routes/service.routes'));


app.get('/', (req, res) => {
    res.send('{"status": "API REST funcionando"}');
});



app.listen(app.get('port'), () => {
    console.log('Servidor activo en el puerto', app.get('port'));
});
