// react
import { useEffect, useState } from "react";

// services
import { getProducts, createProduct, updateProduct } from "../api/products";

// styles
import "../styles/product-page.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", ean: "" });
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", ean: "" });
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    load();
  }, [filter]);

  async function load() {
    setProducts(await getProducts(filter));
    setPage(1);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await createProduct(form);
    setForm({ name: "", ean: "" });
    load();
  }

  function handleEditClick(product) {
    setEditId(product.id);
    setEditForm({ name: product.name, ean: product.ean || "" });
  }

  function handleEditChange(e) {
    const { name, value } = e.target;
    setEditForm((f) => ({ ...f, [name]: value }));
  }

  async function handleEditSave(id) {
    await updateProduct(id, editForm);
    setEditId(null);
    setEditForm({ name: "", ean: "" });
    load();
  }

  function handleEditCancel() {
    setEditId(null);
    setEditForm({ name: "", ean: "" });
  }

  function handleFilterChange(e) {
    setFilter(e.target.value);
  }

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  const paginatedProducts = products.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="container-product">
      <h1 className="title-product">Produtos</h1>

      <form className="card-product" onSubmit={handleSubmit}>
        <input
          className="input-product"
          placeholder="Nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="input-product"
          placeholder="EAN"
          value={form.ean}
          onChange={(e) => setForm({ ...form, ean: e.target.value })}
        />
        <button className="button-product" type="submit">
          Adicionar
        </button>
      </form>

      <div className="card filter-card-product">
        <input
          className="input-product"
          placeholder="Filtrar por nome do produto"
          value={filter}
          onChange={handleFilterChange}
        />
      </div>

      <div className="card-product">
        <table className="table-product">
          <thead>
            <tr>
              <th>Nome</th>
              <th>EAN</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan={3} className="table-empty-product">
                  Nenhum produto encontrado.
                </td>
              </tr>
            ) : (
              paginatedProducts.map((p) => (
                <tr key={p.id}>
                  {editId === p.id ? (
                    <>
                      <td>
                        <input
                          className="input-product"
                          name="name"
                          value={editForm.name}
                          onChange={handleEditChange}
                          required
                        />
                      </td>
                      <td>
                        <input
                          className="input-product"
                          name="ean"
                          value={editForm.ean}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <button
                          className="button-product small"
                          type="button"
                          onClick={() => handleEditSave(p.id)}
                        >
                          Salvar
                        </button>
                        <button
                          className="button-product small"
                          type="button"
                          onClick={handleEditCancel}
                          style={{ marginLeft: 4 }}
                        >
                          Cancelar
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{p.name}</td>
                      <td>{p.ean || "sem EAN"}</td>
                      <td>
                        <button
                          className="button-product small"
                          type="button"
                          onClick={() => handleEditClick(p)}
                        >
                          Editar
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div className="pagination-product">
            <button
              className="button-product"
              type="button"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </button>
            <span className="pagination-info-product">
              Página {page} de {totalPages}
            </span>
            <button
              className="button-product"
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

export default ProductsPage;
