# tsmg-demo

www.typescriptmodelsgenerator.com

## Demo

Demo project to generate TypeScript models and http-services from a Microsoft.AspNetCore Web API.

Following directories are generated when running the WebApi project.
/Website/src/app/models
/Website/src/app/services

Exposed models like in '/WebApi/WebApi/Controllers/WeatherForeCastController.cs' will be added to 'models' directory.

To try it out: Add new Controllers/Models to the WebApi project and run.

Configuration: '/WebApi/WebApi/TypeScriptGeneration.cs'.

## Website development

Use Node.js 24 LTS (24.15 or newer within the 24.x line). From `Website`:

```sh
npm ci
npm run build
npm test
npm start
```

The test exercises the forecast button and generated HTTP client with a mocked response.
To use the interactive demo, also run the separate Web API at
`http://localhost:5000`; the Angular development server defaults to
`http://localhost:4200`. Production browser files are under
`Website/dist/Website/browser`. This update does not change the legacy Web API.
