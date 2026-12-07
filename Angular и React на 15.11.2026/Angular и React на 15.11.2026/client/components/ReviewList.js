app.component('review-list', {
  props: {
    reviews: { type: Array, required: true }
  },
  template: /*html*/ `
  <div class="review-container">
    <h3>Отзывы посетителей:</h3>
    <ul>
      <li v-for="review in reviews" :key="review.id">
        <div>
          <strong>{{ review.name }}</strong> поставил {{ review.rating }} звёзд
          <br/>
          "{{ review.review }}"
        </div>
        
        <button class="delete-btn" @click="deleteReview(review.id)">Удалить</button>
      </li>
    </ul>
  </div>
  `,
  methods: {
    deleteReview(id) {
      this.$emit('delete-review', id);
    }
  }
});