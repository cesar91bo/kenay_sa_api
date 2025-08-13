const { ProductsService } = require('../services/products.service');

async function getAllProducts(req, res, next) {
  try {
    const { search, page, pageSize } = req.query;
    const data = await ProductsService.list({ search, page, pageSize });
    res.json({ data, paging: { page: Number(page) || 1, pageSize: Number(pageSize) || 50 } });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllProducts };
