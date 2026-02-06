📦 Backend – Clients & Documents API

API REST construida con NestJS para la gestión de clientes y documentos, con subida de archivos a AWS S3.

🚀 Tecnologías

NestJS

TypeORM / Prisma / Repository pattern (según tu implementación)

AWS S3 (almacenamiento de documentos)

Multer (manejo de archivos)

UUID

PostgreSQL / MySQL (o el que uses)

📁 Funcionalidades
👤 Clientes

Crear cliente

Listar clientes

Obtener cliente por ID

Editar cliente

Eliminar cliente

Al eliminar un cliente, también se eliminan sus documentos

📄 Documentos

Subir documentos asociados a un cliente

Listar documentos por cliente

Soporte para:

Imágenes

PDFs

Otros archivos

Archivos almacenados en S3 con acceso público

🧩 Endpoints principales
Clientes
POST   /clients
GET    /clients
GET    /clients/:id
PUT    /clients/:id
DELETE /clients/:id

Documentos
POST /clients/:id/documents
GET  /clients/:id/documents


▶️ Ejecutar el proyecto
npm install
npm run start:dev


Servidor por defecto:

http://localhost:4000