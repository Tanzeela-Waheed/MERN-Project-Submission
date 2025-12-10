import Foods from "../models/Food.schema.js";

const fetchAllFoods = async (req, res) => {
  try {
    const foods = await Foods.find();
    console.log(foods)
   return res.json({foods});
  } catch (err) {
    res.json({err: err.message,});
  }
};

const fetchFood = async (req, res) => {
  try {
    const id = req.params.id;
    const food = await Foods.findById(id);                                                        
    res.json(food);
  } catch (err) {
    res.json({
      err: err.message,
    });
  }
};

const addFood = async (req, res) => {
  try {
    const { name, price, images, desc } = req.body;

    if (!name || !price || !desc) {
      return res.json({
        error: "All fields are required",
      });
    }

    const newFood = await new Foods({ name, price, images, desc }).save();

    res.json({
    success: true,
    message: "Food added successfully!",
    food: newFood,
});
  } catch (err) {
      res.json({
      err: err.message,
    });
  }
};

const updateFood = async (req, res) => {
  try {
    const { id } = req.params;
    const updateFood = await  Foods.findByIdAndUpdate(id, req.body, { new: true });

    if (!updateFood) {
      return res.status(404).json({ error: "Food not found" });
    }

    res.status(200).json({ message: "Food updated successfully!", Food: updateFood });
  } catch (err) {
    console.error("Update Food Error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteFood = await Foods.findByIdAndDelete(id);

    if (!deleteFood) {
      return res.status(404).json({ error: "Food not found" });
    }

   return res.json({ message: "Food deleted successfully!" });
  } catch (err) {
    console.error("Delete Food Error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { fetchAllFoods, fetchFood, addFood, updateFood, deleteFood };