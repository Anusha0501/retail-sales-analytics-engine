// backend/src/models/salesModel.js
import { db } from "../utils/db.js";

const TABLE = "sales";

export const SalesModel = {
  async getPaged({ page, limit, search, filters, sort }) {
    const offset = (page - 1) * limit;
    const q = db(TABLE);

    // Search (customer name / phone)
    if (search) {
      q.where((builder) => {
        builder
          .whereILike("customer_name", `%${search}%`)
          .orWhere("phone_number", "like", `%${search}%`);
      });
    }

    // Multi-select filters
    if (filters.customerRegion?.length) {
      q.whereIn("customer_region", filters.customerRegion);
    }
    if (filters.gender?.length) {
      q.whereIn("gender", filters.gender);
    }
    if (filters.productCategory?.length) {
      q.whereIn("product_category", filters.productCategory);
    }
    if (filters.paymentMethod?.length) {
      q.whereIn("payment_method", filters.paymentMethod);
    }
    if (filters.tags?.length) {
      q.whereIn("tag", filters.tags);
    }

    // Age range
    if (filters.ageMin != null) {
      q.andWhere("age", ">=", filters.ageMin);
    }
    if (filters.ageMax != null) {
      q.andWhere("age", "<=", filters.ageMax);
    }

    // Date range
    if (filters.dateFrom) {
      q.andWhere("date", ">=", filters.dateFrom);
    }
    if (filters.dateTo) {
      q.andWhere("date", "<=", filters.dateTo);
    }

    // Sorting
    switch (sort) {
      case "date_desc":
        q.orderBy("date", "desc");
        break;
      case "quantity":
        q.orderBy("quantity", "desc");
        break;
      case "customer_name":
        q.orderBy("customer_name", "asc");
        break;
      default:
        q.orderBy("date", "desc");
    }

    const [rows, [{ count }]] = await Promise.all([
      q.clone().limit(limit).offset(offset),
      q.clone().clearSelect().count({ count: "*" })
    ]);

    return {
      data: rows,
      total: Number(count)
    };
  }
};
