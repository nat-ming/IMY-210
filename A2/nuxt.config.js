export default {
  target: 'static',
  css: ['~/assets/css/main.css'],
  
  // For Netlify forms
  modules: [],
  
  build: {
    extractCSS: true,
  },
  
  // Environment variables for APIs
  publicRuntimeConfig: {
    weatherApiKey: process.env.WEATHER_API_KEY || 'demo',
  }
}