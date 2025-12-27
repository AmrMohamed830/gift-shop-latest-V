import {
    Box,
    Paper,
    Typography,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Fade,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

const Links = ({ title, subLinks }) => {
    return (
        <Box
            sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                ":hover .dropdown": { display: "block", opacity: 1 },
                cursor: "pointer",
            }}
        >
            <Typography sx={{ fontWeight: 500 }}>{title}</Typography>
            {subLinks && <ExpandMore sx={{ fontSize: "16px", ml: 0.5 }} />}

            {subLinks && (
                <Box
                    className="dropdown"
                    sx={{
                        display: "none",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        minWidth: 150,
                        zIndex: 10,
                    }}
                >
                    <Paper elevation={3}>
                        <List sx={{ py: 0 }}>
                            {subLinks.map((item) => (
                                <ListItem key={item.name} disablePadding>
                                    <ListItemButton
                                        component={RouterLink}
                                        to={item.link}
                                    >
                                        <ListItemText
                                            primary={item.name}
                                            sx={{
                                                "& .MuiTypography-root": {
                                                    fontSize: 14,
                                                    fontWeight: 400,
                                                },
                                            }}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Box>
            )}
        </Box>
    );
};

export default Links;
