const axios = require("axios");

exports.getRecommendations = async (req, res) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/v1/recommend/dashboard",
      req.body
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Recommendation Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recommendations",
      error: error.message,
    });
  }
};