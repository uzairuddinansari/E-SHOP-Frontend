
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import "../../public/stylesheets/Review.css";

const Review = () => {
    const navigate = useNavigate();
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!rating) {
            return toast.error("Please select a rating");
        }

        if (!review.trim()) {
            return toast.error("Please write your review");
        }

        // Backend review API will be connected here
        navigate("/Profile");
    };

    return (
        <main className="review-page">
            <nav className="review-nav">
                <Link to="/Profile" className="review-brand">BASTA</Link>
                <span>Customer Review</span>
            </nav>

            <section className="review-card">
                <span className="review-eyebrow">YOUR EXPERIENCE MATTERS</span>

                <h1>Share your experience.</h1>
                <p>Tell us what you think about your purchase.</p>

                <form onSubmit={handleSubmit}>
                    <label>Your rating</label>

                    <div className="review-stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                className={star <= rating ? "active" : ""}
                                onClick={() => setRating(star)}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <label htmlFor="review-text">Your review</label>

                    <textarea
                        id="review-text"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Write your experience here..."
                        rows={6}
                    />

                    <button type="submit" className="review-submit">
                        Submit Review
                    </button>
                </form>
            </section>
        </main>
    );
};

export default Review;
