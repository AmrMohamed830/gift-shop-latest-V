// @ts-nocheck
/* eslint-disable no-unused-vars */
import {
    Box,
    Button,
    Container,
    Typography,
    Card,
    CardContent,
    CardMedia,
    CardActions,
    Rating,
    Chip,
    Stack,
    Dialog,
    IconButton,
} from "@mui/material";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { Close } from "@mui/icons-material";
import { AnimatePresence, motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductDetails from "../../components/main/ProductDetails";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";

const MenCategory = () => {
    const { subcategory } = useParams();
    const [open, setOpen] = useState(false);
    const [clickedProduct, setClickedProduct] = useState({});
    const { addToCart } = useCart();

    const handleClickOpen = (product) => {
        setClickedProduct(product);
        setOpen(true);
    };
    const handleClose = () => setOpen(false);

    // فلترة المنتجات حسب الـ subcategory
    const filteredProducts = products.filter(
        (p) => p.category === "men" && p.subcategory === subcategory
    );

    return (
        <Container sx={{ py: 8 }}>
            {/* عنوان الصفحة */}
            <Box mb={4}>
                <Typography variant="h5" fontWeight="bold">
                    {subcategory?.toUpperCase()} Collection
                </Typography>
                <Typography fontWeight={300} variant="body1">
                    Discover the best {subcategory} for men
                </Typography>
            </Box>

            {/* المنتجات */}
            <AnimatePresence>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fill, minmax(280px, 1fr))"
                    gap={4}
                >
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => {
                            const discount = item.discountPercent || 0;
                            return (
                                <Card
                                    key={item.id}
                                    component={motion.div}
                                    layout
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    sx={{
                                        maxWidth: 333,
                                        mt: 4,
                                        position: "relative",
                                        ":hover .MuiCardMedia-root": {
                                            scale: 1.1,
                                            transition: "0.35s",
                                        },
                                    }}
                                >
                                    {discount > 0 && (
                                        <Chip
                                            label={`-${discount}%`}
                                            color="error"
                                            sx={{
                                                position: "absolute",
                                                top: 10,
                                                left: 10,
                                                fontWeight: "bold",
                                            }}
                                        />
                                    )}
                                    <CardMedia
                                        sx={{ height: 277 }}
                                        image={item.productimg?.[0]}
                                        title={item.productTitle}
                                    />
                                    <CardContent>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography
                                                gutterBottom
                                                variant="h6"
                                            >
                                                {item.productTitle}
                                            </Typography>
                                            <Typography variant="subtitle1">
                                                ${item.productPrice}
                                            </Typography>
                                        </Stack>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                height: 40,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                            }}
                                        >
                                            {item.productDescription}
                                        </Typography>
                                    </CardContent>
                                    <CardActions
                                        sx={{ justifyContent: "space-between" }}
                                    >
                                        <Button
                                            onClick={() =>
                                                handleClickOpen(item)
                                            }
                                            sx={{ textTransform: "capitalize" }}
                                            size="large"
                                            startIcon={
                                                <AddShoppingCartOutlinedIcon />
                                            }
                                        >
                                            add to cart
                                        </Button>
                                        <Rating
                                            precision={0.1}
                                            value={item.productRating}
                                            readOnly
                                        />
                                    </CardActions>
                                </Card>
                            );
                        })
                    ) : (
                        <Typography
                            variant="h6"
                            textAlign="center"
                            color="text.secondary"
                            sx={{ gridColumn: "1 / -1", mt: 5 }}
                        >
                            No products found for "{subcategory}"
                        </Typography>
                    )}
                </Box>
            </AnimatePresence>

            {/* Dialog عرض التفاصيل */}
            <Dialog
                sx={{ ".MuiPaper-root": { minWidth: { xs: "100%", md: 800 } } }}
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <IconButton
                    sx={{
                        ":hover": {
                            color: "red",
                            rotate: "180deg",
                            transition: "0.3s",
                        },
                        position: "absolute",
                        top: 0,
                        right: 10,
                    }}
                    onClick={handleClose}
                >
                    <Close />
                </IconButton>
                <ProductDetails clickedProduct={clickedProduct} />
            </Dialog>
        </Container>
    );
};

export default MenCategory;
