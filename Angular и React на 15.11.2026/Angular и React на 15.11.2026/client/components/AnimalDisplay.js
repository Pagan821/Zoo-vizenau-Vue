app.component('animal-display', {
  props: {
    animal: { type: Object, required: true },
    reviews: { type: Array, required: true }
  },
  template:
   /*html*/ `
  <div class="product-display" v-if="animal">
    <div class="product-container">
      <div class="product-image">
        <img :src="animal.image" :alt="animal.name">
      </div>
      <div class="product-info">
        <h1>{{ animal.name }}</h1>
        <p><strong>Вид:</strong> {{ animal.species }}</p>
        <p><strong>Ареал:</strong> {{ animal.habitat }}</p>
        <p><strong>Питание:</strong> {{ animal.diet }}</p>
        <p><strong>Вес:</strong> {{ animal.weight }}</p>
        <p><strong>Продолжительность жизни:</strong> {{ animal.lifespan }}</p>
        <p>{{ animal.description }}</p>
      </div>
    </div>

    <review-list 
      v-if="reviews.length > 0" 
      :reviews="reviews" 
      @delete-review="deleteReview"
    ></review-list>
    
    <review-form @review-submitted="addReview"></review-form>
  </div>
  `,
  methods: {
    addReview(review) {
      this.$emit('add-review', review);
    },
    deleteReview(id) {
      this.$emit('delete-review', id); 
    }
  }
});