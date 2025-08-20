module.exports = ({ env }) =>{ 
  return {
    connection: {
      client: 'mysql',
      connection: {
        [env('NODE_ENV', 'development') !== 'development' ? 'socketPath' : 'host']: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 3307),
        database: env('DATABASE_NAME', 'cms'),
        user: env('DATABASE_USERNAME', 'cms'),
        password: env('DATABASE_PASSWORD', 'cms'),
        ssl: env.bool('DATABASE_SSL', false)
    }
  }
}};
