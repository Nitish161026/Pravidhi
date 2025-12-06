import Suggestion from "../models/suggestionModel.js";

// Handle suggestion submission
export const addSuggestion = async (req, res) => {
  try {
    const {
      title,
      message,
      category,
      priority,
      userName,
      userEmail,
      isAnonymous,
    } = req.body;

    // Handle uploaded files (if any)
    const attachments =
      req.files?.map((file) => `/uploads/suggestions/${file.filename}`) || [];

    const newSuggestion = new Suggestion({
      title,
      message,
      category,
      priority,
      userName,
      userEmail,
      isAnonymous,
      attachments,
    });

    await newSuggestion.save();

    res.status(201).json({
      success: true,
      message: "Suggestion submitted successfully! Thank you for your input.",
    });
  } catch (error) {
    console.error("Error adding suggestion:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Failed to submit suggestion.",
    });
  }
};

// Get all suggestions
export const getSuggestions = async (req, res) => {
  try {
    const suggestions = await Suggestion.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, suggestions });
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch suggestions." });
  }
};

// Get single suggestion by ID
export const getSuggestionById = async (req, res) => {
  try {
    const suggestion = await Suggestion.findById(req.params.id);
    if (!suggestion)
      return res
        .status(404)
        .json({ success: false, message: "Suggestion not found." });

    res.status(200).json({ success: true, suggestion });
  } catch (error) {
    console.error("Error fetching suggestion by ID:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch suggestion." });
  }
};

// Delete suggestion by ID
export const deleteSuggestion = async (req, res) => {
  try {
    const suggestion = await Suggestion.findByIdAndDelete(req.params.id);
    if (!suggestion)
      return res
        .status(404)
        .json({ success: false, message: "Suggestion not found." });

    res.status(200).json({ success: true, message: "Suggestion deleted successfully." });
  } catch (error) {
    console.error("Error deleting suggestion:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete suggestion." });
  }
};
