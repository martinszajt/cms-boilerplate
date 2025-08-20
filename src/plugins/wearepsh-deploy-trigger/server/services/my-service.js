'use strict';
const axios = require('axios');
const { CloudBuildClient } = require('@google-cloud/cloudbuild');

const REPO = process.env.WWW_REPO_NAME | 'www'
const BRANCH = process.env.NODE_ENV === 'production' ? 'production' : 'develop'
const MAX_ITERATIONS = 50;

const serializeBuilds = (builds) => {
  return builds
    .filter(
      (build) => build.substitutions && build.substitutions["TRIGGER_NAME"]
    )
    .map((build) => ({
      status: build.status,
      id: build.id,
      createdAt: new Date(build.startTime.seconds * 1000 || 0).toLocaleString(
        "en-us"
      ),
      reason: build.substitutions["TRIGGER_NAME"].includes("push")
        ? "Push to the repository"
        : "Triggered from the CMS",
    }));
};


module.exports = ({ strapi }) => ({
  async deploy() {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };
    try {
      await axios.post(process.env.GATSBY_WEBHOOK, {}, config);
      await new Promise((r) => setTimeout(r, 5000));
      return this.fetchDeployList(1);
    } catch (error) {
      console.error('Error deploying webhook: ', error);
    }
  },

  async fetchDeployList(maxResults = 10) {
    const buildsList = [];
    let iterations = 0;
    const cb = new CloudBuildClient({
      credentials: {
        client_email: process.env.GCP_CLOUD_BUILD_ACCOUNT_EMAIL,
        private_key: process.env.GCP_CLOUD_BUILD_ACCOUNT_KEY.replace(/\\n/g, '\n'),
      },
    });
    try {
      const iterableBuilds = cb.listBuildsAsync({ projectId: process.env.GCP_CLOUD_BUILD_PROJECT_ID | 'www' });
      for await (const build of iterableBuilds) {
        if (
          build.substitutions['REPO_NAME'] === REPO &&
          build.substitutions['BRANCH_NAME'] === BRANCH
        ) {
          buildsList.push(build);
        }
        if (buildsList.length === maxResults || iterations === MAX_ITERATIONS) {
          return serializeBuilds(buildsList)
        }
        iterations ++;
      }
    } catch (error) {
      console.error('Error fetching deploy list', error);
    }
  },
});
