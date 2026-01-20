import { useContext, useState } from "react";
// @ts-ignore
import { ColorModeContext } from "../../theme";
import {
    Box,
    Container,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import {
    DarkModeOutlined,
    ExpandMore,
    LightModeOutlined,
} from "@mui/icons-material";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";

const options = ["AR", "EN"];

const TopBar = styled(Box)(() => ({
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    py: "6px",
}));

const HotBadge = styled(Typography)(() => ({
    marginRight: 12,
    padding: "4px 12px",
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 700,
    color: "#fff",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
}));

const SocialIcon = styled(IconButton)(({ theme }) => ({
    color: alpha("#fff", 0.7),
    padding: 6,
    transition: "all 0.3s ease",
    "&:hover": {
        color: "#e94560",
        transform: "translateY(-2px)",
    },
}));

const Header1 = () => {
    const colorMode = useContext(ColorModeContext);
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(1);
    const open = Boolean(anchorEl);

    const handleClickListItem = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuItemClick = (event, index) => {
        setSelectedIndex(index);
        setAnchorEl(null);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <TopBar
            sx={{
                py: "8px",
            }}
        >
            <Container maxWidth="xl">
                <Stack direction={"row"} alignItems={"center"}>
                    <HotBadge variant="body2">
                        HOT
                    </HotBadge>

                    <Typography
                        sx={{
                            fontSize: "13px",
                            fontWeight: 400,
                            color: alpha("#fff", 0.85),
                        }}
                        variant="body2"
                    >
                        Free Express Shipping on orders over $99
                    </Typography>

                    <Box flexGrow={1} />

                    <IconButton
                        onClick={() => {
                            localStorage.setItem(
                                "mode",
                                theme.palette.mode === "dark"
                                    ? "light"
                                    : "dark"
                            );
                            colorMode.toggleColorMode();
                        }}
                        sx={{
                            color: alpha("#fff", 0.7),
                            transition: "all 0.3s ease",
                            "&:hover": {
                                color: "#e94560",
                            },
                        }}
                    >
                        {theme.palette.mode === "light" ? (
                            <LightModeOutlined sx={{ fontSize: "20px" }} />
                        ) : (
                            <DarkModeOutlined sx={{ fontSize: "20px" }} />
                        )}
                    </IconButton>

                    <List
                        component="nav"
                        aria-label="Language settings"
                        sx={{ p: 0, m: 0 }}
                    >
                        <ListItem
                            id="lock-button"
                            aria-haspopup="listbox"
                            aria-controls="lock-menu"
                            aria-label="language selection"
                            aria-expanded={open ? "true" : undefined}
                            onClick={handleClickListItem}
                            sx={{
                                "&:hover": { cursor: "pointer" },
                                px: 1,
                                py: 0.5,
                                borderRadius: 1,
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: alpha("#fff", 0.1),
                                },
                            }}
                        >
                            <ListItemText
                                sx={{
                                    ".MuiTypography-root": {
                                        fontSize: "12px",
                                        color: alpha("#fff", 0.85),
                                        fontWeight: 500,
                                    },
                                }}
                                secondary={options[selectedIndex]}
                            />
                            <ExpandMore
                                sx={{ fontSize: "16px", color: alpha("#fff", 0.7) }}
                            />
                        </ListItem>
                    </List>

                    <Menu
                        id="lock-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        MenuListProps={{
                            "aria-labelledby": "lock-button",
                            role: "listbox",
                        }}
                        sx={{
                            "& .MuiPaper-root": {
                                borderRadius: 2,
                                minWidth: 80,
                            },
                        }}
                    >
                        {options.map((option, index) => (
                            <MenuItem
                                sx={{
                                    fontSize: "12px",
                                    p: "8px 16px",
                                    fontWeight: index === selectedIndex ? 600 : 400,
                                }}
                                key={option}
                                selected={index === selectedIndex}
                                onClick={(event) =>
                                    handleMenuItemClick(event, index)
                                }
                            >
                                {option}
                            </MenuItem>
                        ))}
                    </Menu>

                    <Stack direction="row" ml={1}>
                        <SocialIcon size="small">
                            <TwitterIcon sx={{ fontSize: "16px" }} />
                        </SocialIcon>
                        <SocialIcon size="small">
                            <FacebookIcon sx={{ fontSize: "16px" }} />
                        </SocialIcon>
                        <SocialIcon size="small">
                            <InstagramIcon sx={{ fontSize: "16px" }} />
                        </SocialIcon>
                    </Stack>
                </Stack>
            </Container>
        </TopBar>
    );
};

export default Header1;
