GA4 API REST - Backend

Este proyecto es una API REST desarrollada en Node.js con Express y MongoDB que permite gestionar usuarios, productos y servicios. Incluye CRUD completo y un módulo de autenticación.

backend/
├─ index.js                   
├─ app.js                     
├─ package.json               
├─ package-lock.json          
├─ node_modules/              
├─ config/
│  └─ database.js             
├─ models/
│  ├─ User.js
│  ├─ Product.js
│  └─ Service.js
├─ controllers/
│  ├─ auth.controller.js
│  ├─ user.controller.js
│  ├─ product.controller.js
│  └─ service.controller.js
└─ routes/
   ├─ auth.routes.js
   ├─ user.routes.js
   ├─ product.routes.js
   └─ service.routes.js