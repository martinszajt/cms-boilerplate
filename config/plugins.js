module.exports = ({ env }) => ({
    "users-permissions": {
      config: {
        jwtSecret: env("JWT_SECRET", "userToken"),
      },
    },
    graphql: {
      config: {
        endpoint: "/graphql",
        shadowCRUD: true,
        playgroundAlways: true,
        depthLimit: 7,
        amountLimit: 100,
        apolloServer: {
          tracing: false
        }
      },
    },
    "mszajt-deploy-trigger": {
      enabled: true,
      resolve: "./src/plugins/mszajt-deploy-trigger",
    },
    upload: {
      config: {
        provider: "@strapi-community/strapi-provider-upload-google-cloud-storage",
        providerOptions: {
          bucketName: env("GCS_BUCKET_NAME"),
          basePath: env("GCS_BASE_PATH"),
          baseUrl: env("GCS_BASE_URL"),
          uniform: env.bool("GCS_UNIFORM", false),
          publicFiles: env.bool("GCS_PUBLIC_FILES", true),
        },
      },
    },
    ckeditor: {
      enabled: true,
      config:{
         plugin:{
           // disable data-theme tag setting // 
           // setAttribute:false,
 
           // disable strapi theme, will use default ckeditor theme //
           // strapiTheme:false,
           
           // styles applied to editor container (global scope) //
           // styles:`
           // :root{
           //   --ck-color-focus-border:red;
           //   --ck-color-text:red;
           // }
           // `
         },
         editor:{ // editor default config
 
           // https://ckeditor.com/docs/ckeditor5/latest/features/markdown.html
           // if you need markdown support and output set: removePlugins: [''],
           // default is 
           removePlugins: [''],
 
           // https://ckeditor.com/docs/ckeditor5/latest/features/toolbar/toolbar.html
           toolbar: {
             items: [
               'bold',
               'italic',
               'underline',
               'removeFormat',
               '|',
               'bulletedList',
               'numberedList',
               'horizontalLine',
               '|',
               'link',
               '|',
               'strikethrough',
               'specialCharacters',
               '|',
               'undo',
               'redo'
             ]
           },
           // https://ckeditor.com/docs/ckeditor5/latest/features/ui-language.html
           // default language: 'en',
           // https://ckeditor.com/docs/ckeditor5/latest/features/images/images-overview.html
         }
       }
     }
  });
  