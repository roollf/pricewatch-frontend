// react
import React, { useEffect, useState } from "react";

// services
import { getPrices, createPrice } from "../api/prices";
import { getProducts } from "../api/products";

// styles
import "../styles/price-page.css";

function PricesPage() {
  const [prices, setPrices] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ product_id: "", price: "", date: "" });
  const [openProductId, setOpenProductId] = useState(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [pricesPage, setPricesPage] = useState({});
  const [dateFilter, setDateFilter] = useState({ start: "", end: "" });
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    load();
  }, [filter, dateFilter]);

  async function load() {
    const filters = {};

    if (filter) filters.name = filter;
    if (dateFilter.start) filters.start = dateFilter.start;
    if (dateFilter.end) filters.end = dateFilter.end;

    setPrices(
      await getPrices({ start: dateFilter.start, end: dateFilter.end })
    );

    setProducts(await getProducts());
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const payload = {
      product_id: parseInt(form.product_id, 10),
      price: Math.max(0.01, parseFloat(form.price)),
      date: form.date,
    };

    try {
      await createPrice(payload);
      setForm({ product_id: "", price: "", date: "" });
      load();
    } catch (err) {
      console.log("Erro ao cadastrar preço:", err);
      if (
        err &&
        err.message &&
        (err.message.includes("Preço já cadastrado para essa data") ||
          err.message.includes("Conflict"))
      ) {
        setError("Já existe um preço cadastrado para esse produto nesta data.");
      } else if (err && err.message) {
        setError(err.message);
      } else {
        setError("Erro ao cadastrar preço.");
      }
    }
  }

  const pricesByProduct = prices.reduce((acc, pr) => {
    if (pr.product) {
      const id = pr.product.id;
      if (!acc[id]) acc[id] = { product: pr.product, prices: [] };
      acc[id].prices.push(pr);
    }
    return acc;
  }, {});

  Object.values(pricesByProduct).forEach(({ prices }) => {
    prices.sort((a, b) => {
      if (a.date > b.date) return -1;
      if (a.date < b.date) return 1;
      return 0;
    });
  });

  const groupedProducts = Object.values(pricesByProduct).filter(({ product }) =>
    product.name.toLowerCase().includes(filter.toLowerCase())
  );

  const totalPages = Math.ceil(groupedProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = groupedProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="container-price">
      <h1 className="title-price">Preços</h1>

      {error && <div className="error-message-price">{error}</div>}

      <div className="card filter-card-price">
        <input
          className="input-price"
          placeholder="Filtrar por nome do produto"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <div style={{ display: "flex", gap: "8px" }}>
          <input
            className="input-price"
            type="date"
            value={dateFilter.start}
            onChange={(e) =>
              setDateFilter((df) => ({ ...df, start: e.target.value }))
            }
            placeholder="Data inicial"
          />
          <span style={{ alignSelf: "center" }}>até</span>
          <input
            className="input-price"
            type="date"
            value={dateFilter.end}
            onChange={(e) =>
              setDateFilter((df) => ({ ...df, end: e.target.value }))
            }
            placeholder="Data final"
          />
        </div>
      </div>

      <form className="card-price" onSubmit={handleSubmit}>
        <select
          className="input-price"
          value={form.product_id}
          onChange={(e) => setForm({ ...form, product_id: e.target.value })}
          required
        >
          <option value="">Selecione um produto</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <input
          className="input-price"
          type="number"
          step="0.01"
          min="0"
          placeholder="Preço"
          value={form.price}
          onChange={(e) => {
            let value = e.target.value.replace(",", ".");
            setForm({ ...form, price: value });
          }}
          required
        />
        <input
          className="input-price"
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <button className="button-price" type="submit">
          Adicionar
        </button>
      </form>

      <div className="card-price">
        <table className="table-price">
          <thead>
            <tr>
              <th>Produto</th>
              <th>EAN</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan={3} className="table-empty-price">
                  Nenhum produto encontrado.
                </td>
              </tr>
            ) : (
              paginatedProducts.map(({ product, prices }) => (
                <React.Fragment key={product.id}>
                  <tr
                    className={`expandable ${
                      openProductId === product.id ? "expanded" : ""
                    }`}
                    onClick={() =>
                      setOpenProductId(
                        openProductId === product.id ? null : product.id
                      )
                    }
                  >
                    <td>{product.name}</td>
                    <td>{product.ean}</td>
                    <td>
                      <button className="button-price small" type="button">
                        {openProductId === product.id ? "Fechar" : "Ver preços"}
                      </button>
                    </td>
                  </tr>
                  {openProductId === product.id && (
                    <tr>
                      <td colSpan={3} className="prices-subrow-price">
                        <div className="prices-subtable-price">
                          {(() => {
                            const pageSize = 5;
                            const currentPage = pricesPage[product.id] || 1;
                            const totalPrices = prices.length;
                            const totalPages = Math.ceil(
                              totalPrices / pageSize
                            );
                            const paginatedPrices = prices.slice(
                              (currentPage - 1) * pageSize,
                              currentPage * pageSize
                            );
                            return (
                              <>
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Preço</th>
                                      <th>Data</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {paginatedPrices.map((pr) => {
                                      const priceFormatted = Number(
                                        pr.price
                                      ).toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                      });
                                      let dateFormatted = pr.date;
                                      if (pr.date && pr.date.includes("-")) {
                                        const [y, m, d] = pr.date.split("-");
                                        dateFormatted = `${d}/${m}/${y}`;
                                      }
                                      return (
                                        <tr key={pr.id}>
                                          <td>{priceFormatted}</td>
                                          <td>{dateFormatted}</td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                                {totalPages > 1 && (
                                  <div
                                    className="pagination-price"
                                    style={{ marginTop: "12px" }}
                                  >
                                    <button
                                      className="button-price"
                                      type="button"
                                      disabled={currentPage === 1}
                                      onClick={() =>
                                        setPricesPage((p) => ({
                                          ...p,
                                          [product.id]:
                                            (p[product.id] || 1) - 1,
                                        }))
                                      }
                                    >
                                      Anterior
                                    </button>
                                    <span className="pagination-info-price">
                                      Página {currentPage} de {totalPages}
                                    </span>
                                    <button
                                      className="button-price"
                                      type="button"
                                      disabled={currentPage === totalPages}
                                      onClick={() =>
                                        setPricesPage((p) => ({
                                          ...p,
                                          [product.id]:
                                            (p[product.id] || 1) + 1,
                                        }))
                                      }
                                    >
                                      Próxima
                                    </button>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
        {totalPages > 1 && paginatedProducts.length > 0 && (
          <div className="pagination-price">
            <button
              className="button-price"
              type="button"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </button>
            <span className="pagination-info-price">
              Página {page} de {totalPages}
            </span>
            <button
              className="button-price"
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Próxima
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PricesPage;
