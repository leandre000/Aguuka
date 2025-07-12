require('dotenv').config();

module.exports = {
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/hrms',
  jwtSecret: process.env.JWT_SECRET || 'dummy-secret-keyt',
  iremboApiUrl: process.env.IREMBO_API_URL || 'https://api.irembopay.com/v2.0',
  iremboApiKey: process.env.IREMBO_API_KEY || '',
  iremboApiSecret: process.env.IREMBO_API_SECRET || '',
  port: process.env.PORT || 5500,

}; 