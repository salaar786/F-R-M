// // // import React from 'react'

// // // const ProductList = () => {
// // //   return (
// // //     <div>
      
// // //     </div>
// // //   )
// // // }

// // // export default ProductList


// // // src/Screens/User/ProductList.jsx
// // import React from "react";
// // import {
// //   Grid,
// //   Card,
// //   CardMedia,
// //   Typography,
// //   Box,
// //   CardContent,
// //   Button,
// //   Rating,
// // } from "@mui/material";

// // // ✅ 17 working images from Pexels
// // const products = [
// //   {
// //     name: "Cheese Burger",
// //     price: 450,
// //     img: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
// //     rating: 4.5,
// //   },
// //   {
// //     name: "Italian Pizza",
// //     price: 1200,
// //     img: "https://images.pexels.com/photos/4109084/pexels-photo-4109084.jpeg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Crispy Fries",
// //     price: 250,
// //     img: "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
// //     rating: 4,
// //   },
// //   {
// //     name: "Grilled Sandwich",
// //     price: 350,
// //     img: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
// //     rating: 4.2,
// //   },
// //   {
// //     name: "BBQ Steak",
// //     price: 1800,
// //     img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
// //     rating: 4.8,
// //   },
// //   {
// //     name: "Shawarma Roll",
// //     price: 300,
// //     img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
// //     rating: 4.3,
// //   },
// //   {
// //     name: "Donuts",
// //     price: 200,
// //     img: "https://images.pexels.com/photos/1026124/pexels-photo-1026124.jpeg",
// //     rating: 4.6,
// //   },
// //   {
// //     name: "Ice Cream",
// //     price: 150,
// //     img: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
// //     rating: 4.7,
// //   },
// //   {
// //     name: "Hot Dog",
// //     price: 280,
// //     img: "https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg",
// //     rating: 4,
// //   },
// //   {
// //     name: "Fried Chicken",
// //     price: 900,
// //     img: "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg",
// //     rating: 4.4,
// //   },
// //   {
// //     name: "Pasta",
// //     price: 700,
// //     img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
// //     rating: 4.5,
// //   },
// //   {
// //     name: "Tacos",
// //     price: 400,
// //     img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
// //     rating: 4.1,
// //   },
// //   {
// //     name: "Chocolate Cake",
// //     price: 550,
// //     img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
// //     rating: 4.9,
// //   },
// //   {
// //     name: "Fresh Salad",
// //     price: 300,
// //     img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
// //     rating: 4.3,
// //   },
// //   {
// //     name: "Momos",
// //     price: 350,
// //     img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
// //     rating: 4.2,
// //   },
// //   {
// //     name: "BBQ Ribs",
// //     price: 1500,
// //     img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
// //     rating: 4.7,
// //   },
// //   {
// //     name: "Coffee",
// //     price: 180,
// //     img: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg",
// //     rating: 4.6,
// //   },
// // ];

// // const ProductList = () => {
// //   return (
// //     <Box sx={{ p: 4, backgroundColor: "#fff8f0", minHeight: "100vh" }}>
// //       {/* Header */}
// //       <Typography
// //         variant="h3"
// //         sx={{
// //           mb: 5,
// //           fontWeight: "bold",
// //           textAlign: "center",
// //           color: "#ff5722", // 🔥 orange header
// //           textTransform: "uppercase",
// //           letterSpacing: 2,
// //         }}
// //       >
// //         🍔 Our Delicious Products 🍕
// //       </Typography>

// //       {/* Product Grid */}
// //       <Grid container spacing={3} justifyContent="center">
// //         {products.map((item, index) => (
// //           <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
// //             <Card
// //               sx={{
// //                 borderRadius: 4,
// //                 boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
// //                 transition: "0.3s",
// //                 "&:hover": { transform: "scale(1.05)" },
// //               }}
// //             >
// //               <CardMedia
// //                 component="img"
// //                 height="200"
// //                 image={item.img}
// //                 alt={item.name}
// //                 sx={{ borderRadius: "16px 16px 0 0" }}
// //               />
// //               <CardContent sx={{ textAlign: "center" }}>
// //                 <Typography variant="h6" fontWeight="bold">
// //                   {item.name}
// //                 </Typography>
// //                 <Rating
// //                   value={item.rating}
// //                   precision={0.5}
// //                   readOnly
// //                   size="small"
// //                   sx={{ my: 1 }}
// //                 />
// //                 <Typography variant="subtitle1" color="text.secondary">
// //                   Rs. {item.price}
// //                 </Typography>
// //                 <Button
// //                   variant="contained"
// //                   fullWidth
// //                   sx={{
// //                     mt: 2,
// //                     borderRadius: 2,
// //                     py: 1,
// //                     backgroundColor: "#ff5722",
// //                     "&:hover": { backgroundColor: "#e64a19" },
// //                   }}
// //                 >
// //                   Add to Cart 🛒
// //                 </Button>
// //               </CardContent>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>
// //     </Box>
// //   );
// // };

// // export default ProductList;



// // src/Screens/User/ProductList.jsx
// import React from "react";
// import {
//   Grid,
//   Card,
//   CardMedia,
//   Typography,
//   Box,
//   CardContent,
//   Button,
//   Rating,
// } from "@mui/material";

// const products = [
//   {
//     name: "Cheese Burger",
//     price: 450,
//     img: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
//     rating: 4.5,
//   },
//   {
//     name: "Italian Pizza",
//     price: 1200,
//     img: "https://images.pexels.com/photos/4109084/pexels-photo-4109084.jpeg",
//     rating: 5,
//   },
//   {
//     name: "Crispy Fries",
//     price: 250,
//     img: "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
//     rating: 4,
//   },
//   {
//     name: "Grilled Sandwich",
//     price: 350,
//     img: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
//     rating: 4.2,
//   },
//   {
//     name: "BBQ Steak",
//     price: 1800,
//     img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
//     rating: 4.8,
//   },
//   {
//     name: "Shawarma Roll",
//     price: 300,
//     img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
//     rating: 4.3,
//   },
//   {
//     name: "Donuts",
//     price: 200,
//     img: "https://images.pexels.com/photos/1026124/pexels-photo-1026124.jpeg",
//     rating: 4.6,
//   },
//   {
//     name: "Ice Cream",
//     price: 150,
//     img: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
//     rating: 4.7,
//   },
//   {
//     name: "Hot Dog",
//     price: 280,
//     img: "https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg",
//     rating: 4,
//   },
//   {
//     name: "Fried Chicken",
//     price: 900,
//     img: "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg",
//     rating: 4.4,
//   },
//   {
//     name: "Pasta",
//     price: 700,
//     img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
//     rating: 4.5,
//   },
//   {
//     name: "Chocolate Cake",
//     price: 550,
//     img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
//     rating: 4.9,
//   },
//   {
//     name: "Fresh Salad",
//     price: 300,
//     img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
//     rating: 4.3,
//   },
//   {
//     name: "Momos",
//     price: 350,
//     img: "https://images.pexels.com/photos/1907649/pexels-photo-1907649.jpeg",
//     rating: 4.2,
//   },
//   {
//     name: "BBQ Ribs",
//     price: 1500,
//     img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
//     rating: 4.7,
//   },
//   {
//     name: "Coffee",
//     price: 180,
//     img: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg",
//     rating: 4.6,
//   },
// ];

// const ProductList = () => {
//   return (
//     <Box sx={{ p: 4, backgroundColor: "#fff8f0", minHeight: "100vh" }}>
//       {/* Header */}
//       <Typography
//         variant="h4"
//         sx={{
//           mb: 4,
//           fontWeight: "bold",
//           textAlign: "center",
//           color: "#ff5722",
//           textTransform: "uppercase",
//           letterSpacing: 2,
//         }}
//       >
//         🍔 Our Delicious Products 🍕
//       </Typography>

//       {/* Product Grid */}
//       <Grid container spacing={3} justifyContent="center">
//         {products.map((item, index) => (
//           <Grid item xs={12} sm={6} md={4} key={index}>
//             <Card
//               sx={{
//                 borderRadius: 3,
//                 boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
//                 transition: "0.3s",
//                 "&:hover": { transform: "scale(1.04)" },
//                 height: 320, // ✅ Chhota card height
//               }}
//             >
//               <CardMedia
//                 component="img"
//                 height="140" // ✅ image bhi chhoti
//                 image={item.img}
//                 alt={item.name}
//                 sx={{ borderRadius: "12px 12px 0 0", objectFit: "cover" }}
//               />
//               <CardContent sx={{ textAlign: "center", p: 2 }}>
//                 <Typography variant="subtitle1" fontWeight="bold">
//                   {item.name}
//                 </Typography>
//                 <Rating
//                   value={item.rating}
//                   precision={0.5}
//                   readOnly
//                   size="small"
//                   sx={{ my: 0.5 }}
//                 />
//                 <Typography variant="body2" color="text.secondary">
//                   Rs. {item.price}
//                 </Typography>
//                 <Button
//                   variant="contained"
//                   fullWidth
//                   sx={{
//                     mt: 1,
//                     borderRadius: 2,
//                     py: 0.5,
//                     fontSize: "0.8rem",
//                     backgroundColor: "#ff5722",
//                     "&:hover": { backgroundColor: "#e64a19" },
//                   }}
//                 >
//                   Add to Cart 🛒
//                 </Button>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default ProductList;



// src/Screens/User/ProductList.jsx
import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  Typography,
  Box,
  CardContent,
  Button,
  Rating,
} from "@mui/material";

// ✅ 17 working images from Pexels
const products = [
  {
    name: "Cheese Burger",
    price: 450,
    img: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
    rating: 4.5,
  },
  {
    name: "Italian Pizza",
    price: 1200,
    img: "https://images.pexels.com/photos/4109084/pexels-photo-4109084.jpeg",
    rating: 5,
  },
  {
    name: "Crispy Fries",
    price: 250,
    img: "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
    rating: 4,
  },
  {
    name: "Grilled Sandwich",
    price: 350,
    img: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
    rating: 4.2,
  },
  {
    name: "BBQ Steak",
    price: 1800,
    img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
    rating: 4.8,
  },
  {
    name: "Shawarma Roll",
    price: 300,
    img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    rating: 4.3,
  },
  {
    name: "Donuts",
    price: 200,
    img: "https://images.pexels.com/photos/1026124/pexels-photo-1026124.jpeg",
    rating: 4.6,
  },
  {
    name: "Ice Cream",
    price: 150,
    img: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
    rating: 4.7,
  },
  {
    name: "Hot Dog",
    price: 280,
    img: "https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg",
    rating: 4,
  },
  {
    name: "Fried Chicken",
    price: 900,
    img: "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg",
    rating: 4.4,
  },
  {
    name: "Pasta",
    price: 700,
    img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    rating: 4.5,
  },
  {
    name: "Tacos",
    price: 400,
    img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    rating: 4.1,
  },
  {
    name: "Chocolate Cake",
    price: 550,
    img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    rating: 4.9,
  },
  {
    name: "Fresh Salad",
    price: 300,
    img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    rating: 4.3,
  },
  {
    name: "Momos",
    price: 350,
    img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    rating: 4.2,
  },
  {
    name: "BBQ Ribs",
    price: 1500,
    img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
    rating: 4.7,
  },
  {
    name: "Coffee",
    price: 180,
    img: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg",
    rating: 4.6,
  },
];

const ProductList = () => {
  return (
    <Box sx={{ p: 4, backgroundColor: "#fff8f0", minHeight: "100vh" }}>
      {/* Header */}
      <Typography
        variant="h4"
        sx={{
          mb: 5,
          fontWeight: "bold",
          textAlign: "center",
          color: "#ff5722",
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        🍔 Our Delicious Products 🍕
      </Typography>

      {/* Product Grid */}
      <Grid container spacing={3} justifyContent="center">
        {products.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            >
              <CardMedia
                component="img"
                height="150" // 👈 image chhoti
                image={item.img}
                alt={item.name}
                sx={{ borderRadius: "12px 12px 0 0", objectFit: "cover" }}
              />
              <CardContent sx={{ textAlign: "center", p: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {item.name}
                </Typography>
                <Rating
                  value={item.rating}
                  precision={0.5}
                  readOnly
                  size="small"
                  sx={{ my: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  Rs. {item.price}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 1,
                    borderRadius: 2,
                    py: 0.7,
                    backgroundColor: "#ff5722",
                    fontSize: "0.8rem",
                    "&:hover": { backgroundColor: "#e64a19" },
                  }}
                >
                  Add to Cart 🛒
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
