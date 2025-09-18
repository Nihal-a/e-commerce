import React from "react";
import { Rating } from "primereact/rating";
import "./ReviewTemplate.css";

const ReviewTemplate = ({ review }) => {
  return (
    <div className="review-card">
      <div className="row">
        <div className="col-6">
          <div className="reviewer-avatar">
            <div className="avatar-placeholder">
              {review.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
        <div className="col-6">
          <div className="reviewer-name">
            <p className="fw-bold">{review.name}</p>
          </div>
          <div className="review-star">
            <Rating value={review.rating} readOnly cancel={false} />
          </div>
        </div>
      </div>
      <div className="review-text mt-3">
        <p>{review.text}</p>
      </div>
    </div>
  );
};

export default ReviewTemplate;
