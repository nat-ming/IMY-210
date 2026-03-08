<!-- Natalie Mutendeh - u25518462  -->

<template>
  <div class="container">
    <Header />
    
    <main>
      <h1>My Projects</h1>
      
      <div class="projects-grid">
        <div v-for="project in projects" :key="project.id" class="project-card">
          <h2>{{ project.title }}</h2>
          <p class="project-module">{{ project.module }}</p>
          <p class="project-description">{{ project.description }}</p>
          <div class="project-tech">
            <span v-for="tech in project.technologies" :key="tech" class="tech-tag">
              {{ tech }}
            </span>
          </div>

          <div class="button-container">
            <a :href="project.gameLink" target="_blank" class="btn game-btn" v-if="project.gameLink">
               Play Game
            </a>
            <a :href="project.youtubeLink" target="_blank" class="btn youtube-btn" v-if="project.youtubeLink">
              ▶ Watch on YouTube
            </a>
            <a :href="project.pdfLink" target="_blank" class="btn pdf-btn" v-if="project.pdfLink">
              View Comic
            </a>
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script>

import Header from '~/components/header.vue'
import Footer from '~/components/footer.vue'

export default {
  name: 'ProjectsPage',
  
  
  components: {
    Header,  
    Footer   
  },
  
  data() {
    return {
      projects: [
        {
          id: 1,
          title: 'Mutendeh Game Project',
          module: 'IMY 210 - Advanced Markup Languages',
          description: 'A web-based game built with Adobe Animate, featuring custom artwork and interactive gameplay.',
          technologies: ['Adobe Animate', 'Adobe Illustrator', 'Adobe Photoshop', 'JavaScript'],
          gameLink: '/game/Mutendeh_Project4/Mutendeh_Project4.html'
        },
        {
          id: 2,
          title: 'Soothing Animation',
          module: 'IMY 220',
          description: 'Calm animation on YouTube',
          technologies: ['Adobe Photoshop', 'Adobe Animate', 'Adobe Illustrator'],
          youtubeLink: 'https://youtu.be/N9hEoVlRg70',
          link: '#'
        },
        {
          id: 3,
          title: 'Static Comic',
          module: 'VIO 102',
          description: 'Digital comic project',
          technologies: ['Adobe Illustrator'],
          pdfLink: '/comic/static_comic.pdf',
          link: '#'
        }
      ]
    }
  }
}
</script>