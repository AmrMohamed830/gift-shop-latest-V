import { Container, Box, Typography, Stack, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Women = () => {
    return (
        <Container maxWidth="xl">
            <Box sx={{ py: 5, textAlign: "center" }}>
                <Typography variant="h4" mb={3}>
                    Discover Stylish Women's Products for Every Occasion
                </Typography>

                <Stack
                    direction="row"
                    spacing={3}
                    justifyContent="center"
                    flexWrap="wrap" // يسمح للبوتونات بالانتقال لسطر جديد
                    gap={2} // مسافة بين كل زر وزر
                >
                    <Link
                        to="/women/watches"
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="outlined"
                            sx={{ color: "pink", borderColor: "pink" }}
                        >
                            Watches
                        </Button>
                    </Link>

                    <Link
                        to="/women/perfumes"
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="outlined"
                            sx={{ color: "pink", borderColor: "pink" }}
                        >
                            Perfumes
                        </Button>
                    </Link>

                    <Link to="/women/sunglasses" style={{ textDecoration: "none" }}>
                        <Button
                            variant="outlined"
                            sx={{ color: "pink", borderColor: "pink" }}
                        >
                            Sunglasses
                        </Button>
                    </Link>

                    <Link to="/women/jewelry" style={{ textDecoration: "none" }}>
                        <Button
                            variant="outlined"
                            sx={{ color: "pink", borderColor: "pink" }}
                        >
                            Jewelry
                        </Button>
                    </Link>

                    <Link
                        to="/women/bags"
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="outlined"
                            sx={{ color: "pink", borderColor: "pink" }}
                        >
                            Bags
                        </Button>
                    </Link>
                </Stack>
            </Box>
        </Container>
    );
};

export default Women;
