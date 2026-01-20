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
    Divider,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import {
    CardGiftcardRounded,
    ShoppingBasketOutlined,
    Add,
    Remove,
    Delete,
    Close,
    ShoppingCart,
    Menu as MenuIcon,
} from "@mui/icons-material";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: "0 4px",
        background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
        color: "#fff",
        fontWeight: 600,
    },
}));

const HeaderWrapper = styled(Box)(({ theme }) => ({
    position: "sticky",
    top: 0,
    zIndex: 1100,
    backdropFilter: "blur(20px)",
    background: alpha(theme.palette.background.paper, 0.85),
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
}));

const HeaderContainer = styled(Container)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.5, 2),
    [theme.breakpoints.down("sm")]: {
        padding: theme.spacing(1, 1.5),
    },
}));

const LogoContainer = styled(Stack)(() => ({
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    cursor: "pointer",
    transition: "transform 0.3s ease",
    "&:hover": {
        transform: "scale(1.02)",
    },
}));

const LogoIcon = styled(CardGiftcardRounded)(({ theme }) => ({
    fontSize: "2rem",
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    [theme.breakpoints.down("sm")]: {
        fontSize: "1.5rem",
    },
}));

const NavLink = styled(Link)(({ theme }) => ({
    textDecoration: "none",
    color: theme.palette.text.primary,
    fontWeight: 500,
    fontSize: "0.95rem",
    padding: theme.spacing(0.75, 1.5),
    borderRadius: theme.spacing(1),
    transition: "all 0.3s ease",
    position: "relative",
    "&:hover": {
        color: "#e94560",
        background: alpha("#e94560", 0.08),
    },
    "&.active": {
        color: "#e94560",
        background: alpha("#e94560", 0.1),
    },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
    borderRadius: theme.spacing(1.5),
    padding: theme.spacing(1),
    background: alpha(theme.palette.primary.main, 0.08),
    transition: "all 0.3s ease",
    "&:hover": {
        background: alpha(theme.palette.primary.main, 0.15),
        transform: "translateY(-2px)",
    },
}));

const CartItemCard = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1.5),
    padding: theme.spacing(1.5),
    borderRadius: theme.spacing(1.5),
    background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.6)} 0%, ${alpha(theme.palette.background.paper, 0.9)} 100%)`,
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    marginBottom: theme.spacing(1.5),
    transition: "all 0.3s ease",
    "&:hover": {
        transform: "translateX(-4px)",
        boxShadow: `4px 4px 16px ${alpha(theme.palette.common.black, 0.1)}`,
    },
}));

const QuantityButton = styled(IconButton)(({ theme }) => ({
    width: 28,
    height: 28,
    borderRadius: theme.spacing(0.75),
    border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
    "&:hover": {
        background: alpha(theme.palette.primary.main, 0.1),
        borderColor: theme.palette.primary.main,
    },
}));

const CheckoutButton = styled(Button)(() => ({
    borderRadius: 12,
    padding: "12px",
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

const MobileNavLink = styled(Link)(({ theme }) => ({
    display: "block",
    textDecoration: "none",
    color: theme.palette.text.primary,
    fontWeight: 500,
    fontSize: "1.1rem",
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.spacing(1.5),
    transition: "all 0.3s ease",
    "&:hover": {
        color: "#e94560",
        background: alpha("#e94560", 0.08),
        transform: "translateX(8px)",
    },
}));

const menuLinks = [
    { title: "Home", link: "/" },
    { title: "Men", link: "/men" },
    { title: "Women", link: "/women" },
];

const Header2 = () => {
    const theme = useTheme();
    const location = useLocation();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();
    const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");

    const handleCloseSnackbar = () => setSnackbarOpen(false);

    const handleAddToCart = (item) => {
        increaseQty(item.id);
        setSnackbarMsg(`${item.title} added to cart!`);
        setSnackbarOpen(true);
    };

    return (
        <HeaderWrapper>
            <HeaderContainer maxWidth="xl">
                {isMobile && (
                    <StyledIconButton onClick={() => setMobileMenuOpen(true)}>
                        <MenuIcon sx={{ color: theme.palette.text.primary }} />
                    </StyledIconButton>
                )}

                <LogoContainer component={Link} to="/" sx={{ textDecoration: "none", color: "inherit" }}>
                    <LogoIcon />
                    <Typography
                        variant={isMobile ? "h6" : "h5"}
                        sx={{
                            fontWeight: 700,
                            background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            letterSpacing: "-0.5px",
                        }}
                    >
                        Gift Shop
                    </Typography>
                </LogoContainer>

                {!isMobile && (
                    <Stack direction="row" alignItems="center" gap={1}>
                        {menuLinks.map((item, index) => (
                            <NavLink
                                key={index}
                                to={item.link}
                                className={location.pathname === item.link ? "active" : ""}
                            >
                                {item.title}
                            </NavLink>
                        ))}
                    </Stack>
                )}

                <Stack direction="row" alignItems="center" gap={isMobile ? 0.5 : 1.5}>
                    <StyledIconButton
                        aria-label="cart"
                        onClick={() => setCartDrawerOpen(true)}
                    >
                        <StyledBadge badgeContent={totalQty} color="primary">
                            <ShoppingBasketOutlined sx={{ color: theme.palette.text.primary }} />
                        </StyledBadge>
                    </StyledIconButton>
                    <StyledIconButton component={Link} to="/login">
                        <Person2OutlinedIcon sx={{ color: theme.palette.text.primary }} />
                    </StyledIconButton>
                </Stack>
            </HeaderContainer>

            <Drawer
                anchor="left"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: 280,
                        background: `linear-gradient(180deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.default, 0.98)} 100%)`,
                        backdropFilter: "blur(20px)",
                    },
                }}
            >
                <Box sx={{ p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                        <LogoContainer>
                            <LogoIcon />
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Gift Shop
                            </Typography>
                        </LogoContainer>
                        <IconButton
                            onClick={() => setMobileMenuOpen(false)}
                            sx={{
                                borderRadius: 2,
                                "&:hover": {
                                    background: alpha("#e94560", 0.1),
                                    transform: "rotate(90deg)",
                                },
                                transition: "all 0.3s ease",
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>

                    <Divider sx={{ mb: 2, opacity: 0.3 }} />

                    <Stack gap={0.5}>
                        {menuLinks.map((item, index) => (
                            <MobileNavLink
                                key={index}
                                to={item.link}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.title}
                            </MobileNavLink>
                        ))}
                        <MobileNavLink to="/login" onClick={() => setMobileMenuOpen(false)}>
                            Account
                        </MobileNavLink>
                    </Stack>
                </Box>
            </Drawer>

            <Drawer
                anchor="right"
                open={cartDrawerOpen}
                onClose={() => setCartDrawerOpen(false)}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: { xs: "100%", sm: 380, md: 420 },
                        background: `linear-gradient(180deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.default, 0.98)} 100%)`,
                        backdropFilter: "blur(20px)",
                    },
                }}
            >
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        mb={2}
                    >
                        <Stack direction="row" alignItems="center" gap={1}>
                            <ShoppingCart sx={{ color: "#e94560" }} />
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Shopping Cart
                            </Typography>
                        </Stack>
                        <IconButton
                            onClick={() => setCartDrawerOpen(false)}
                            sx={{
                                borderRadius: 2,
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: alpha("#e94560", 0.1),
                                    transform: "rotate(90deg)",
                                },
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>

                    <Divider sx={{ mb: 2, opacity: 0.5 }} />

                    <Typography variant="body2" color="text.secondary" mb={2}>
                        {totalQty} {totalQty === 1 ? "item" : "items"} in your cart
                    </Typography>

                    <Box sx={{ flexGrow: 1, overflowY: "auto", pr: 1 }}>
                        {cartItems.length === 0 ? (
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    height: "100%",
                                    gap: 2,
                                }}
                            >
                                <ShoppingCart sx={{ fontSize: 60, color: alpha(theme.palette.text.secondary, 0.3) }} />
                                <Typography color="text.secondary">
                                    Your cart is empty
                                </Typography>
                                <Button
                                    variant="outlined"
                                    onClick={() => setCartDrawerOpen(false)}
                                    sx={{
                                        borderRadius: 2,
                                        textTransform: "none",
                                        borderColor: "#e94560",
                                        color: "#e94560",
                                        "&:hover": {
                                            borderColor: "#e94560",
                                            background: alpha("#e94560", 0.1),
                                        },
                                    }}
                                >
                                    Continue Shopping
                                </Button>
                            </Box>
                        ) : (
                            cartItems.map((item) => (
                                <CartItemCard key={item.id}>
                                    <Box
                                        component="img"
                                        src={
                                            item.productimg?.[0]?.url ||
                                            item.image ||
                                            ""
                                        }
                                        alt={item.title}
                                        sx={{
                                            width: { xs: 60, sm: 70 },
                                            height: { xs: 60, sm: 70 },
                                            borderRadius: 2,
                                            objectFit: "cover",
                                            boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.1)}`,
                                        }}
                                    />

                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Typography
                                            fontWeight={600}
                                            sx={{
                                                fontSize: { xs: "0.9rem", sm: "1rem" },
                                                whiteSpace: "nowrap",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                color: "#e94560",
                                                fontWeight: 700,
                                                fontSize: { xs: "0.9rem", sm: "1rem" },
                                            }}
                                        >
                                            ${item.price}
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            mt={1}
                                        >
                                            <Stack direction="row" alignItems="center" gap={1}>
                                                <QuantityButton
                                                    size="small"
                                                    onClick={() => decreaseQty(item.id)}
                                                >
                                                    <Remove sx={{ fontSize: 16 }} />
                                                </QuantityButton>
                                                <Typography
                                                    sx={{
                                                        minWidth: 24,
                                                        textAlign: "center",
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    {item.quantity}
                                                </Typography>
                                                <QuantityButton
                                                    size="small"
                                                    onClick={() => handleAddToCart(item)}
                                                >
                                                    <Add sx={{ fontSize: 16 }} />
                                                </QuantityButton>
                                            </Stack>
                                            <IconButton
                                                size="small"
                                                onClick={() => removeFromCart(item.id)}
                                                sx={{
                                                    color: theme.palette.error.main,
                                                    "&:hover": {
                                                        background: alpha(theme.palette.error.main, 0.1),
                                                    },
                                                }}
                                            >
                                                <Delete sx={{ fontSize: 18 }} />
                                            </IconButton>
                                        </Stack>
                                    </Box>
                                </CartItemCard>
                            ))
                        )}
                    </Box>

                    {cartItems.length > 0 && (
                        <Box sx={{ mt: 2 }}>
                            <Divider sx={{ mb: 2, opacity: 0.5 }} />
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={2}
                            >
                                <Typography variant="body1" color="text.secondary">
                                    Subtotal
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    ${totalPrice.toFixed(2)}
                                </Typography>
                            </Stack>

                            <CheckoutButton
                                fullWidth
                                variant="contained"
                                onClick={() => alert("Proceed to checkout")}
                            >
                                Proceed to Checkout
                            </CheckoutButton>
                        </Box>
                    )}
                </Box>
            </Drawer>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={2500}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity="success"
                    sx={{
                        width: "100%",
                        borderRadius: 2,
                        background: "linear-gradient(135deg, #2d3436 0%, #1e272e 100%)",
                        color: "#fff",
                        "& .MuiAlert-icon": {
                            color: "#4caf50",
                        },
                    }}
                >
                    {snackbarMsg}
                </Alert>
            </Snackbar>
        </HeaderWrapper>
    );
};

export default Header2;
