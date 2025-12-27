import { ShoppingCartOutlined } from "@mui/icons-material";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
// @ts-ignore
import footerImg from "../../../../../t-shirts-products/images.footer.png"; // المسار الصحيح للصورة

import {
    Box,
    Container,
    List,
    ListItem,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <Box sx={{ bgcolor: "black" }}>
            <Container maxWidth="xl" sx={{ py: 10, color: "white" }}>
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems="flex-start"
                    flexWrap="wrap"
                    gap={4}
                >
                    {/* About Gift Shop */}
                    <Box sx={{ flex: "1 1 30%" }}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            gap={1}
                            mb={1}
                        >
                            <ShoppingCartOutlined />
                            <Typography variant="h6" fontWeight="bold">
                                Gift Shop
                            </Typography>
                        </Stack>

                        <Typography variant="body2">
                            Gift Shop هو متجر متخصص في بيع المنتجات الرجالي
                            والحريمي بجودة عالية وأسعار مناسبة. هدفنا هو توفير
                            تجربة تسوق ممتعة وسهلة لكل عملائنا.
                        </Typography>
                    </Box>

                    {/* Shop Links */}
                    <Box sx={{ flex: "1 1 30%" }}>
                        <Typography variant="h6" mb={1}>
                            Shop
                        </Typography>

                        <List
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            {[
                                { name: "Men", link: "/men" },
                                { name: "Women", link: "/women" },
                                { name: "User Account", link: "/login" },
                            ].map((item, index) => (
                                <ListItem
                                    key={index}
                                    component={Link}
                                    to={item.link}
                                    sx={{
                                        width: "fit-content",
                                        p: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        textDecoration: "none",
                                        color: "white",
                                        transition: "0.3s",
                                        "&:hover": {
                                            transform: "translateX(8px)",
                                            scale: "1.1",
                                            cursor: "pointer",
                                        },
                                    }}
                                >
                                    <ArrowRightIcon fontSize="small" />
                                    <ListItemText primary={item.name} />
                                </ListItem>
                            ))}
                        </List>
                    </Box>

                    {/* Footer Image */}
                    <Box sx={{ flex: "1 1 30%" }}>
                        <img
                            src={footerImg}
                            alt="Gift Shop"
                            style={{
                                width: "250px", // حجم العرض الجديد
                                height: "auto", // يحافظ على نسبة الطول للعرض
                                borderRadius: 8,
                            }}
                        />
                    </Box>
                </Stack>
            </Container>

            {/* Bottom Bar */}
            <Box
                sx={{
                    bgcolor: "#2B3445",
                    py: 1.3,
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                    textAlign: "center",
                }}
            >
                <Typography
                    maxWidth={"500px"}
                    mx="auto"
                    color={"HighlightText"}
                    variant="h6"
                    sx={{ fontSize: 14 }}
                >
                    © 2025 GiftShop.com — All rights reserved. Best place for
                    Men & Women fashion products.
                </Typography>
            </Box>
        </Box>
    );
};

export default Footer;
