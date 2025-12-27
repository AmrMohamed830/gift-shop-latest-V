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
} from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { Close } from "@mui/icons-material";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import ProductDetails from "./ProductDetails";
// @ts-ignore
import products from "../../data/products"; // استيراد المنتجات

const Main = () => {
    const theme = useTheme();
    const [open, setOpen] = useState(false);
    const [clickedProduct, setClickedProduct] = useState({});
    const [selectedCategory, setSelectedCategory] = useState("all");

    const handleClickOpen = (product) => {
        setClickedProduct(product);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleCategoryChange = (event, newValue) => {
        if (newValue !== null) setSelectedCategory(newValue);
    };

    const filteredProducts = products.filter((p) => {
        if (selectedCategory === "men") return p.category === "men";
        if (selectedCategory === "women") return p.category === "women";
        return true;
    });


    return (
        <Container sx={{ py: 9 }}>
            <Stack
                direction={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}
                flexWrap={"wrap"}
                gap={3}
            >
                <Box>
                    <Typography variant="h5" fontWeight="bold">
                        Selected Products
                    </Typography>
                    <Typography fontWeight={300} variant="body1">
                        All our new arrivals in an exclusive brand selection
                    </Typography>
                </Box>

                <ToggleButtonGroup
                    color="error"
                    value={selectedCategory}
                    exclusive
                    onChange={handleCategoryChange}
                    aria-label="category selection"
                    sx={{
                        ".Mui-selected": {
                            border: "1px solid rgba(255, 1, 1, 0.5) !important",
                            color: "#e94560",
                            backgroundColor: "initial",
                        },
                    }}
                >
                    <ToggleButton
                        value="all"
                        sx={{ color: theme.palette.text.primary }}
                    >
                        All Products
                    </ToggleButton>
                    <ToggleButton
                        value="men"
                        sx={{ color: theme.palette.text.primary }}
                    >
                        MEN category
                    </ToggleButton>
                    <ToggleButton
                        value="women"
                        sx={{ color: theme.palette.text.primary }}
                    >
                        Women category
                    </ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <AnimatePresence>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fill, minmax(280px, 1fr))"
                    gap={4}
                >
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => (
                            <Card
                                component={motion.section}
                                layout
                                initial={{ transform: "scale(0)" }}
                                animate={{ transform: "scale(1)" }}
                                transition={{
                                    duration: 1.6,
                                    type: "spring",
                                    stiffness: 50,
                                }}
                                key={item.id}
                                sx={{
                                    maxWidth: 333,
                                    mt: 6,
                                    ":hover .MuiCardMedia-root": {
                                        rotate: "1deg",
                                        scale: "1.1",
                                        transition: "0.35s",
                                    },
                                }}
                            >
                                <CardMedia
                                    sx={{ height: 277 }}
                                    image={item.productimg?.[0]}
                                    title={item.productTitle}
                                />
                                <CardContent>
                                    <Stack
                                        direction={"row"}
                                        justifyContent={"space-between"}
                                        alignItems={"center"}
                                    >
                                        <Typography gutterBottom variant="h6">
                                            {item.productTitle}
                                        </Typography>
                                        <Typography variant="subtitle1">
                                            ${item.productPrice}
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {item.productDescription}
                                    </Typography>
                                </CardContent>
                                <CardActions
                                    sx={{ justifyContent: "space-between" }}
                                >
                                    <Button
                                        onClick={() => handleClickOpen(item)}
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
                                        value={item.productRating}
                                        readOnly
                                    />
                                </CardActions>
                            </Card>
                        ))
                    ) : (
                        <Typography
                            variant="h6"
                            textAlign="center"
                            color="text.secondary"
                            sx={{ gridColumn: "1 / -1", mt: 5 }}
                        >
                            No products available
                        </Typography>
                    )}
                </Box>
            </AnimatePresence>

            <Dialog
                sx={{ ".MuiPaper-root": { minWidth: { xs: "100%", md: 800 } } }}
                open={open}
                onClose={handleClose}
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

export default Main;
