// Import mongoose for schema creation
const mongoose = require("mongoose");

// Define Person Schema with required fields and validators
const personSchema = new mongoose.Schema({
  // Name field - required string
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  // Age field - number with validation
  age: {
    type: Number,
    min: [0, "Age must be positive"],
    max: [150, "Age must be realistic"],
  },
  // Favorite foods - array of strings
  favoriteFoods: {
    type: [String],
    default: [],
  },
  // Additional field - creation date
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export Person model
const Person = mongoose.model("Person", personSchema);

module.exports = Person;
