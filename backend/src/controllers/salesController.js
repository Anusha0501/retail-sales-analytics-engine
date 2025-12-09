// backend/src/controllers/salesController.js
import { SalesService } from "../services/salesService.js";

export const getSales = async (req, res) => {
  try {
    const result = await SalesService.getSalesList(req.query);
    res.json({
      success: true,
      ...result
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
