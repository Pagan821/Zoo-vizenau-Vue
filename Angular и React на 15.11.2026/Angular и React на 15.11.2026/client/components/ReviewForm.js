app.component('review-form', {
  template: /*html*/ `
  <form class="review-form" @submit.prevent="onSubmit">
    <h3>Оставить отзыв о свинье Визенау</h3>

    <label for="name">Имя:</label>
    <input id="name" v-model="name">

    <label for="review">Отзыв:</label>
    <textarea id="review" v-model="review"></textarea>

    <label for="rating">Оценка:</label>
    <select id="rating" v-model.number="rating">
      <option>5</option><option>4</option><option>3</option>
      <option>2</option><option>1</option>
    </select>

    <input class="button" type="submit" value="Отправить">
  </form>
  `,
  data() {
    return {
      name: '',
      review: '',
      rating: null
    };
  },
  methods: {
    onSubmit() {
      if (!this.name || !this.review || this.rating === null) {
        alert('Пожалуйста, заполните имя, отзыв и поставьте оценку.');
        return;
      }

      this.$emit('review-submitted', {
        name: this.name,
        review: this.review,
        rating: this.rating
      });

      this.name = '';
      this.review = '';
      this.rating = null;
    }
  }
});