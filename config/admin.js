module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'adminToken'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'localSalt'),
  },
});
