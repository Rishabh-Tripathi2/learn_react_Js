import  { Component } from "react";
import ProductCard from "./productCard";

export class ProductShouldUpdate extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: "Mobile", price: 10000 },
        { id: 2, name: "Laptop", price: 50000 },
        { id: 3, name: "Headphone", price: 2000 },
      ],
    };
  }

  update = () => {
    this.setState((prevState) => ({
      products: prevState.products.map((data) =>
        data.id == 3 ? { ...data, price: 100000 } : data,
      ),
    }));
  };

  render() {
    return  <div>
        <button onClick={this.update}>
          Update Headphone Price
        </button>

        {this.state.products.map(product => (
            <ProductCard key={product.id} product={product} />
        ))}
      </div>
  }
}

export default ProductShouldUpdate;
