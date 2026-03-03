# MEGASTORE GLOBAL

---

## Project description
THis project is API RESTful made with Node.js and Express, is created to let the user manage information about the products, create new products, delete the existing ones and update information (A basic CRUD)

It is organized in separated modules for controllers, repositories and routes, following good practices to ensure the mantainance and scalability.

---
## Funcionalities

- **Products**  
  - get all products information
  - get a product by ID
  - create a new product
  - update an existing product
  - delete an existing ptoduct

---

## Tecnologhy Stack

- **Node.js**: execution of the server JavaScript.
- **Express**: framework to build APIs REST.  
- **PostgreSQL**: relational database for data manafement
- **pg (node-postgres)**: connection of Node.js with PostgreSQL.  
- **ES Modules**: let us use the syntaxis `import` and `export`.

---
## Project structure
---
![alt text](docs/structure.png)


---

## Instalación y configuración

1. Clone the repository

2. git clone <UURL>
cd BD_Exam

3. **Install dependencies**
- npm install express
- npm install dotenv

4. **Configure enviroment variables:**
In .env archive put your Postgres credentials to connect your database

- - DB_USER=YOUR_USER
- - DB_PASSWORD=YOUR_PASSWORD
- - DB_HOST=localhost (or other if applies)
- - DB_PORT=5432
- - DB_NAME=DATABASE_NAME
- - PORT=3000

5. **Run the project:**
- - OPen a new terminal
- - ENsure package.json the script for npm run dev is configurated
- - On terminal use: npm run dev
- - ALso you have the option of run it: node src/index.js

![alt text](docs/run.png)

6. **Testing:**
for testing we are going to use postmant using the following routes

- -GET http://localhost:3000/products → get all products

- -POST http://localhost:3000/products → create a new product

- -PUT http://localhost:3000/products/:id → update product by  ID

- -DELETE http://localhost:3000/products/:id → delete product by ID

---
### Testing example

Using: POSTMAN

Example: get all Products (GET)

URL: http://localhost:3000/products

Method: GET

![alt text](docs/example.png)

