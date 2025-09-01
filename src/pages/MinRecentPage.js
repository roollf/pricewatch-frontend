// react
import { useEffect, useState } from "react";

// services
import { getMinRecent } from "../api/prices";

// styles
import "../styles/minrecent-page.css";

function MinRecentPage() {
  const [data, setData] = useState([]);
  const [days, setDays] = useState(14);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    load(days);
    setPage(1);
  }, [days]);

  async function load(selectedDays) {
    setData(await getMinRecent(selectedDays));
  }

  const filteredData = data.filter((d) =>
    d.product_name.toLowerCase().includes(filter.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="container">
      <h1 className="title">Menores preços recentes</h1>

      <div className="filter-days" style={{ gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <label htmlFor="days">Intervalo de dias:&nbsp;</label>
          <input
            id="days"
            className="input-days"
            type="number"
            min={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
          />
        </div>
        <input
          className="input-days"
          style={{ minWidth: "50%" }}
          type="text"
          placeholder="Filtrar por nome do produto"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        />
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Menor preço</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ color: "#888", fontStyle: "italic" }}>
                  Nenhum produto encontrado.
                </td>
              </tr>
            ) : (
              paginatedData.map((d) => (
                <tr key={d.product_id}>
                  <td>{d.product_name}</td>
                  <td>
                    {Number(d.min_price).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </td>
                  <td>{new Date(d.min_date).toLocaleDateString("pt-BR")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div className="pagination-minrecent">
            <button
              className="button"
              type="button"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </button>
            <span className="pagination-info">
              Página {page} de {totalPages}
            </span>
            <button
              className="button"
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

export default MinRecentPage;
