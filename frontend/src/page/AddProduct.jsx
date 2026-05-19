import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import ProductForm from "../components/ProductForm";

function AddProduct() {
  const navigate = useNavigate();

  const handleAddProduct = async (data) => {
    try {
      await api.post("/products", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product added successfully");
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);

      if (error.response?.data?.errors) {
        console.log(error.response.data.errors);
      }

      alert("Failed to add product");
    }
  };

  return (
    <div className="page-container">
      <h1>Add Product</h1>

      <ProductForm
        initialData={null}
        onSubmit={handleAddProduct}
        buttonText="Add Product"
      />
    </div>
  );
}

export default AddProduct;