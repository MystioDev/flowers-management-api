const express = require("express");
const { eq } = require("drizzle-orm");

const db = require("../db/db");
const { flowers } = require("../db/schema");

const router = express.Router();

// GET /api/flowers - Fetch all flowers
router.get("/", async (req, res) => {
  try {
    const allFlowers = await db.select().from(flowers);
    return res.status(200).json(allFlowers);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/flowers/:id - Fetch a single flower by ID
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid flower ID",
      });
    }

    const [flower] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.id, id));

    if (!flower) {
      return res.status(404).json({
        success: false,
        message: "Flower not found",
      });
    }

    return res.status(200).json(flower);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/flowers - Create a new flower
router.post("/", async (req, res) => {
  try {
    const { name, color, image, isAngiosperm } = req.body;

    if (
      !name ||
      !color ||
      !image ||
      typeof isAngiosperm !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (name, color, image, isAngiosperm) are required, and isAngiosperm must be a boolean",
      });
    }

    const [result] = await db.insert(flowers).values({
      name,
      color,
      image,
      isAngiosperm,
    });

    const [createdFlower] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.id, result.insertId));

    return res.status(201).json({
      success: true,
      message: "Flower created successfully",
      data: createdFlower || {
        id: result.insertId,
        name,
        color,
        image,
        isAngiosperm,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT /api/flowers/:id - Update an existing flower
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid flower ID",
      });
    }

    const { name, color, image, isAngiosperm } = req.body;

    if (
      !name ||
      !color ||
      !image ||
      typeof isAngiosperm !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (name, color, image, isAngiosperm) are required, and isAngiosperm must be a boolean",
      });
    }

    const [existing] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.id, id));

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Flower not found",
      });
    }

    await db
      .update(flowers)
      .set({ name, color, image, isAngiosperm })
      .where(eq(flowers.id, id));

    const [updatedFlower] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.id, id));

    return res.status(200).json({
      success: true,
      message: "Flower updated successfully",
      data: updatedFlower,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE /api/flowers/:id - Delete a flower by ID
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid flower ID",
      });
    }

    const [existing] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.id, id));

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Flower not found",
      });
    }

    await db.delete(flowers).where(eq(flowers.id, id));

    return res.status(200).json({
      success: true,
      message: "Flower deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
