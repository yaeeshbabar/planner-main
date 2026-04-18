const express = require("express");
const { authenticateUser } = require("../middleware/authMiddleware");
const {
  generateMealPlan,
  getAllMealPlans,
  deleteMealPlan,
  regenerateMealPlan,
} = require("../controllers/mealplanController");
const router = express.Router();

router.post("/generate", authenticateUser, generateMealPlan);

router.get("/all", authenticateUser, getAllMealPlans);
router.delete("/:mealPlanId", authenticateUser, deleteMealPlan);

// Add route to regenerate a meal plan
router.post("/regenerate", authenticateUser, regenerateMealPlan);

module.exports = router;
