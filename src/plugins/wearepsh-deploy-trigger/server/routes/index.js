module.exports = [
  {
    method: 'GET',
    path: '/',
    handler: 'myController.index',
    config: {
      policies: [],
      auth: false
    },
  },
  {
    method: 'GET',
    path: '/deploys',
    handler: 'myController.deploys',
    config: {
      policies: [],
      auth: false
    },
  },
];
