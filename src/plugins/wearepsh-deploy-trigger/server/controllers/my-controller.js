'use strict';

module.exports = {
  async index(ctx) {
    ctx.body = await strapi
      .plugin('mszajt-deploy-trigger')
      .service('myService')
      .deploy();
  },
  async deploys(ctx) {
    ctx.body = await strapi
      .plugin('mszajt-deploy-trigger')
      .service('myService')
      .fetchDeployList();
  },
};
