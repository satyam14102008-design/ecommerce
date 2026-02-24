import { useNavigate } from "react-router-dom";
import Content from "./content";
import Footer from "./Footer";
import Header from "./Header";
import Highlights from "./Highlights";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      {/* 🔹 Navigation Buttons */}
      <div style={{ textAlign: "center", margin: "20px" }}>
        <button
          style={{ marginRight: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/products")}
        >
          View Products
        </button>

        <button
          style={{ padding: "10px 20px" }}
          onClick={() => navigate("/api-products")}
        >
          View API Products
        </button>
      </div>

      <Content />
      <Highlights />
      <Footer />
    </>
  );
}

export default Home;
