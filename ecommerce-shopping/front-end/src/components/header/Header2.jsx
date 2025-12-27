import {
    Badge,
    Container,
    IconButton,
    Stack,
    Typography,
    Drawer,
    Box,
    Button,
    Snackbar,
    Alert,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
    CardGiftcardRounded,
    ShoppingBasketOutlined,
    Add,
    Remove,
    Delete,
    Close,
} from "@mui/icons-material";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: "0 4px",
    },
}));

const Header2 = () => {
    const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();
    const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");

    const handleCloseSnackbar = () => setSnackbarOpen(false);

    const handleAddToCart = (item) => {
        increaseQty(item.id); // أو addToCart لو عندك الدالة
        setSnackbarMsg(`${item.title} added to cart!`);
        setSnackbarOpen(true);
    };

    return (
        <Container
            sx={{
                my: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
            }}
            maxWidth="xl"
        >
            {/* اللوجو */}
            <Stack alignItems={"center"}>
                <CardGiftcardRounded />
                <Typography variant="h5">Gift Shop</Typography>
            </Stack>

            {/* أيقونات السلة واليوزر */}
            <Stack direction={"row"} alignItems={"center"} gap={"10px"}>
                <IconButton
                    aria-label="cart"
                    onClick={() => setDrawerOpen(true)}
                >
                    <StyledBadge badgeContent={totalQty} color="primary">
                        <ShoppingBasketOutlined />
                    </StyledBadge>
                </IconButton>
                <IconButton component={Link} to="/login">
                    <Person2OutlinedIcon />
                </IconButton>
            </Stack>

            {/* Cart Drawer */}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: { xs: "100%", sm: 300 },
                        transition: "transform 0.3s ease-in-out",
                    },
                }}
            >
                <Box
                    sx={{
                        p: 2,
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {/* زر إغلاق واضح */}
                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                        <IconButton onClick={() => setDrawerOpen(false)}>
                            <Close />
                        </IconButton>
                    </Box>

                    <Typography variant="h6" mb={2}>
                        Shopping Cart
                    </Typography>

                    <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
                        {cartItems.length === 0 ? (
                            <Typography>No items in cart</Typography>
                        ) : (
                            cartItems.map((item) => (
                                <Box
                                    key={item.id}
                                    sx={{
                                        width:300,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        mb: 2,
                                        p: 1,
                                        borderRadius: 1,
                                        bgcolor: "#f5f5f5",
                                    }}
                                >
                                    {/* صورة المنتج */}
                                    <Box
                                        component="img"
                                        src={
                                            item.productimg?.[0]?.url ||
                                            item.image ||
                                            ""
                                        }
                                        alt={item.title}
                                        sx={{
                                            width: 70,
                                            height: 70,
                                            borderRadius: 1,
                                            objectFit: "cover",
                                        }}
                                    />

                                    <Box sx={{ flexGrow: 1, ml: 2 }}>
                                        <Typography fontWeight={500}>
                                            {item.title}
                                        </Typography>
                                        <Typography>
                                            ${item.price} x {item.quantity}
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            mt={1}
                                        >
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() =>
                                                    decreaseQty(item.id)
                                                }
                                            >
                                                <Remove />
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() =>
                                                    handleAddToCart(item)
                                                }
                                            >
                                                <Add />
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="error"
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                            >
                                                <Delete />
                                            </Button>
                                        </Stack>
                                    </Box>
                                </Box>
                            ))
                        )}
                    </Box>

                    {/* المجموع الكلي وزر Checkout */}
                    {cartItems.length > 0 && (
                        <>
                            <Box
                                sx={{
                                    mt: 2,
                                    mb: 1,
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={500}
                                >
                                    Total:
                                </Typography>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={500}
                                >
                                    ${totalPrice.toFixed(2)}
                                </Typography>
                            </Box>

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={() => alert("Proceed to checkout")}
                            >
                                Checkout
                            </Button>
                        </>
                    )}
                </Box>
            </Drawer>

            {/* Snackbar */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={2500}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity="success"
                    sx={{ width: "100%" }}
                >
                    {snackbarMsg}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default Header2;
