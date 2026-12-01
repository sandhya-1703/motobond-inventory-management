
const mongoose = require("mongoose");
const Roll = require("../models/Roll");
const Transaction = require("../models/Transaction");

const adjustStock = async (req, res) => {
  const { rollId, adjustmentLength, reference, notes } = req.body;

  if (!rollId || adjustmentLength === undefined || !reference || !notes) {
    return res.status(400).json({
      success: false,
      message: "Roll ID, adjustment length, reference and notes are required"
    });
  }

  const adjustment = Number(adjustmentLength);

  if (!Number.isFinite(adjustment) || adjustment === 0) {
    return res.status(400).json({
      success: false,
      message: "Adjustment length must be a non-zero number"
    });
  }

  const roundedAdjustment =
    Math.round((adjustment + Number.EPSILON) * 1000) / 1000;

  const session = await mongoose.startSession();

  try {
    let result;

    await session.withTransaction(async () => {
      const roll = await Roll.findById(rollId).session(session);

      if (!roll) {
        throw new Error("Roll not found");
      }

      if (roll.status !== "AVAILABLE") {
        throw new Error("Only available rolls can be adjusted");
      }

      const previousLength = roll.remainingLength;

      const newRemainingLength =
        Math.round(
          (previousLength + roundedAdjustment + Number.EPSILON) * 1000
        ) / 1000;

      if (newRemainingLength < 0) {
        throw new Error("Adjustment cannot make remaining length negative");
      }

      if (newRemainingLength > roll.originalLength) {
        throw new Error("Adjusted length cannot exceed original roll length");
      }

      roll.remainingLength = newRemainingLength;
      roll.status =
        newRemainingLength === 0 ? "CONSUMED" : "AVAILABLE";

      await roll.save({ session });

      const transaction = await Transaction.create(
        [
          {
            transactionId: `ADJ-${Date.now()}-${Math.random()
              .toString(36)
              .substring(2, 8)
              .toUpperCase()}`,
            type: "ADJUSTMENT",
            product: roll.product,
            roll: roll._id,
            quantity: Math.abs(roundedAdjustment),
            previousLength,
            remainingLength: newRemainingLength,
            reference,
            notes,
            transactionDate: new Date()
          }
        ],
        { session }
      );

      result = {
        rollId: roll.rollId,
        adjustment: roundedAdjustment,
        previousLength,
        remainingLength: newRemainingLength,
        transaction: transaction[0]
      };
    });

    return res.status(200).json({
      success: true,
      message: "Stock adjusted successfully",
      data: result
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  } finally {
    await session.endSession();
  }
};

module.exports = { adjustStock };
