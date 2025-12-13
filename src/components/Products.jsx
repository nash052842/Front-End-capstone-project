import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState(""); // for new product name
  const [instock, setInstock] = useState(""); // for new product instock

  // Fetch products from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  // Function to add a new product
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/products/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, instock }),
    })
      .then(res => res.json())
      .then(newProduct => {
        setProducts([...products, newProduct]); // add to list
        setName(""); // clear inputs
        setPrice("");
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Products</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Add Product</button>
      </form>

      {products.map(product => (
        <div key={product.id}>
          <p>{product.name} - ${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;
