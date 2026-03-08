<!-- Natalie Mutendeh - u25518462 -->

<template>
  <div class="container">
    <Header />
    
    <main>
      
      <section class="hero">
        <div class="hero-content">
          <h1>Natalie Mutendeh</h1>
          <p class="subtitle">Web Developer | Designer | Animater</p>
          <div class="hero-image">
            
            <img src="~/assets/images/profile.png" alt="Natalie Mutendeh" class="profile-img">
          </div>
          <div class="bio">
            <h2>About Me</h2>
            <p>
              Hello! I'm a passionate Multimedia student at the University of Pretoria. 
              I love creativity to sight by building functional websites animating, and programming solutions
               that solve real-world problems. 
              This portfolio showcases my journey in advanced markup languages, modern web development and past projects
               that i have built since I became a multimedia student.
            </p>
          </div>
        </div>
      </section>

      <!-- weather api section -->
      <section class="weather-section" v-if="weather">
        <h2>Current Weather</h2>
        <div class="weather-card">
          <p><strong>Location:</strong> {{ weather.location }}</p>
          <p><strong>Temperature:</strong> {{ weather.temperature }}°C</p>
          <p><strong>Condition:</strong> {{ weather.condition }}</p>
        </div>
      </section>

      <!-- animal fact api section-->
      <section class="fact-section" v-if="animalFact">
        <h2>Random Animal Fact</h2>
        <div class="fact-card">
          <p>{{ animalFact }}</p>
          <button @click="fetchAnimalFact" class="btn">Get New Fact</button>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  
  data() {
    return {
      weather: null,
      animalFact: null
    }
  },

  async mounted() {
    await this.fetchWeather();
    await this.fetchAnimalFact();
  },

  methods: {
    async fetchWeather() {
      try {
        // Using OpenWeatherMap API (free tier)
        // Note: You'll need to sign up for a free API key
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=Pretoria&units=metric&appid=YOUR_API_KEY`
        );
        const data = await response.json();
        
        this.weather = {
          location: data.name,
          temperature: Math.round(data.main.temp),
          condition: data.weather[0].description
        };
      } catch (error) {
        console.error('Error fetching weather:', error);
        // Fallback data in case API fails
        this.weather = {
          location: 'Pretoria',
          temperature: 22,
          condition: 'Sunny'
        };
      }
    },

    async fetchAnimalFact() {
      try {
        // Using free Animal Facts API
        const response = await fetch('https://catfact.ninja/fact');
        const data = await response.json();
        this.animalFact = data.fact;
      } catch (error) {
        console.error('Error fetching animal fact:', error);
        this.animalFact = 'Did you know? A group of flamingos is called a "flamboyance".';
      }
    }
  }
}
</script>