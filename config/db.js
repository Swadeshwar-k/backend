// const mysql = require('mysql');

// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'Deswa@11', 
//   database: 'adminDB'
// });

// db.connect(err => {
//   if (err) throw err;
//   console.log('MySQL connected...');
// });

// module.exports = db;

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('adminDB', 'root', 'Deswa@11', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // disable SQL console logs
});

sequelize.authenticate()
  .then(() => console.log('✅ MySQL connected via Sequelize'))
  .catch(err => console.error('❌ Connection error:', err));

module.exports = sequelize;

