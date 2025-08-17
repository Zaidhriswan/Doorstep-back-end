const mysql = require('mysql2');

const pool = mysql.createPool({
  host:'doorstep-gamingparasite864-f179.d.aivencloud.com',
  user:'avnadmin',
  password: process.env.password,
  database: 'service_app',
  port:'27967'
});

// Export a function to query the database
module.exports.query = function (sql, values) {
  
  return new Promise((resolve, reject) => {
      pool.getConnection(function (err, connection) {
        if (err) {
          reject(err);
          return;
        }
        // Execute the query
        connection.query(sql, values, function (error, results) {
          // Release the connection
          connection.release();
          if (error) {
            reject(error);
            return;
          }
          // Resolve with the results
          resolve(results);
        });
      });
  });
};
