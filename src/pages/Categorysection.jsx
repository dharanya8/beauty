import { useNavigate } from "react-router-dom";
import { Categoryslides } from "../components/products";

export default function CategorySection() {
  const navigate = useNavigate();

  return (
    <div className="category-grid">
      {Categoryslides.map((item) => (
        <div
          key={item.id}
          className="category-card"
          onClick={() => navigate(`/category/${item.name.toLowerCase()}`)}
          style={{ cursor: "pointer" }}
        >
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
  );
}