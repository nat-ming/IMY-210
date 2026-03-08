<!-- Natalie Mutendeh - u25518462  -->

<template>
  <header>
    <nav class="navbar">
      <div class="nav-brand">
        <NuxtLink to="/">My Portfolio</NuxtLink>
      </div>
      <ul class="nav-menu">
        <li>
          <NuxtLink to="/" class="nav-link" active-class="active" exact-active-class="active">
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/projects" class="nav-link" active-class="active" exact-active-class="active">
            Projects
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/contact" class="nav-link" active-class="active" exact-active-class="active">
            Contact
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
/* Same CSS as above */
.nav-link.active {
  background-color: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}
</style>