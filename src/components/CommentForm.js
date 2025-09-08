// src/components/CommentForm.js

import React, { useState } from 'react';

const CommentForm = () => {
    const [comment, setComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Comment submitted: ${comment}`);
        setComment('');
    };

    return (
        <div className="comment-section">
            <h3>LEAVE A REPLY</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="comment">Comment</label>
                    <textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="submit-btn">Post Comment</button>
            </form>
        </div>
    );
};

export default CommentForm;