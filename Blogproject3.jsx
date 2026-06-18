import React, { useState, useEffect } from "react";

export default function Blogproject3() {
  const [product, setProduct] = useState({
    title: "",
    image: "",
    blog: "",
  });

  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];

    const validData = data.filter(
      (item) => item?.title && item?.image && item?.blog
    );

    setProducts(validData);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

  

    let updatedProducts;

    if (editIndex !== null) {
      updatedProducts = [...products];
      updatedProducts[editIndex] = product;
      setEditIndex(null);
    } else {
      updatedProducts = [...products, product];
    }

    setProducts(updatedProducts);
    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    setProduct({
      title: "",
      image: "",
      blog: "",
    });
  }

  function Delete(index) {
    const updated = products.filter((_, i) => i !== index);

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  }

  function Edit(index) {
    setProduct(products[index]);
    setEditIndex(index);
  }

  const filteredProducts = [...products]
    .filter((item) =>
      (item.title || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "az") {
        return (a.title || "").localeCompare(
          b.title || ""
        );
      }

      if (sort === "za") {
        return (b.title || "").localeCompare(
          a.title || ""
        );
      }

      return 0;
    });
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
    padding: "40px",
    fontFamily: "'Poppins', sans-serif",
  },

  formCard: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "30px",
    borderRadius: "20px",
    marginBottom: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#fff",
    fontSize: "32px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    outline: "none",
  },

  textarea: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    resize: "none",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg,#f59e0b,#f97316)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
  },

  topBar: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
  },

  search: {
    flex: 1,
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
  },

  select: {
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "#0f0f0f",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))",
    gap: "25px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    transition: "0.3s ease",
  },

  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
  },

  title: {
    padding: "15px 20px 0",
    fontSize: "24px",
    fontWeight: "700",
    color: "#1e293b",
  },

  blog: {
    padding: "10px 20px",
    color: "#64748b",
    lineHeight: "1.8",
    fontSize: "15px",
  },

  btnGroup: {
    display: "flex",
    gap: "10px",
    padding: "15px 20px 20px",
  },

  editBtn: {
    flex: 1,
    background: "#10b981",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },

  deleteBtn: {
    flex: 1,
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },

  noData: {
    textAlign: "center",
    color: "#fff",
    marginTop: "40px",
    fontSize: "20px",
    fontWeight: "500",
  },
};

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h1 style={styles.heading}>📝 Blog In Your Thoughts</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter Blog Title"
            value={product.title}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="image"
            placeholder="Enter Image URL"
            value={product.image}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="blog"
            rows="4"
            placeholder="Enter Blog Content"
            value={product.blog}
            onChange={handleChange}
            style={styles.textarea}
          />

          <button type="submit" style={styles.button}>
            {editIndex !== null ? "Update Blog" : "Add Blog"}
          </button>
        </form>
      </div>

      <div style={styles.topBar}>
        <input
          type="text"
          placeholder="🔍 Search Blog..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={styles.select}
        >
          <option value="">Sort</option>
          <option value="az">A-Z</option>
          <option value="za">Z-A</option>
        </select>
      </div>

      <div style={styles.grid}>
        {filteredProducts.map((item, index) => (
          <div key={index} style={styles.card}>
            <img
              src={item.image}
              alt={item.title}
              style={styles.image}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/300x220?text=No+Image";
              }}
            />

            <h3 style={styles.title}>{item.title}</h3>

            <p style={styles.blog}>{item.blog}</p>

            <div style={styles.btnGroup}>
              <button
                type="button"
                style={styles.editBtn}
                onClick={() => Edit(index)}
              >
                Edit
              </button>

              <button
                type="button"
                style={styles.deleteBtn}
                onClick={() => Delete(index)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <h2 style={styles.noData}>No Blogs Found</h2>
      )}
    </div>
  );
}