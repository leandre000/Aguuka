module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'HRMS Backend API',
    version: '1.0.0',
    description: 'API documentation for the HRMS backend',
  },
  servers: [
    {
      url: 'http://localhost:5500/api',
      description: 'Local server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
}; 