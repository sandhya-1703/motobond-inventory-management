
const mongoose = require("mongoose");
const Roll = require("../models/Roll");
const Transaction = require("../models/Transaction");

const markDamaged = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { rollId, notes, reference } = req.body;

    if (!rollId || !mongoose.isValidObjectId(rollId)) {
      return res.status(400).json({
        success: false,
        message: "A valid roll ID is required"
      });
    }

    let result;

    await session.withTransaction(async () => {
      const roll = await Roll.findOne({
        _id: rollId,
        status: "AVAILABLE",
        remainingLength: { $gt: 0 }
      }).session(session);

      if (!roll) {
        throw new Error("ROLL_NOT_AVAILABLE");
      }

      const damagedLength = Number(roll.remainingLength.toFixed(3));

      const updatedRoll = await Roll.findOneAndUpdate(
        {
          _id: rollId,
          status: "AVAILABLE",
          remainingLength: roll.remainingLength
        },
        {
          $set: { status: "DAMAGED" }
        },
        { new: true, session }
      );

      if (!updatedRoll) {
        throw new Error("DAMAGE_CONFLICT");
      }

      const transaction = new Transaction({
        transactionId: `DMG-${Date.now()}-${Math.random()
          .toString(36).slice(2, 8).toUpperCase()}`,
        type: "DAMAGED",
        product: roll.product,
        roll: roll._id,
        quantity: damagedLength,
        previousLength: damagedLength,
        remainingLength: damagedLength,
        reference,
        notes
      });

      await transaction.save({ session });

      result = {
        rollId: roll.rollId,
        damagedLength,
        status: updatedRoll.status
      };
    });

    return res.status(200).json({
      success: true,
      message: "Roll marked as damaged successfully",
      data: result
    });

  } catch (error) {
    console.error("Damage stock error:", error);

    if (error.message === "ROLL_NOT_AVAILABLE") {
      return res.status(404).json({
        success: false,
        message: "Roll not found or is not available"
      });
    }

    if (error.message === "DAMAGE_CONFLICT") {
      return res.status(409).json({
        success: false,
        message: "Roll stock changed. Please try again."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to mark roll as damaged",
      error: error.message
    });

  } finally {
    await session.endSession();
  }
};

module.exports = { markDamaged };
