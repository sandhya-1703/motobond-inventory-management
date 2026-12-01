
const mongoose = require("mongoose");
const Roll = require("../models/Roll");
const Transaction = require("../models/Transaction");

const cutStock = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { rollId, cutLength, notes, reference } = req.body;

    if (!rollId || cutLength === undefined) {
      return res.status(400).json({
        success: false,
        message: "Roll ID and cut length are required"
      });
    }

    if (!mongoose.isValidObjectId(rollId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid roll ID"
      });
    }

    const length = Number(cutLength);

    if (!Number.isFinite(length) || length <= 0) {
      return res.status(400).json({
        success: false,
        message: "Cut length must be greater than zero"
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

      const previousLength = Number(roll.remainingLength.toFixed(3));

      if (length > previousLength) {
        throw new Error("CUT_EXCEEDS_REMAINING");
      }

      const remainingLength = Number(
        (previousLength - length).toFixed(3)
      );

      const updatedRoll = await Roll.findOneAndUpdate(
        {
          _id: rollId,
          status: "AVAILABLE",
          remainingLength: { $gte: length }
        },
        {
          $set: {
            remainingLength,
            status: remainingLength === 0 ? "CONSUMED" : "AVAILABLE"
          }
        },
        {
          new: true,
          session
        }
      );

      if (!updatedRoll) {
        throw new Error("CUT_CONFLICT");
      }

      const transaction = new Transaction({
        transactionId: `CUT-${Date.now()}-${Math.random()
          .toString(36).slice(2, 8).toUpperCase()}`,
        type: "CUT",
        product: roll.product,
        roll: roll._id,
        quantity: length,
        previousLength,
        remainingLength,
        reference,
        notes
      });

      await transaction.save({ session });

      result = {
        rollId: roll.rollId,
        cutLength: length,
        previousLength,
        remainingLength
      };
    });

    return res.status(200).json({
      success: true,
      message: "Material cut successfully",
      data: result
    });

  } catch (error) {
    console.error("Cut stock error:", error);

    if (error.message === "ROLL_NOT_AVAILABLE") {
      return res.status(404).json({
        success: false,
        message: "Roll not found or no longer available"
      });
    }

    if (error.message === "CUT_EXCEEDS_REMAINING") {
      return res.status(400).json({
        success: false,
        message: "Cut length exceeds the roll's remaining length"
      });
    }

    if (error.message === "CUT_CONFLICT") {
      return res.status(409).json({
        success: false,
        message: "Roll stock changed. Please try again."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to cut material",
      error: error.message
    });

  } finally {
    await session.endSession();
  }
};

module.exports = { cutStock };
