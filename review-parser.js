function classifyReview(review) {
  if (review.toLowerCase().includes("bug")) {
    return "Bug Report";
  }

  return "General Feedback";
}

module.exports = classifyReview;