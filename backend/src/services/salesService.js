// backend/src/services/salesService.js
import { SalesModel } from "../models/salesModel.js";

export const SalesService = {
  async getSalesList(query) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const search = query.search?.trim() || "";

    const filters = {
      customerRegion: query.customerRegion?.split(",").filter(Boolean) || [],
      gender: query.gender?.split(",").filter(Boolean) || [],
      productCategory: query.productCategory?.split(",").filter(Boolean) || [],
      paymentMethod: query.paymentMethod?.split(",").filter(Boolean) || [],
      tags: query.tags?.split(",").filter(Boolean) || [],
      ageMin: query.ageMin ? Number(query.ageMin) : null,
      ageMax: query.ageMax ? Number(query.ageMax) : null,
      dateFrom: query.dateFrom || null,
      dateTo: query.dateTo || null
    };

    const sort = query.sort || "date_desc";

    return SalesModel.getPaged({ page, limit, search, filters, sort });
  }
};
