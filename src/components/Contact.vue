<template>
  <div class="contact">
    <h1>Contact</h1>
    <form @submit.prevent="send">
      <div class="mb-3">
        <label>Name</label>
        <input v-model="form.name" class="form-control" />
      </div>
      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="form.email" class="form-control" />
      </div>
      <div class="mb-3">
        <label>Message</label>
        <textarea v-model="form.message" class="form-control"></textarea>
      </div>
      <button class="btn btn-primary">Send</button>
    </form>
    <div v-if="sent" class="alert alert-success mt-3">Message sent!</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', message: '' })
const sent = ref(false)

function send() {
  sent.value = true
  form.value = { name: '', email: '', message: '' }
  setTimeout(() => (sent.value = false), 3000)
}
</script>
