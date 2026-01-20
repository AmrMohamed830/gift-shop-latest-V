import {
    Box,
    Container,
    Divider,
    Stack,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import CreditScoreOutlinedIcon from "@mui/icons-material/CreditScoreOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AccessAlarmOutlinedIcon from "@mui/icons-material/AccessAlarmOutlined";

const IconSectionWrapper = styled(Container)(({ theme }) => ({
    marginTop: theme.spacing(4),
    marginBottom: theme.spacing(2),
    padding: theme.spacing(3),
    background: `linear-gradient(135deg, ${alpha("#1a1a2e", 0.95)} 0%, ${alpha("#16213e", 0.95)} 100%)`,
    backdropFilter: "blur(10px)",
    boxShadow: `0 8px 32px ${alpha("#000", 0.15)}`,
}));

const FeatureBox = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    borderRadius: theme.spacing(1.5),
    transition: "all 0.3s ease",
    cursor: "default",
    "&:hover": {
        background: alpha("#fff", 0.05),
        transform: "translateY(-2px)",
    },
}));

const IconWrapper = styled(Box)(() => ({
    width: 50,
    height: 50,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    boxShadow: `0 4px 15px ${alpha("#e94560", 0.4)}`,
    color: "#fff",
}));

const IconSection = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const features = [
        {
            icon: <ElectricBoltIcon fontSize="medium" />,
            title: "Fast Delivery",
            subtitle: "Start from $10",
        },
        {
            icon: <WorkspacePremiumOutlinedIcon fontSize="medium" />,
            title: "Money Guarantee",
            subtitle: "7 Days Back",
        },
        {
            icon: <AccessAlarmOutlinedIcon fontSize="medium" />,
            title: "365 Days",
            subtitle: "For free return",
        },
        {
            icon: <CreditScoreOutlinedIcon fontSize="medium" />,
            title: "Secure Payment",
            subtitle: "100% Protected",
        },
    ];

    return (
        <IconSectionWrapper maxWidth="xl">
            <Stack
                direction={{ xs: "column", sm: "row" }}
                divider={
                    !isMobile ? (
                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{ borderColor: alpha("#fff", 0.1) }}
                        />
                    ) : null
                }
                sx={{
                    flexWrap: "wrap",
                    justifyContent: "space-around",
                }}
            >
                {features.map((feature, index) => (
                    <FeatureBox key={index}>
                        <IconWrapper>
                            {feature.icon}
                        </IconWrapper>
                        <Box>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: "#fff",
                                    fontWeight: 600,
                                    fontSize: "0.95rem",
                                }}
                            >
                                {feature.title}
                            </Typography>
                            <Typography
                                sx={{
                                    fontWeight: 400,
                                    color: alpha("#fff", 0.6),
                                    fontSize: "0.85rem",
                                }}
                                variant="body2"
                            >
                                {feature.subtitle}
                            </Typography>
                        </Box>
                    </FeatureBox>
                ))}
            </Stack>
        </IconSectionWrapper>
    );
};

export default IconSection;
