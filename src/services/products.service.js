const { db } = require('../libs/db');

const FIELDS = [
  '`Codigo_art`       AS code',
  '`Descripcion_art`  AS description',
  '`Cantidad_dep`     AS stock',
  '`Precio_Costo`      AS priceCost',
  '`Precio_Lista1`    AS priceList1',
  '`Precio_Lista2`    AS priceList2',
  '`Precio_Lista3`    AS priceList3',
  '`Precio_Lista4`    AS priceList4',
  '`Precio_Lista5`    AS priceList5',
  '`Precio_Lista6`    AS priceList6',
  '`Iva_art`          AS vatRate'
].join(', ');

const BASE_SQL = `SELECT ${FIELDS} FROM \`art_deposito\``;

async function list({ search = '', page = 1, pageSize = 50 }) {
  const limit = Math.max(1, Math.min(Number(pageSize) || 50, 200));
  const offset = Math.max(0, ((Number(page) || 1) - 1) * limit);

  const params = [];
  let where = '';
  if (search) {
    where = ' WHERE `Codigo_art` LIKE ? OR `Descripcion_art` LIKE ?';
    const like = `%${search}%`;
    params.push(like, like);
  }

  const sql = `${BASE_SQL}${where} ORDER BY \`Codigo_art\` LIMIT ? OFFSET ?`;
  const [rows] = await db.query(sql, [...params, limit, offset]);

  const data = rows.map(r => ({
    code: r.code,
    description: r.description,
    stock: r.stock != null ? Number(r.stock) : null,  // numérico
    // Montos DECIMAL como string para preservar precisión
    priceCost: r.priceCost,      
    priceList1: r.priceList1,
    priceList2: r.priceList2,
    priceList3: r.priceList3,
    priceList4: r.priceList4,
    priceList5: r.priceList5,
    priceList6: r.priceList6,
    vatRate: r.vatRate != null ? Number(r.vatRate) : null // % como number
  }));

  return data;
}

module.exports = { ProductsService: { list } };
