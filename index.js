require("dotenv").config()
let express = require('express');
let app = express();
let cors = require("cors");
let service_routes = require('./routes/service_routes');
let user_routes = require('./routes/user_routes');
let booking_routes = require('./routes/booking_routes');
app.use(cors({
    origin: "*"
}))
app.use(express.static('views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use('/user',user_routes);
app.use('/services', service_routes);
app.use('/bookings',booking_routes);
app.use((err, req, res, next) => {
  console.error(err.stack); // log error stack for debugging

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Something went wrong on the server!",
  });
});
app.listen(8080, () => console.log('server is running on port 8080 at http://localhost:8080'));