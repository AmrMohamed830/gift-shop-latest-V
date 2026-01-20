import {
    Box,
    Button,
    Container,
    Dialog,
    IconButton,
    Rating,
    Stack,
    Typography,
    useTheme,
    ToggleButton,
    ToggleButtonGroup,
    Pagination,
    Chip,
    useMediaQuery,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { Close, FavoriteBorder, Visibility } from "@mui/icons-material";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useMemo } from "react";
import ProductDetails from "./ProductDetails";
// @ts-ignore
import products from "../../data/products";

const PRODUCTS_PER_PAGE = 8;

const ProductCard = styled(motion.div)(({ theme }) => ({
    position: "relative",
    maxWidth: 350,
    width: "100%",
    margin: "0 auto",
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    background: `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.default, 0.8)} 100%)`,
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

const CategoryBadge = styled(Chip)(({ theme }) => ({
    position: "absolute",
    top: theme.spacing(1.5),
    left: theme.spacing(1.5),
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    color: "#fff",
    fontWeight: 600,
    fontSize: "0.7rem",
    height: 24,
    borderRadius: theme.spacing(0.75),
    textTransform: "uppercase",
}));

const ProductContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(2),
}));

const AddToCartButton = styled(Button)(({ theme }) => ({
    borderRadius: theme.spacing(1.5),
    padding: theme.spacing(1, 2),
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    color: "#fff",
    fontWeight: 600,
    textTransform: "none",
    transition: "all 0.3s ease",
    boxShadow: `0 4px 15px ${alpha("#e94560", 0.3)}`,
    "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: `0 6px 20px ${alpha("#e94560", 0.4)}`,
    },
}));

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
    background: alpha(theme.palette.background.paper, 0.8),
    backdropFilter: "blur(10px)",
    borderRadius: theme.spacing(1.5),
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    padding: theme.spacing(0.5),
    "& .MuiToggleButton-root": {
        border: "none",
        borderRadius: theme.spacing(1),
        padding: theme.spacing(1, 2.5),
        textTransform: "none",
        fontWeight: 500,
        transition: "all 0.3s ease",
        color: theme.palette.text.secondary,
        "&.Mui-selected": {
            background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
            color: "#fff",
            boxShadow: `0 4px 15px ${alpha("#e94560", 0.3)}`,
            "&:hover": {
                background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
            },
        },
        "&:hover": {
            background: alpha(theme.palette.primary.main, 0.1),
        },
    },
}));

const StyledPagination = styled(Pagination)(({ theme }) => ({
    "& .MuiPaginationItem-root": {
        borderRadius: theme.spacing(1),
        border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
        fontWeight: 500,
        transition: "all 0.3s ease",
        "&:hover": {
            background: alpha("#e94560", 0.1),
            borderColor: "#e94560",
        },
        "&.Mui-selected": {
            background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
            color: "#fff",
            border: "none",
            boxShadow: `0 4px 15px ${alpha("#e94560", 0.3)}`,
            "&:hover": {
                background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
            },
        },
    },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontWeight: 800,
    background: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-0.5px",
    [theme.breakpoints.down("sm")]: {
        fontSize: "1.5rem",
    },
}));

const Main = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.down("md"));

    const [open, setOpen] = useState(false);
    const [clickedProduct, setClickedProduct] = useState({});
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const handleClickOpen = (product) => {
        setClickedProduct(product);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleCategoryChange = (event, newValue) => {
        if (newValue !== null) {
            setSelectedCategory(newValue);
            setCurrentPage(1);
        }
    };

    const handlePageChange = (event, value) => {
        setCurrentPage(value);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            if (selectedCategory === "men") return p.category === "men";
            if (selectedCategory === "women") return p.category === "women";
            return true;
        });
    }, [selectedCategory]);

    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
        const endIndex = startIndex + PRODUCTS_PER_PAGE;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage]);

    return (
        <Container sx={{ py: { xs: 4, md: 8 } }} maxWidth="xl">
            <Stack
                direction={{ xs: "column", md: "row" }}
                alignItems={{ xs: "flex-start", md: "center" }}
                justifyContent="space-between"
                gap={3}
                mb={4}
            >
                <Box>
                    <SectionTitle variant="h4">
                        Selected Products
                    </SectionTitle>
                    <Typography
                        color="text.secondary"
                        variant="body1"
                        sx={{ mt: 0.5, maxWidth: 400 }}
                    >
                        All our new arrivals in an exclusive brand selection
                    </Typography>
                </Box>

                <StyledToggleButtonGroup
                    value={selectedCategory}
                    exclusive
                    onChange={handleCategoryChange}
                    aria-label="category selection"
                    size={isMobile ? "small" : "medium"}
                >
                    <ToggleButton value="all">
                        All Products
                    </ToggleButton>
                    <ToggleButton value="men">
                        Men
                    </ToggleButton>
                    <ToggleButton value="women">
                        Women
                    </ToggleButton>
                </StyledToggleButtonGroup>
            </Stack>

            <Typography
                variant="body2"
                color="text.secondary"
                mb={3}
            >
                Showing {paginatedProducts.length} of {filteredProducts.length} products
            </Typography>

            <AnimatePresence mode="wait">
                <Box
                    component={motion.div}
                    key={`${selectedCategory}-${currentPage}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    display="grid"
                    gridTemplateColumns={{
                        xs: "repeat(1, 1fr)",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(4, 1fr)",
                    }}
                    gap={3}
                >
                    {paginatedProducts.length > 0 ? (
                        paginatedProducts.map((item, index) => (
                            <ProductCard
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.05,
                                    ease: "easeOut",
                                }}
                                key={item.id}
                            >
                                <ProductImageContainer>
                                    <ProductImage
                                        className="product-image"
                                        src={item.productimg?.[0]}
                                        alt={item.productTitle}
                                    />
                                    <CategoryBadge
                                        label={item.category}
                                        size="small"
                                    />
                                    <ProductActions className="product-actions">
                                        <ActionButton size="small">
                                            <FavoriteBorder fontSize="small" />
                                        </ActionButton>
                                        <ActionButton
                                            size="small"
                                            onClick={() => handleClickOpen(item)}
                                        >
                                            <Visibility fontSize="small" />
                                        </ActionButton>
                                    </ProductActions>
                                </ProductImageContainer>

                                <ProductContent>
                                    <Typography
                                        variant="subtitle1"
                                        fontWeight={600}
                                        sx={{
                                            mb: 0.5,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {item.productTitle}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            mb: 1.5,
                                            display: "-webkit-box",
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                            minHeight: 40,
                                        }}
                                    >
                                        {item.productDescription}
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        mb={2}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 700,
                                                color: "#e94560",
                                            }}
                                        >
                                            ${item.productPrice}
                                        </Typography>
                                        <Rating
                                            precision={0.5}
                                            name="read-only"
                                            value={item.productRating}
                                            readOnly
                                            size="small"
                                            sx={{
                                                "& .MuiRating-iconFilled": {
                                                    color: "#ffc107",
                                                },
                                            }}
                                        />
                                    </Stack>

                                    <AddToCartButton
                                        fullWidth
                                        size={isMobile ? "small" : "medium"}
                                        onClick={() => handleClickOpen(item)}
                                        startIcon={<AddShoppingCartOutlinedIcon />}
                                    >
                                        Add to Cart
                                    </AddToCartButton>
                                </ProductContent>
                            </ProductCard>
                        ))
                    ) : (
                        <Box
                            sx={{
                                gridColumn: "1 / -1",
                                py: 8,
                                textAlign: "center",
                            }}
                        >
                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                No products available
                            </Typography>
                        </Box>
                    )}
                </Box>
            </AnimatePresence>

            {totalPages > 1 && (
                <Stack
                    alignItems="center"
                    mt={6}
                >
                    <StyledPagination
                        count={totalPages}
                        page={currentPage}
                        onChange={handlePageChange}
                        size={isMobile ? "small" : "large"}
                        showFirstButton
                        showLastButton
                    />
                </Stack>
            )}

            <Dialog
                sx={{
                    "& .MuiPaper-root": {
                        minWidth: { xs: "95%", sm: "80%", md: 800 },
                        maxWidth: 900,
                        borderRadius: 3,
                        overflow: "hidden",
                    },
                }}
                open={open}
                onClose={handleClose}
            >
                <IconButton
                    sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        zIndex: 10,
                        background: alpha(theme.palette.background.paper, 0.9),
                        backdropFilter: "blur(10px)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                            background: "#e94560",
                            color: "#fff",
                            transform: "rotate(90deg)",
                        },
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

export default Main;
