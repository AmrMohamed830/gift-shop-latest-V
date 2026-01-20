import {
    Box,
    Button,
    Container,
    Link,
    Stack,
    Typography,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// @ts-ignore
import "swiper/css";
// @ts-ignore
import "swiper/css/pagination";
// @ts-ignore
import "./slider.css";
import IconSection from "./IconSection";

const mySlider = [
    { text: "MEN", link: "./images/banner-15.jpg" },
    { text: "WOMEN", link: ".//images/banner-25.jpg" },
];

const HeroContainer = styled(Box)(({ theme }) => ({
    paddingTop: theme.spacing(3),
    display: "flex",
    alignItems: "stretch",
    gap: theme.spacing(3),
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
    },
}));

const SliderContent = styled(Box)(({ theme }) => ({
    position: "absolute",
    left: "10%",
    top: "50%",
    transform: "translateY(-50%)",
    textAlign: "left",
    [theme.breakpoints.down("sm")]: {
        position: "relative",
        left: 0,
        top: 0,
        transform: "none",
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(6),
        textAlign: "center",
    },
}));

const ShopButton = styled(Button)(() => ({
    padding: "12px 32px",
    marginTop: 16,
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    color: "#fff",
    borderRadius: 12,
    fontWeight: 600,
    textTransform: "none",
    fontSize: "0.95rem",
    boxShadow: `0 4px 20px ${alpha("#e94560", 0.4)}`,
    transition: "all 0.3s ease",
    "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: `0 8px 30px ${alpha("#e94560", 0.5)}`,
    },
}));

const SideBanner = styled(Box)(({ theme }) => ({
    position: "relative",
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.3s ease",
    "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.2)}`,
    },
    "&:hover img": {
        transform: "scale(1.05)",
    },
}));

const SideBannerImage = styled("img")(() => ({
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
}));

const SideBannerContent = styled(Stack)(({ theme }) => ({
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    left: theme.spacing(4),
}));

const SideBannerLink = styled(Link)(() => ({
    color: "#2B3445",
    display: "flex",
    alignItems: "center",
    gap: 4,
    fontWeight: 500,
    marginTop: 8,
    transition: "all 0.3s ease",
    "&:hover": {
        color: "#e94560",
        gap: 8,
    },
}));

const Hero = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <Container maxWidth="xl">
            <HeroContainer>
                <Box sx={{ flex: 1, borderRadius: 3, overflow: "hidden" }}>
                    <Swiper
                        loop={true}
                        pagination={{
                            dynamicBullets: true,
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"
                        style={{ borderRadius: 16 }}
                    >
                        {mySlider.map((item) => (
                            <SwiperSlide
                                key={item.link}
                                className="parent-slider"
                            >
                                <img
                                    src={item.link}
                                    alt=""
                                    style={{ borderRadius: 16 }}
                                />
                                <SliderContent>
                                    <Typography
                                        sx={{
                                            color: alpha("#222", 0.7),
                                            fontWeight: 500,
                                            letterSpacing: 2,
                                            fontSize: "0.9rem",
                                        }}
                                        variant="subtitle1"
                                    >
                                        LIFESTYLE COLLECTION
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontWeight: 800,
                                            my: 1,
                                            background: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }}
                                        variant="h2"
                                    >
                                        {item.text}
                                    </Typography>

                                    <Stack
                                        sx={{
                                            justifyContent: {
                                                xs: "center",
                                                sm: "left",
                                            },
                                        }}
                                        direction="row"
                                        alignItems="center"
                                    >
                                        <Typography
                                            color="#333"
                                            mr={1}
                                            variant="h5"
                                            fontWeight={500}
                                        >
                                            SALE UP TO
                                        </Typography>
                                        <Typography
                                            sx={{
                                                background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                fontWeight: 700,
                                            }}
                                            variant="h5"
                                        >
                                            30% OFF
                                        </Typography>
                                    </Stack>

                                    <Typography
                                        sx={{
                                            color: alpha("#000", 0.6),
                                            fontWeight: 400,
                                            my: 1,
                                        }}
                                        variant="body1"
                                    >
                                        Get Free Shipping on orders over $99.00
                                    </Typography>

                                    <ShopButton variant="contained">
                                        Shop Now
                                    </ShopButton>
                                </SliderContent>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Box>

                {!isMobile && (
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                            minWidth: "26%",
                        }}
                    >
                        <SideBanner sx={{ flex: 1 }}>
                            <SideBannerImage
                                src=".//images/banner-17.jpg"
                                alt="Summer Sale"
                            />
                            <SideBannerContent>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "#2B3445",
                                        fontSize: "14px",
                                        letterSpacing: 1,
                                    }}
                                >
                                    NEW ARRIVALS
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#2B3445",
                                        fontWeight: 700,
                                        lineHeight: 1.2,
                                        mt: 0.5,
                                    }}
                                >
                                    SUMMER
                                </Typography>
                                <Typography
                                    sx={{
                                        color: "#e94560",
                                        fontWeight: 600,
                                    }}
                                >
                                    SALE 20% OFF
                                </Typography>
                                <SideBannerLink href="#" underline="none">
                                    shop now
                                    <ArrowForwardIcon sx={{ fontSize: 14 }} />
                                </SideBannerLink>
                            </SideBannerContent>
                        </SideBanner>

                        <SideBanner sx={{ flex: 1 }}>
                            <SideBannerImage
                                src="./images/banner-16.jpg"
                                alt="Gaming"
                            />
                            <SideBannerContent>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "#2B3445",
                                        fontSize: "14px",
                                        fontWeight: 400,
                                        letterSpacing: 1,
                                    }}
                                >
                                    GAMING 4K
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#2B3445",
                                        fontWeight: 700,
                                        lineHeight: 1.2,
                                        mt: 0.5,
                                    }}
                                >
                                    DESKTOPS &
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#2B3445",
                                        fontWeight: 700,
                                    }}
                                >
                                    LAPTOPS
                                </Typography>
                                <SideBannerLink href="#" underline="none">
                                    shop now
                                    <ArrowForwardIcon sx={{ fontSize: 14 }} />
                                </SideBannerLink>
                            </SideBannerContent>
                        </SideBanner>
                    </Box>
                )}
            </HeroContainer>
        </Container>
    );
};

export default Hero;
