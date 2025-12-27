import { Container, Box, Typography, Stack, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Men = () => {
    return (
        <Container maxWidth="xl">
            <Box sx={{ py: 5, textAlign: "center" }}>
                <Typography variant="h4" mb={3}>
                    Discover Stylish Men's Products for Every Occasion
                </Typography>

                <Stack
                    direction="row"
                    spacing={3}
                    justifyContent="center"
                    flexWrap="wrap" // يسمح للبوتونات بالانتقال لسطر جديد عند صغر الشاشة
                    gap={2} // مسافة بين كل زر وزر
                >
                    <Link to="/men/watches" style={{ textDecoration: "none" }}>
                        <Button variant="outlined">Watches</Button>
                    </Link>

                    <Link to="/men/perfumes" style={{ textDecoration: "none" }}>
                        <Button variant="outlined">Perfumes</Button>
                    </Link>

                    <Link to="/men/sunglasses" style={{ textDecoration: "none" }}>
                        <Button variant="outlined">Sunglasses</Button>
                    </Link>

                    <Link to="/men/wallets" style={{ textDecoration: "none" }}>
                        <Button variant="outlined">Wallets</Button>
                    </Link>

                    <Link to="/men/belts" style={{ textDecoration: "none" }}>
                        <Button variant="outlined">Belts</Button>
                    </Link>
                </Stack>
            </Box>
        </Container>
    );
};

export default Men;
