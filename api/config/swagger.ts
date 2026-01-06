import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Password Manager API',
      version: '1.0.0',
      description: 'A secure password manager API with AES-256-GCM encryption',
      contact: {
        name: 'API Support',
        url: 'https://github.com/daviramosds/passwd',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
      {
        url: 'https://api.yourproduction.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'User unique identifier',
            },
            name: {
              type: 'string',
              description: 'User full name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Account creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Account last update timestamp',
            },
          },
        },
        Password: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Password entry unique identifier',
            },
            userId: {
              type: 'string',
              format: 'uuid',
              description: 'Owner user ID',
            },
            title: {
              type: 'string',
              description: 'Password entry title',
            },
            username: {
              type: 'string',
              description: 'Username for the service',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email for the service',
            },
            password: {
              type: 'string',
              description: 'Encrypted password',
            },
            website: {
              type: 'string',
              format: 'uri',
              description: 'Service website URL',
            },
            notes: {
              type: 'string',
              description: 'Additional notes',
            },
            category: {
              type: 'string',
              description: 'Password category',
            },
            favorite: {
              type: 'boolean',
              description: 'Whether this is a favorite entry',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
        ValidationError: {
          type: 'object',
          properties: {
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: {
                    type: 'string',
                    description: 'Error message',
                  },
                  param: {
                    type: 'string',
                    description: 'Parameter that failed validation',
                  },
                  location: {
                    type: 'string',
                    description: 'Location of the parameter',
                  },
                },
              },
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./routes/*.ts', './controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
