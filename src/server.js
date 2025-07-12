require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors=require('cors');
const helmet=require('helmet');
const morgan = require('morgan');
const app = express();
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/users.routes');
const employeeRoutes = require('./routes/employees.routes');
const payrollRoutes = require('./routes/payroll.routes');
const leaveRoutes = require('./routes/leave.routes');
const aiRoutes = require('./routes/ai.routes');
const surveyRoutes = require('./routes/survey.routes');
const reportRoutes = require('./routes/reports.routes');
const announcementRoutes = require('./routes/announcements.routes');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerDef = require('../swaggerDef');
const successionPlanRoutes = require('./routes/successionPlan.routes');
const activityLogRoutes = require('./routes/activityLog.routes');
const performanceReviewRoutes = require('./routes/performanceReview.routes');
const trainingRoutes = require('./routes/training.routes');
const faqRoutes = require('./routes/faq.routes');
const messageRoutes = require('./routes/message.routes');
const threadRoutes = require('./routes/thread.routes');
const { startAllCronJobs } = require('./utils/cron');
const i18next = require('i18next');
const Backend = require('i18next-fs-backend');
const i18nextMiddleware = require('i18next-http-middleware');


const swaggerSpec = swaggerJSDoc({
  definition: swaggerDef,
  apis: ['./src/routes/*.js'],
});

// i18next initialization
i18next
  .use(Backend)
  .use(i18nextMiddleware.LanguageDetector)
  .init({
    fallbackLng: 'en',
    preload: ['en', 'fr', 'rw'],
    backend: {
      loadPath: __dirname + '/locales/{{lng}}/translation.json',
    },
    detection: {
      order: ['header', 'querystring', 'cookie'],
      caches: false,
    },
  });

app.use(i18nextMiddleware.handle(i18next));

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err))

  app.get('/', (req, res) => {res.send('Welcome to the HRMS API')});

  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/employees', employeeRoutes);
  app.use('/api/payroll', payrollRoutes);
  app.use('/api/leave', leaveRoutes);
  app.use('/api/ai', aiRoutes);
  app.use('/api/surveys', surveyRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/announcements', announcementRoutes);
  app.use('/api/succession', successionPlanRoutes);
  app.use('/api/activity-log', activityLogRoutes);
  app.use('/api/performance-review', performanceReviewRoutes);
  app.use('/api/training', trainingRoutes);
  app.use('/api/faq', faqRoutes);
  app.use('/api/messages', messageRoutes);
  app.use('/api/threads', threadRoutes);
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
//start all cron jobs 
  startAllCronJobs();

  const PORT=process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
  });