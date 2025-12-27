// @ts-nocheck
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
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "react-router-dom";
import { useState } from "react";
import ProductDetails from "../../components/main/ProductDetails";
import productsData from "../../data/products"; // المنتجات من ملف ثابت
import { useCart } from "../../context/CartContext";

const WomenCategory = () => {
    const { subcategory } = useParams();
    const [open, setOpen] = useState(false);
    const [clickedProduct, setClickedProduct] = useState({});
    // eslint-disable-next-line no-unused-vars
    const { addToCart } = useCart();

    const handleClickOpen = (product) => {
        setClickedProduct(product);
        setOpen(true);
    };
    const handleClose = () => setOpen(false);

    // فلترة المنتجات حسب الـ subcategory
    const filteredProducts = productsData.filter(
        (p) =>
            p.subcategory?.toLowerCase() === subcategory?.toLowerCase() &&
            p.category?.toLowerCase() === "women"
    );

    return (
        <Container sx={{ py: 8 }}>
            {/* عنوان الصفحة */}
            <Box mb={4}>
                <Typography variant="h5" fontWeight="bold">
                    {subcategory?.toUpperCase()} Collection
                </Typography>
                <Typography fontWeight={300} variant="body1">
                    Discover the best {subcategory} for women
                </Typography>
            </Box>

            {/* عرض المنتجات */}
            <AnimatePresence>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fill, minmax(280px, 1fr))"
                    gap={4}
                >
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => {
                            const {
                                id,
                                productTitle,
                                productPrice,
                                oldPrice,
                                productDescription,
                                productRating,
                                productimg,
                                discountPercent,
                            } = item;

                            const discount = discountPercent
                                ? discountPercent
                                : oldPrice
                                ? Math.round(
                                      ((oldPrice - productPrice) / oldPrice) *
                                          100
                                  )
                                : 0;

                            return (
                                <Card
                                    component={motion.section}
                                    layout
                                    initial={{ transform: "scale(0)" }}
                                    animate={{ transform: "scale(1)" }}
                                    transition={{
                                        duration: 1.3,
                                        type: "spring",
                                        stiffness: 50,
                                    }}
                                    key={id}
                                    sx={{
                                        maxWidth: 333,
                                        mt: 4,
                                        position: "relative",
                                        overflow: "hidden",
                                        ":hover .MuiCardMedia-root": {
                                            rotate: "1deg",
                                            scale: "1.1",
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

                                    {productimg?.length > 0 && (
                                        <CardMedia
                                            sx={{ height: 277 }}
                                            image={productimg[0]}
                                            title={productTitle}
                                        />
                                    )}

                                    <CardContent>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography
                                                gutterBottom
                                                variant="h6"
                                                component="div"
                                            >
                                                {productTitle}
                                            </Typography>
                                            <Typography
                                                variant="subtitle1"
                                                component="p"
                                            >
                                                ${productPrice}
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
                                            {productDescription}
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
                                        >
                                            <AddShoppingCartOutlinedIcon
                                                sx={{ mr: 1 }}
                                                fontSize="small"
                                            />
                                            add to cart
                                        </Button>
                                        <Rating
                                            precision={0.1}
                                            name="read-only"
                                            value={productRating}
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

export default WomenCategory;
