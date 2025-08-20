const fs = require('fs');

module.exports = ({ env }) => ({
    ['users-permissions']: {
        config: {
            jwtSecret: env('JWT_SECRET', 'userToken'),
        },
    },
    upload: {
        config: {
            provider: "@strapi-community/strapi-provider-upload-google-cloud-storage",
            providerOptions: {
                serviceAccount: env('GCS_SERVICE_ACCOUNT') || fs.readFileSync(`${__dirname}/../../../${env('GCS_CREDENTIALS_PATH', 'keyGCS.json')}`).toString(),
                bucketName: env('GCS_BUCKET_NAME'),
                basePath: env('GCS_BASE_PATH'),
                baseUrl: env('GCS_BASE_URL'),
                uniform: env.bool('GCS_UNIFORM', false),
                publicFiles: env.bool('GCS_PUBLIC_FILES', true),
            },
        },
    },
});