
// const express = require('express');
// const app = express();
// const sequelize = require('./config/db'); // DB connection
// require('./models'); //  import all models to sync DB

// // Middleware
// app.use(express.json());

// // Basic route
// app.get('/', (req, res) => {
//   res.send('Server is running...');
// });

// // Start server after DB sync
// sequelize.sync({ alter: true })
//   .then(() => {
//     console.log('✅ All tables created or updated');
//     const PORT = 5000;
//     app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
//   })
//   .catch(err => console.error('❌ DB Sync Error:', err));


  

const express = require('express');
const app = express(); 
const sequelize = require('./config/db');
const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');
const authMiddleware = require('./middleware/auth.middleware');

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authMiddleware, userRoutes); // protected
// localhost/api/open get res [1,2,3]
app.

// DB Sync
sequelize.sync({ alter: true })
  .then(() => console.log(' Database synced'))
  .catch(err => console.error(' Sync error:', err));

app.listen(5000, () => console.log(' Server running on port 5000'));
