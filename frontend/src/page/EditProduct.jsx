import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import ProductForm from "../components/ProductForm";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
      alert("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProduct = async (data) => {
    try {
      data.append("_method", "PUT");

      await api.post(`/products/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating product:", error);

      if (error.response?.data?.errors) {
        console.log(error.response.data.errors);
      }

      alert("Failed to update product");
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (loading) {
    return <p className="loading">Loading product...</p>;
  }

  if (!product) {
    return <p className="empty-message">Product not found.</p>;
  }

  return (
    <div className="page-container">
      <h1>Edit Product</h1>

      <ProductForm
        initialData={product}
        onSubmit={handleUpdateProduct}
        buttonText="Update Product"
      />
    </div>
  );
}

export default EditProduct;