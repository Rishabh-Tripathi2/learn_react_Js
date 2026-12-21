// function Basic(){
//     return (
//         <div>


//         </div>
//     )
// }
// export default Basic;

import ProductCard from "./productCard";

const Basic =()=>{
    const product=[{
    "id": 1,
    "title": "Wireless Noise-Canceling Headphones",
    "price": 149.99,
    "description": "Over-ear Bluetooth headphones with active noise cancellation, 30-hour battery life, and plush memory foam cushions."
  },
  {
    "id": 2,
    "title": "Minimalist Leather Backpack",
    "price": 89.5,
    "description": "Water-resistant everyday backpack with a padded 15-inch laptop sleeve and hidden travel pockets."
  },
  {
    "id": 3,
    "title": "Stainless Steel Insulated Tumbler",
    "price": 24.99,
    "description": "Double-wall vacuum tumbler that keeps drinks hot for 12 hours or iced for 24 hours without sweating."
  },
  {
    "id": 4,
    "title": "Mechanical Compact Keyboard",
    "price": 109.0,
    "description": "75% hot-swappable mechanical keyboard with tactile switches, white backlighting, and USB-C connectivity."
  },
  {
    "id": 5,
    "title": "Ceramic Pour-Over Coffee Maker",
    "price": 34.0,
    "description": "Ribbed stoneware dripper designed for even extraction and clean, aromatic home brewing."
  },
  {
    "id": 6,
    "title": "Everyday Cotton Crewneck Tee",
    "price": 19.99,
    "description": "Midweight combed cotton t-shirt with a relaxed fit and reinforced collar that holds its shape."
  },
  {
    "id": 7,
    "title": "Smart Fitness Band",
    "price": 59.99,
    "description": "Lightweight wrist tracker with heart-rate monitoring, sleep stages, workout auto-detection, and 10-day battery."
  },
  {
    "id": 8,
    "title": "Ergonomic Desk Lamp",
    "price": 45.0,
    "description": "Adjustable LED task lamp with three color temperatures, stepless dimming, and a built-in USB charging port."
  },
  {
    "id": 9,
    "title": "Canvas Weekender Duffel",
    "price": 74.99,
    "description": "Cabin-friendly travel bag made from heavy waxed canvas with brass hardware and a detachable shoulder strap."
  },
  {
    "id": 10,
    "title": "Matte Hydrating Lip Balm Set",
    "price": 16.5,
    "description": "Pack of three shea and jojoba balms that smooth dry lips with a soft, non-sticky finish."
  }
];
    console.log("Basic list card");
    
    
    return (
        <div style={{
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
            gap:'10px',
            flexWrap:'wrap'
        }}>
            {
                product.map((data,idx)=>(
                    <ProductCard key={idx} item={data} />
                ))
            }
        </div>
    )
}
export default Basic;