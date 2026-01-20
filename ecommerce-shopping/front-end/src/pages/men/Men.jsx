import {
    Box,
    Container,
    Typography,
    Stack,
    Grid,
    Rating,
    IconButton,
    Chip,
    Button,
    Dialog,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Link } from "react-router-dom";
import { useState } from "react";
// @ts-ignore
import products from "../../data/products";
import { AddShoppingCartOutlined, Visibility, Close } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import ProductDetails from "../../components/main/ProductDetails";

const CategoryButton = styled(Button)(({ theme, active }) => ({
    borderRadius: 20,
    padding: "8px 24px",
    textTransform: "capitalize",
    fontWeight: 600,
    border: `1px solid ${active ? "transparent" : theme.palette.divider}`,
    background: active
        ? "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)"
        : "transparent",
    color: active ? "#fff" : theme.palette.text.primary,
    boxShadow: active ? "0 4px 15px rgba(233, 69, 96, 0.4)" : "none",
    transition: "all 0.3s ease",
    "&:hover": {
        background: active
            ? "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)"
            : alpha(theme.palette.primary.main, 0.05),
        border: `1px solid ${active ? "transparent" : theme.palette.primary.main}`,
        transform: "translateY(-2px)",
    },
}));

const ProductCard = styled(motion.div)(({ theme }) => ({
    position: "relative",
    maxWidth: 350,
    margin: "0 auto",
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    background: `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${alpha(
        theme.palette.background.default,
        0.8
    )} 100%)`,
    boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.08)}`,
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    transition: "all 0.4s ease",
    "&:hover": {
        transform: "translateY(-8px)",
        boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.15)}`,
    },
    "&:hover .product-actions": {
        opacity: 1,
        transform: "translateX(0)",
    },
    "&:hover .product-image": {
        transform: "scale(1.08)",
    },
}));

const ProductImageContainer = styled(Box)(() => ({
    position: "relative",
    overflow: "hidden",
    aspectRatio: "1/1",
    cursor: "pointer",
}));

const ProductImage = styled("img")(() => ({
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
}));

const ProductActions = styled(Stack)(({ theme }) => ({
    position: "absolute",
    top: theme.spacing(1),
    right: theme.spacing(1),
    opacity: 0,
    transform: "translateX(10px)",
    transition: "all 0.3s ease",
    gap: theme.spacing(0.5),
    zIndex: 2,
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
    background: alpha(theme.palette.background.paper, 0.9),
    backdropFilter: "blur(10px)",
    borderRadius: theme.spacing(1),
    width: 36,
    height: 36,
    transition: "all 0.3s ease",
    "&:hover": {
        background: "#e94560",
        color: "#fff",
        transform: "scale(1.1)",
    },
}));

const Men = () => {
    const [selectedSub, setSelectedSub] = useState("all");
    const [openProduct, setOpenProduct] = useState(null);
    const { addToCart } = useCart();
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

    const subcategories = ["all", "watches", "perfumes", "sunglasses", "wallets", "belts"];

    // Filter products for "men" category
    const menProducts = products.filter((item) => item.category === "men");

    const filteredProducts =
        selectedSub === "all"
            ? menProducts
            : menProducts.filter((item) => item.subcategory === selectedSub);

    return (
        <Container maxWidth="xl" sx={{ py: 5 }}>
            <Box sx={{ textAlign: "center", mb: 8 }}>
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 800,
                        background: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        mb: 2,
                        textTransform: "uppercase",
                        letterSpacing: 2,
                    }}
                >
                    Men's Collection
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: "auto", mb: 4 }}>
                    Discover our premium selection of men's accessories, crafted for style and durability.
                </Typography>

                <Stack
                    direction="row"
                    spacing={1.5}
                    justifyContent="center"
                    flexWrap="wrap"
                    useFlexGap
                    sx={{ mb: 4 }}
                >
                    {subcategories.map((sub) => (
                        <CategoryButton
                            key={sub}
                            active={selectedSub === sub ? 1 : 0}
                            onClick={() => setSelectedSub(sub)}
                        >
                            {sub}
                        </CategoryButton>
                    ))}
                </Stack>
            </Box>

            <Grid container spacing={3}>
                <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product, index) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                            <ProductCard
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <ProductImageContainer onClick={() => setOpenProduct(product)}>
                                    <ProductImage src={product.productimg[0]} alt={product.productTitle} className="product-image" />
                                    {product.isOffer && (
                                        <Chip
                                            label="SALE"
                                            size="small"
                                            sx={{
                                                position: "absolute",
                                                top: 12,
                                                left: 12,
                                                bgcolor: "#e94560",
                                                color: "#fff",
                                                fontWeight: 700,
                                            }}
                                        />
                                    )}
                                    <ProductActions className="product-actions">
                                        <ActionButton onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenProduct(product);
                                        }}>
                                            <Visibility fontSize="small" />
                                        </ActionButton>
                                    </ProductActions>
                                </ProductImageContainer>

                                <Box sx={{ p: 2.5 }}>
                                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5, textTransform: "capitalize" }}>
                                        {product.subcategory}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 600,
                                            mb: 1,
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {product.productTitle}
                                    </Typography>

                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Stack spacing={0.5}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Typography variant="h6" color="primary.main" fontWeight={700}>
                                                    ${product.productPrice}
                                                </Typography>
                                                {product.oldPrice && (
                                                    <Typography
                                                        variant="body2"
                                                        sx={{ textDecoration: "line-through", color: "text.disabled" }}
                                                    >
                                                        ${product.oldPrice}
                                                    </Typography>
                                                )}
                                            </Stack>
                                            <Rating value={product.productRating} precision={0.5} size="small" readOnly />
                                        </Stack>

                                        <IconButton
                                            sx={{
                                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                                color: theme.palette.primary.main,
                                                "&:hover": {
                                                    bgcolor: theme.palette.primary.main,
                                                    color: "#fff",
                                                },
                                            }}
                                            onClick={() => addToCart({
                                                id: product.id,
                                                title: product.productTitle,
                                                price: product.productPrice,
                                                image: product.productimg[0],
                                            })}
                                        >
                                            <AddShoppingCartOutlined />
                                        </IconButton>
                                    </Stack>
                                </Box>
                            </ProductCard>
                        </Grid>
                    ))}
                </AnimatePresence>
            </Grid>

            <Dialog
                open={Boolean(openProduct)}
                onClose={() => setOpenProduct(null)}
                fullScreen={fullScreen}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        overflow: "hidden",
                        backgroundImage: "none",
                    },
                }}
            >
                <IconButton
                    onClick={() => setOpenProduct(null)}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                        zIndex: 1,
                    }}
                >
                    <Close />
                </IconButton>
                <ProductDetails clickedProduct={openProduct} />
            </Dialog>
        </Container>
    );
};

export default Men;
