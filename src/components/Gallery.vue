<template>
  <div class="gallery">
    <h1>Gallery</h1>
    <div class="row">
      <div class="col-md-4" v-for="n in 6" :key="n">
        <div class="card mb-3">
          <img :src="'https://via.placeholder.com/600x400?text=Image+'+n" class="card-img-top" />
          <div class="card-body">
            <p class="card-text">Image {{ n }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
