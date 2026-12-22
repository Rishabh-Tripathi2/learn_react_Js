import { useEffect, useState } from "react";
import CardProduct from "./Card";
import { Box, CircularProgress, Typography } from "@mui/material";
import ErrorPage from "./ErrorPage";

export default function CallApI() {
  const [products, setProduct] = useState({
    data: [],
    loading: true,
    error: null,
  });
  const [reAgain, setAgain] = useState(false);
  function reCall() {
    setAgain(!reAgain);
  }
  useEffect(() => {
    let controller = new AbortController();
    async function fetchdata() {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=0", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("wrong went gone");

        const plist = await response.json();

        setProduct({
          data: plist.products,
          loading: false,
          error: null,
        });
      } catch (error) {
        setProduct({
          data: [],
          loading: false,
          error: error.message,
        });
      }
    }
    fetchdata();
    return () => {
      controller.abort();
    };
  }, [reAgain]);

  if (products.loading)
    return (
      <Box
        sx={{
          display: "flex",
          minHeight: "90vh",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
          backgroundColor: "#f8fafc",
        }}
      >
        <CircularProgress />
      </Box>
    );

  if (products.error)
    return <ErrorPage error={products.error} reCall={reCall} />;
  return (
   <>
        <Typography sx={{
            textShadow:'2px 2px 2px red'
        }} variant="h3">
            All Product-Items
        </Typography>
         <Box sx={{
        display:'flex',
        justifyContent:'center',
        flexWrap:'wrap'
    }} >
      {products.data.map((item, idx) => {        
       return <CardProduct
            key={idx}
          title={item.title}
          description={item.description.slice(0,80)}
          category={item.category}
          price={item.price}
          rating={item.rating}
          discount={item.discountPercentage}
          brand={item.brand}
          thumbnail={item.thumbnail}
        />;
      })}
    </Box>
   </>
  );
}
