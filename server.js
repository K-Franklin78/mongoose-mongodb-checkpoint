// Load environment variables
require("dotenv").config();

// Import required modules
const express = require("express");
const connectDB = require("./config/database");
const Person = require("./models/Person");

// Initialize express app
const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// 1. Create and Save a Record of a Model
const createAndSavePerson = (done) => {
  // Create a new person instance
  const johnDoe = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["pizza", "burger", "salad"],
  });

  // Save the person to database
  johnDoe.save(function (err, data) {
    if (err) return console.error(err);
    console.log("Person saved:", data);
    done(null, data);
  });
};

// 2. Create Many Records with model.create()
const createManyPeople = (arrayOfPeople, done) => {
  // Sample array of people if not provided
  const people = arrayOfPeople || [
    { name: "Mary", age: 28, favoriteFoods: ["sushi", "pasta"] },
    { name: "Bob", age: 35, favoriteFoods: ["steak", "hamburger"] },
    { name: "Alice", age: 22, favoriteFoods: ["pizza", "burritos"] },
    { name: "Mary", age: 30, favoriteFoods: ["salad", "burritos"] },
  ];

  // Create multiple people at once
  Person.create(people, function (err, data) {
    if (err) return console.error(err);
    console.log("Multiple people created:", data.length);
    done(null, data);
  });
};

// 3. Use model.find() to Search Your Database
const findPeopleByName = (personName, done) => {
  // Find all people with the given name
  Person.find({ name: personName }, function (err, data) {
    if (err) return console.error(err);
    console.log(`Found ${data.length} people named ${personName}`);
    done(null, data);
  });
};

// 4. Use model.findOne() to Return a Single Matching Document
const findOneByFood = (food, done) => {
  // Find one person who likes the specified food
  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return console.error(err);
    console.log(`Found person who likes ${food}:`, data?.name);
    done(null, data);
  });
};

// 5. Use model.findById() to Search By _id
const findPersonById = (personId, done) => {
  // Find person by their unique _id
  Person.findById(personId, function (err, data) {
    if (err) return console.error(err);
    console.log("Found person by ID:", data?.name);
    done(null, data);
  });
};

// 6. Perform Classic Updates by Running Find, Edit, then Save
const findEditThenSave = (personId, done) => {
  // Find person by ID
  Person.findById(personId, function (err, person) {
    if (err) return console.error(err);

    // Add 'hamburger' to their favorite foods
    person.favoriteFoods.push("hamburger");

    // Mark the array as modified (if needed)
    person.markModified("favoriteFoods");

    // Save the updated person
    person.save(function (err, data) {
      if (err) return console.error(err);
      console.log("Updated person with hamburger:", data.name);
      done(null, data);
    });
  });
};

// 7. Perform New Updates Using model.findOneAndUpdate()
const findAndUpdate = (personName, done) => {
  // Find person by name and update age to 20
  Person.findOneAndUpdate(
    { name: personName }, // search criteria
    { age: 20 }, // update
    { new: true }, // options - return updated doc
    function (err, data) {
      if (err) return console.error(err);
      console.log("Updated age to 20 for:", data?.name);
      done(null, data);
    }
  );
};

// 8. Delete One Document Using model.findByIdAndRemove
const removeById = (personId, done) => {
  // Remove person by their _id
  Person.findByIdAndRemove(personId, function (err, data) {
    if (err) return console.error(err);
    console.log("Removed person:", data?.name);
    done(null, data);
  });
};

// 9. Delete Many Documents with model.remove()
const removeManyPeople = (done) => {
  // Remove all people named "Mary"
  Person.remove({ name: "Mary" }, function (err, result) {
    if (err) return console.error(err);
    console.log("Removed all Marys:", result);
    done(null, result);
  });
};

// 10. Chain Search Query Helpers
const queryChain = (done) => {
  // Find people who like burritos
  // Sort by name, limit to 2, exclude age field
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 }) // Sort ascending by name
    .limit(2) // Limit to 2 documents
    .select("-age") // Exclude age field
    .exec(function (err, data) {
      if (err) return console.error(err);
      console.log("Burrito lovers (sorted, limited):", data);
      done(null, data);
    });
};

// Test route to execute all functions
app.get("/test", async (req, res) => {
  try {
    // Execute all checkpoint requirements
    console.log("Starting checkpoint tests...");

    // You can test each function here
    res.json({ message: "Check console for results" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export functions for testing
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
