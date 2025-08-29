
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

const foodItems = [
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
];

const OrderForm = () => {
  return (
    <Box sx={{ p: 4, backgroundColor: "#fdfdfd", minHeight: "100vh" }}>
      {/* Header */}
      <Typography
        variant="h4"
        sx={{
          mb: 5,
          fontWeight: "bold",
          textAlign: "center",
          color: "#e63946", // 🔴 Header color change
          letterSpacing: 1.5,
        }}
      >
        🍔 OUR SPECIAL MENU 🍕
      </Typography>

      {/* Food Grid */}
      <Grid container spacing={3} justifyContent="center">
        {foodItems.map((food, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                transition: "0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={food.img}
                alt={food.name}
                sx={{ borderRadius: "16px 16px 0 0" }}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  color="text.primary"
                >
                  {food.name}
                </Typography>
                <Rating
                  value={food.rating}
                  precision={0.5}
                  readOnly
                  size="small"
                  sx={{ my: 1 }}
                />
                <Typography variant="subtitle1" color="text.secondary">
                  Rs. {food.price}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 2,
                    borderRadius: 2,
                    py: 1,
                    backgroundColor: "#e63946",
                    "&:hover": { backgroundColor: "#b71c1c" },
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

export default OrderForm;
