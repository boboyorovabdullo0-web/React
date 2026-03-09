import React from "react";

const Reviews = () => {
  const reviews = [
    "Благодарю, всё на высшем уровне!",
    "Здравствуйте! Всё понравилось!",
    "Очень вкусно, спасибо!",
    "Доброе утро! Всё хорошо!"
  ];

  return (
    <div className="reviews">
      <h2>Отзывы</h2>

      <div className="reviews-container">
        {reviews.map((item, index) => (
          <div className="review-card" key={index}>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;