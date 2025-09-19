<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <RouterLink class="nabar-brand" to="/">VueJs</RouterLink>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="navbarColor" aria-controls="navbarColor02" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarColor02">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
<RouterLink class="nav-link" to="/">Home</RouterLink>
        </li>
        <li class="nav-item">
<RouterLink class="nav-link" to="/about">About</RouterLink>
        </li>
        <li class="nav-item">
<RouterLink class="nav-link" to="/blog">Blog</RouterLink>
        </li>
        <li class="nav-item">
<RouterLink class="nav-link" to="/contact">Contact</RouterLink>
        </li>
        <li class="nav-item">
<RouterLink class="nav-link" to="/gallery">Gallery</RouterLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div class="container mt-4">
  <RouterView />
</div>
</div>

</template>
<script setup>
import { RouterLink } from 'vue-router';
</script>
<script>
export default {
  name: 'App'
}

</script>

