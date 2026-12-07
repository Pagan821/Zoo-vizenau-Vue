const API_URL = 'http://localhost:3000/api';

const app = Vue.createApp({
  data() {
    return {
      animal: null,
      reviews: []
    };
  },
  methods: {
    async loadData() {
      try {
        const animalResponse = await fetch(`${API_URL}/animal`);
        this.animal = await animalResponse.json();

        const reviewsResponse = await fetch(`${API_URL}/reviews`);
        this.reviews = await reviewsResponse.json();
      } catch (error) {
        console.error('Ошибка загрузки:', error);
      }
    },

    async addReview(review) {
      try {
        const response = await fetch(`${API_URL}/reviews`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(review)
        });
        
        const savedReview = await response.json();
        this.reviews.push(savedReview); 
      } catch (error) {
        console.error('Ошибка отправки:', error);
      }
    },

    async deleteReview(reviewId) {
      try {
        await fetch(`${API_URL}/reviews/${reviewId}`, {
          method: 'DELETE'
        });
        this.reviews = this.reviews.filter(r => r.id !== reviewId);
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    }
  },
  mounted() {
    this.loadData();
  }
});