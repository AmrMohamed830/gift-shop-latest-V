import { CardGiftcardRounded } from "@mui/icons-material";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
// @ts-ignore
import footerImg from "../../../../../t-shirts-products/images.footer.png";

import {
    Box,
    Container,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Link } from "react-router-dom";

const FooterWrapper = styled(Box)(() => ({
    background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)",
}));

const FooterLink = styled(Link)(() => ({
    width: "fit-content",
    padding: 0,
    display: "flex",
    alignItems: "center",
    gap: 8,
    textDecoration: "none",
    color: alpha("#fff", 0.7),
    transition: "all 0.3s ease",
    marginBottom: 8,
    "&:hover": {
        color: "#e94560",
        transform: "translateX(8px)",
        cursor: "pointer",
    },
}));

const SocialButton = styled(IconButton)(() => ({
    background: alpha("#fff", 0.1),
    color: alpha("#fff", 0.7),
    borderRadius: 10,
    width: 40,
    height: 40,
    transition: "all 0.3s ease",
    "&:hover": {
        background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
        color: "#fff",
        transform: "translateY(-4px)",
        boxShadow: `0 8px 20px ${alpha("#e94560", 0.4)}`,
    },
}));

const Footer = () => {
    const shopLinks = [
        { name: "Men's Collection", link: "/men" },
        { name: "Women's Collection", link: "/women" },
        { name: "New Arrivals", link: "/" },
        { name: "Hot Deals", link: "/" },
    ];

    const supportLinks = [
        { name: "My Account", link: "/login" },
        { name: "FAQ", link: "/" },
        { name: "Contact Us", link: "/" },
        { name: "Returns", link: "/" },
    ];

    return (
        <FooterWrapper>
            <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems="flex-start"
                    flexWrap="wrap"
                    gap={5}
                >
                    <Box sx={{ flex: "1 1 300px", maxWidth: 350 }}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            gap={1}
                            mb={2}
                        >
                            <CardGiftcardRounded
                                sx={{
                                    fontSize: "2rem",
                                    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            />
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 700,
                                    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Gift Shop
                            </Typography>
                        </Stack>

                        <Typography
                            variant="body2"
                            sx={{
                                color: alpha("#fff", 0.6),
                                lineHeight: 1.8,
                                mb: 3,
                            }}
                        >
                            Your ultimate destination for premium fashion and lifestyle products.
                            We offer high-quality items for both men and women at competitive prices.
                        </Typography>

                        <Stack direction="row" gap={1}>
                            <SocialButton>
                                <TwitterIcon sx={{ fontSize: 20 }} />
                            </SocialButton>
                            <SocialButton>
                                <FacebookIcon sx={{ fontSize: 20 }} />
                            </SocialButton>
                            <SocialButton>
                                <InstagramIcon sx={{ fontSize: 20 }} />
                            </SocialButton>
                        </Stack>
                    </Box>

                    <Box sx={{ flex: "1 1 150px" }}>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "#fff",
                                fontWeight: 600,
                                mb: 2,
                            }}
                        >
                            Shop
                        </Typography>
                        <Stack sx={{ gap: 0 }}>
                            {shopLinks.map((item, index) => (
                                <FooterLink
                                    key={index}
                                    to={item.link}
                                >
                                    <ArrowRightIcon sx={{ fontSize: 18 }} />
                                    <Typography sx={{ fontSize: "0.9rem" }}>
                                        {item.name}
                                    </Typography>
                                </FooterLink>
                            ))}
                        </Stack>
                    </Box>

                    <Box sx={{ flex: "1 1 150px" }}>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "#fff",
                                fontWeight: 600,
                                mb: 2,
                            }}
                        >
                            Support
                        </Typography>
                        <Stack sx={{ gap: 0 }}>
                            {supportLinks.map((item, index) => (
                                <FooterLink
                                    key={index}
                                    to={item.link}
                                >
                                    <ArrowRightIcon sx={{ fontSize: 18 }} />
                                    <Typography sx={{ fontSize: "0.9rem" }}>
                                        {item.name}
                                    </Typography>
                                </FooterLink>
                            ))}
                        </Stack>
                    </Box>

                    <Box sx={{ flex: "1 1 200px" }}>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "#fff",
                                fontWeight: 600,
                                mb: 2,
                            }}
                        >
                            Featured
                        </Typography>
                        <Box
                            component="img"
                            src={footerImg}
                            alt="Gift Shop"
                            sx={{
                                width: "100%",
                                maxWidth: 200,
                                borderRadius: 3,
                                boxShadow: `0 8px 32px ${alpha("#000", 0.3)}`,
                                transition: "transform 0.3s ease",
                                "&:hover": {
                                    transform: "scale(1.02)",
                                },
                            }}
                        />
                    </Box>
                </Stack>
            </Container>

            <Box
                sx={{
                    background: alpha("#000", 0.3),
                    py: 2.5,
                    textAlign: "center",
                    borderTop: `1px solid ${alpha("#fff", 0.1)}`,
                }}
            >
                <Typography
                    variant="body2"
                    sx={{
                        color: alpha("#fff", 0.5),
                        fontSize: "0.85rem",
                    }}
                >
                    © 2025 GiftShop.com — All rights reserved. Best place for Men & Women fashion products.
                </Typography>
            </Box>
        </FooterWrapper>
    );
};

export default Footer;
