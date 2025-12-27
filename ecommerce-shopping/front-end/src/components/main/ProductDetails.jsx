import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
    Box,
    Button,
    Stack,
    Typography,
    ToggleButton,
    ToggleButtonGroup,
} from "@mui/material";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
const ProductDetails = ({ clickedProduct }) => {
    const [selectedImg, setSelectedImg] = useState(0);
    const { addToCart } = useCart();
    if (!clickedProduct || !clickedProduct.productimg?.length) {
 {console.log(clickedProduct.productimg);}

        return (
            <Box sx={{ p: 5, textAlign: "center" }}>
                <Typography variant="h6">
                    Loading product details...
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                gap: 2.5,
                flexDirection: { xs: "column", sm: "row" },
                p: 3,
            }}
        >
            {/* Image */}
            <Box>
                <img
                    width={360}
                    src={clickedProduct.productimg[selectedImg]}
                    alt={clickedProduct.productTitle}
                    style={{ borderRadius: 10 }}
                />
            </Box>

           

            {/* Details */}
            <Box>
                <Typography variant="h5">
                    {clickedProduct.productTitle}
                </Typography>

                <Typography color="crimson" fontSize={22}>
                    ${clickedProduct.productPrice}
                </Typography>

                <Typography>
                    {clickedProduct.productDescription}
                </Typography>

                {/* Thumbnails */}
                <ToggleButtonGroup
                    value={selectedImg}
                    exclusive
                    onChange={(e, v) => v !== null && setSelectedImg(v)}
                >
                    {clickedProduct.productimg.map((img, index) => (
                        <ToggleButton key={index} value={index}>
                            <img src={img} width={80} />
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>

                {/* Add to cart */}
                <Button
                    variant="contained"
                    onClick={() =>
                        addToCart({
                            id: clickedProduct.id,
                            title: clickedProduct.productTitle,
                            price: clickedProduct.productPrice,
                            image: clickedProduct.productimg[0],
                        })
                    }
                >
                    <AddShoppingCartOutlined sx={{ mr: 1 }} />
                    Add to cart
                </Button>
            </Box>
        </Box>
    );
    
};
export default ProductDetails