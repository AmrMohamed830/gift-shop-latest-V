import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
    Box,
    Button,
    Stack,
    Typography,
    ToggleButton,
    ToggleButtonGroup,
    useTheme,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const ProductContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(4),
    flexDirection: "column",
    padding: theme.spacing(3),
    background: "#fff",
    [theme.breakpoints.up("sm")]: {
        flexDirection: "row",
    },
}));

const MainImage = styled("img")(({ theme }) => ({
    width: "100%",
    maxWidth: 400,
    borderRadius: theme.spacing(2),
    boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.12)}`,
    transition: "transform 0.3s ease",
    "&:hover": {
        transform: "scale(1.02)",
    },
}));

const ThumbnailButton = styled(ToggleButton)(({ theme }) => ({
    borderRadius: theme.spacing(1.5),
    padding: theme.spacing(0.5),
    border: `2px solid transparent`,
    transition: "all 0.3s ease",
    "&.Mui-selected": {
        borderColor: "#e94560",
        background: alpha("#e94560", 0.1),
    },
    "&:hover": {
        borderColor: alpha("#e94560", 0.5),
    },
}));

const ThumbnailImage = styled("img")(() => ({
    width: 70,
    height: 70,
    objectFit: "cover",
    borderRadius: 8,
}));

const AddToCartButton = styled(Button)(() => ({
    marginTop: 24,
    borderRadius: 12,
    padding: "12px 32px",
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    fontWeight: 600,
    fontSize: "1rem",
    textTransform: "none",
    boxShadow: `0 4px 15px ${alpha("#e94560", 0.4)}`,
    transition: "all 0.3s ease",
    "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: `0 6px 20px ${alpha("#e94560", 0.5)}`,
    },
}));

const ProductDetails = ({ clickedProduct }) => {
    const [selectedImg, setSelectedImg] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const theme = useTheme();

    if (!clickedProduct || !clickedProduct.productimg?.length) {
        return (
            <Box sx={{ p: 5, textAlign: "center" }}>
                <Typography variant="h6" color="text.secondary">
                    Loading product details...
                </Typography>
            </Box>
        );
    }

    const handleQuantityChange = (delta) => {
        setQuantity((prev) => Math.max(1, prev + delta));
    };

    return (
        <ProductContainer>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <MainImage
                    src={clickedProduct.productimg[selectedImg]}
                    alt={clickedProduct.productTitle}
                />
                <ToggleButtonGroup
                    value={selectedImg}
                    exclusive
                    onChange={(e, v) => v !== null && setSelectedImg(v)}
                    sx={{ mt: 2, gap: 1, flexWrap: "wrap", justifyContent: "center" }}
                >
                    {clickedProduct.productimg.map((img, index) => (
                        <ThumbnailButton key={index} value={index}>
                            <ThumbnailImage src={img} alt={`View ${index + 1}`} />
                        </ThumbnailButton>
                    ))}
                </ToggleButtonGroup>
            </Box>

            <Box sx={{ flex: 1.2 }}>
                <Stack direction="row" alignItems="center" gap={1} mb={1}>
                    <Typography
                        variant="overline"
                        sx={{
                            fontWeight: 700,
                            color: "#e94560",
                            letterSpacing: 1.2,
                            background: alpha("#e94560", 0.1),
                            px: 1,
                            borderRadius: 1,
                        }}
                    >
                        {clickedProduct.category?.toUpperCase()}
                    </Typography>
                    {clickedProduct.productRating && (
                        <Stack direction="row" alignItems="center" sx={{ color: "#faaf00" }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, mr: 0.5, color: "text.primary" }}>
                                {clickedProduct.productRating}
                            </Typography>
                            <Box component="span" sx={{ fontSize: "1.2rem" }}>★</Box>
                        </Stack>
                    )}
                </Stack>

                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 700,
                        mb: 2,
                        background: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    {clickedProduct.productTitle}
                </Typography>

                <Typography
                    sx={{
                        fontSize: "2rem",
                        fontWeight: 800,
                        color: "#2b3445",
                        mb: 3,
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    ${clickedProduct.productPrice}
                    {clickedProduct.oldPrice && (
                        <Typography
                            component="span"
                            sx={{
                                fontSize: "1.2rem",
                                textDecoration: "line-through",
                                color: "text.disabled",
                                fontWeight: 500,
                            }}
                        >
                            ${clickedProduct.oldPrice}
                        </Typography>
                    )}
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{
                        mb: 4,
                        lineHeight: 1.8,
                        fontSize: "1rem",
                    }}
                >
                    {clickedProduct.productDescription}
                </Typography>

                <Stack direction="row" gap={3} alignItems="center" mb={4}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            border: `1px solid ${theme.palette.divider}`,
                            borderRadius: "12px",
                            overflow: "hidden",
                        }}
                    >
                        <Button
                            onClick={() => handleQuantityChange(-1)}
                            sx={{ minWidth: 40, p: 1, color: "text.secondary" }}
                        >
                            -
                        </Button>
                        <Typography sx={{ px: 2, fontWeight: 600 }}>{quantity}</Typography>
                        <Button
                            onClick={() => handleQuantityChange(1)}
                            sx={{ minWidth: 40, p: 1, color: "text.secondary" }}
                        >
                            +
                        </Button>
                    </Box>
                </Stack>

                <AddToCartButton
                    variant="contained"
                    onClick={() =>
                        addToCart({
                            id: clickedProduct.id,
                            title: clickedProduct.productTitle,
                            price: clickedProduct.productPrice,
                            image: clickedProduct.productimg[0],
                            quantity: quantity
                        })
                    }
                    startIcon={<AddShoppingCartOutlined />}
                    fullWidth
                >
                    Add to Cart
                </AddToCartButton>
            </Box>
        </ProductContainer>
    );
};

export default ProductDetails;