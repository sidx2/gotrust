import { useCallback, useEffect, useState } from 'react';
import './App.css'

/*
Build a small e-commerce product page with the following:
Requirements
Fetch products from an API.
Display products in a grid.
Add products to cart.
Cart should show:
Product name
Price
Quantity
Total
Search products by name.
Add category filtering.
Show loading and error states.
Search should be debounced.
Persist cart in localStorage.
Quantity should be increment/decrement.
Prevent adding unavailable products.
UI should be responsive.
GET: https://mocki.io/v1/c67e132b-095a-4c2f-9741-fb6145783391
*/

const ProductCard = ({ product, addToCartCB }) => {
  return (
    <>
      <div className='grid-item'>
        <img className='image' src={product.imageUrl} alt="" />
        <div className="name">{product.name} ({product.rating}/5)</div>
        <div className="desc">{product.description}</div>
        <div className="price">{product.price.amount} {product.price.currency}</div>
        <button onClick={addToCartCB}>Add to cart</button>
        <div className="items-left"><strong>{product.inventory.stock}</strong> Items Left</div>
      </div>
    </>
  )
}
function App() {
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://mocki.io/v1/c67e132b-095a-4c2f-9741-fb6145783391");
      const resJson = await res.json();

      setProducts(resJson.data.products);
      console.log("resjson: ", resJson);
    }

    fetchProducts();

  }, [])

  const addToCartCB = useCallback((product) => {
    console.log("prod: ", product);
    setCart((cart) => [...cart, { ...structuredClone(product), qt: 1 }]);
  }, []);

  const updateQuantitiy = (product: any, qt: number) => {
    product.qt = qt;
    setCart((prev) => {
      return prev.map(prod => {
        if (prod.id === product.id) {
          return product
        }
        return prod;
      });
    });
  }

  return (
    <>
      <div className="cart-button">
        CART ({cart.length})
      </div>

      <div className="cart-slider">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            {item.name}
            <div className="item-qt">
              Quantity:
              <button onClick={() => updateQuantitiy(item, item.qt - 1)}>-</button>
              {item.qt}
              <button onClick={() => updateQuantitiy(item, item.qt + 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className='grid-container'>
        {
          products.length && products.map((product: any) => (
            <ProductCard key={product.id} product={product} addToCartCB={() => addToCartCB(product)}></ProductCard>
          ))
        }
      </div>

    </>
  )
}

export default App
