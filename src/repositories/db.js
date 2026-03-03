
import pg from 'pg';
const {Pool} = pg;
import { DB_DATABASE,DB_HOST, DB_PORT,DB_PSW, DB_USER } from '../env.js';

// Make connection with Pg
export const pool = new Pool({
    user: DB_USER,
    host: DB_HOST ,
    password:DB_PSW,
    database: DB_DATABASE,
    port: DB_PORT,
})

// Test connection
pool.query('SELECT NOW()')
  .then(result => {
    console.log(result.rows[0]);
  })
  .catch(err => {
    console.error('Error en la conexión:', err);
  });