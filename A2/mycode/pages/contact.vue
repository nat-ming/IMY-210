<template>
  <div class="container">
    <Header />
    
    <main>
      <h1>Contact Me</h1>
      
      <div class="contact-container">
        <div class="contact-info">
          <h2>Get in Touch</h2>
          <p>I'm always interested in hearing about new opportunities, collaborations, or just having a chat about web development.</p>
          
          <div class="info-item">
            <strong>Email:</strong>
            <p>u25518462@tuks.co.za</p>
          </div>
          
          <div class="info-item">
            <strong>Student Number:</strong>
            <p>u25518462</p>
          </div>
          
          <div class="info-item">
            <strong>University:</strong>
            <p>University of Pretoria</p>
          </div>
        </div>

        <div class="contact-form">
          <h2>Send a Message</h2>
          
          
          <form name="contact" method="POST" netlify>
            <input type="hidden" name="form-name" value="contact" />
            
            <div class="form-group">
              <label for="name">Name:</label>
              <input type="text" id="name" name="name" required>
            </div>
            
            <div class="form-group">
              <label for="email">Email:</label>
              <input type="email" id="email" name="email" required>
            </div>
            
            <div class="form-group">
              <label for="subject">Subject:</label>
              <input type="text" id="subject" name="subject" required>
            </div>
            
            <div class="form-group">
              <label for="message">Message:</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            
            <button type="submit" class="btn">Send Message</button>
          </form>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script>
export default {
  name: 'ContactPage'
}
</script>