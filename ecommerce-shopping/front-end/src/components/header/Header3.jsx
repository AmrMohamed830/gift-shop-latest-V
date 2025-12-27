import {
    Box,
    Container,
    Stack,
    IconButton,
    useMediaQuery,
    Drawer,
    Typography,
} from "@mui/material";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import { useState } from "react";
import Links from "./Links";
import { Link } from "react-router-dom";

const Header3 = () => {
    const isDesktop = useMediaQuery("(min-width:1200px)");
    const [mobileMenu, setMobileMenu] = useState(false);

    const toggleDrawer = (open) => () => {
        setMobileMenu(open);
    };

    const menuLinks = [
        {
            title: "Home",
        },
        { title: "Men", subLinks: undefined, link: "/men" },
        { title: "Women", subLinks: undefined, link: "/women" },
        { title: "User Account", subLinks: undefined, link: "/login" },
    ];

    return (
        <Container
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mt: 5,
            }}
        >
            {isDesktop ? (
                <Stack gap={4} direction={"row"} alignItems={"center"}>
                    {menuLinks.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link || "/"}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <Links title={item.title} subLinks={item.subLinks} />
                        </Link>
                    ))}
                </Stack>
            ) : (
                <>
                    <IconButton onClick={toggleDrawer(true)}>
                        <MenuIcon />
                    </IconButton>

                    <Drawer
                        anchor="left"
                        open={mobileMenu}
                        onClose={toggleDrawer(false)}
                        slotProps={{
                            paper: {
                                sx: {
                                    width: 250,
                                    bgcolor:"blue", // خلفية المنيو أبيض
                                    p: 2,
                                },
                            },
                        }}
                    >
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <IconButton
                                onClick={toggleDrawer(false)}
                                sx={{ alignSelf: "flex-end", color: "black" }}
                            >
                                <CloseIcon />
                            </IconButton>

                            {menuLinks.map((item, index) => (
                                <Box key={index}>
                                    <Link
                                        to={item.link || "/"}
                                        style={{ textDecoration: "none" }}
                                        onClick={toggleDrawer(false)}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                py: 1,
                                                px: 1,
                                                borderRadius: 1,
                                                color: "black",
                                                fontWeight: 500,
                                                transition: "0.3s",
                                                "&:hover": {
                                                    bgcolor: "gray.200",
                                                    cursor: "pointer",
                                                },
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                    </Link>

                                    {item.subLinks && (
                                        <Stack pl={2} gap={1}>
                                            {item.subLinks.map((sub, subIndex) => (
                                                <Link
                                                    key={subIndex}
                                                    to={sub.link}
                                                    style={{ textDecoration: "none" }}
                                                    onClick={toggleDrawer(false)}
                                                >
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            py: 0.5,
                                                            px: 1,
                                                            borderRadius: 1,
                                                            color: "black",
                                                            transition: "0.3s",
                                                            "&:hover": {
                                                                bgcolor: "gray.300",
                                                                color: "black",
                                                                cursor: "pointer",
                                                            },
                                                        }}
                                                    >
                                                        {sub.name}
                                                    </Typography>
                                                </Link>
                                            ))}
                                        </Stack>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    </Drawer>
                </>
            )}
        </Container>
    );
};

export default Header3;
