const mongoose = require('mongoose');


const URI = 'mongodb://localhost:27017/ga4_api';


mongoose.connect(URI)
    .then(() => console.log('La DB se encuentra conectada'))
    .catch(err => console.error(err));


module.exports = mongoose;
