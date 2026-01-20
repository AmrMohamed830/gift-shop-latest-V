import {
    Box,
    Button,
    Container,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
    useTheme,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `radial-gradient(circle at 50% 50%, ${alpha(
        theme.palette.primary.main,
        0.05
    )} 0%, transparent 50%)`,
    padding: theme.spacing(3),
}));

const AuthCard = styled(motion.div)(({ theme }) => ({
    width: "100%",
    maxWidth: 450,
    background: alpha(theme.palette.background.paper, 0.8),
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    padding: theme.spacing(4),
    boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    position: "relative",
    overflow: "hidden",
    textAlign: "center",
}));

const GradientButton = styled(Button)(() => ({
    background: "linear-gradient(135deg, #e94560 0%, #ff6b6b 100%)",
    color: "#fff",
    padding: "12px",
    fontSize: "1rem",
    fontWeight: 600,
    borderRadius: 12,
    textTransform: "none",
    boxShadow: `0 4px 14px ${alpha("#e94560", 0.4)}`,
    transition: "all 0.3s ease",
    "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: `0 6px 20px ${alpha("#e94560", 0.6)}`,
    },
}));

const SocialButton = styled(Button)(({ theme }) => ({
    flex: 1,
    padding: "10px",
    borderRadius: 12,
    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
    color: theme.palette.text.secondary,
    textTransform: "none",
    fontWeight: 500,
    transition: "all 0.3s ease",
    "&:hover": {
        background: alpha(theme.palette.primary.main, 0.05),
        borderColor: theme.palette.primary.main,
        color: theme.palette.primary.main,
    },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
        borderRadius: 12,
        backgroundColor: alpha(theme.palette.background.paper, 0.5),
        transition: "all 0.3s ease",
        "& fieldset": {
            borderColor: alpha(theme.palette.divider, 0.2),
        },
        "&:hover fieldset": {
            borderColor: alpha(theme.palette.primary.main, 0.5),
        },
        "&.Mui-focused": {
            backgroundColor: alpha(theme.palette.background.paper, 1),
            boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.05)}`,
            "& fieldset": {
                borderColor: theme.palette.primary.main,
            },
        },
    },
}));

const LoginSign = () => {
    const theme = useTheme();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const toggleMode = () => setIsLogin(!isLogin);

    return (
        <PageContainer>
            <AuthCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 800,
                        mb: 1,
                        background: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    {isLogin ? "Welcome Back" : "Create Account"}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 4 }}
                >
                    {isLogin
                        ? "Enter your details to access your account"
                        : "Join us today and start your shopping journey"}
                </Typography>

                <Stack spacing={2.5}>
                    <AnimatePresence mode="popLayout">
                        {!isLogin && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <StyledTextField
                                    fullWidth
                                    placeholder="Full Name"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutlineIcon color="action" />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <StyledTextField
                        fullWidth
                        placeholder="Email Address"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EmailOutlinedIcon color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <StyledTextField
                        fullWidth
                        placeholder="Password"
                        type={showPassword ? "text" : "password"}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockOutlinedIcon color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                    >
                                        {showPassword ? (
                                            <VisibilityOff fontSize="small" />
                                        ) : (
                                            <Visibility fontSize="small" />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {isLogin && (
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: 'primary.main',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    '&:hover': { textDecoration: 'underline' }
                                }}
                            >
                                Forgot Password?
                            </Typography>
                        </Box>
                    )}

                    <GradientButton fullWidth variant="contained">
                        {isLogin ? "Sign In" : "Sign Up"}
                    </GradientButton>

                    <Box sx={{ position: "relative", py: 2 }}>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "text.secondary",
                                background: theme.palette.background.paper,
                                position: "relative",
                                zIndex: 1,
                                px: 2,
                            }}
                        >
                            Or continue with
                        </Typography>
                        <Box
                            sx={{
                                position: "absolute",
                                top: "50%",
                                left: 0,
                                right: 0,
                                height: "1px",
                                background: theme.palette.divider,
                                zIndex: 0,
                            }}
                        />
                    </Box>

                    <Stack direction="row" spacing={2}>
                        <SocialButton startIcon={<GoogleIcon />}>
                            Google
                        </SocialButton>
                        <SocialButton startIcon={<FacebookIcon />}>
                            Facebook
                        </SocialButton>
                    </Stack>

                    <Stack direction="row" spacing={0.5} justifyContent="center" mt={2}>
                        <Typography variant="body2" color="text.secondary">
                            {isLogin
                                ? "Don't have an account?"
                                : "Already have an account?"}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                color: "#e94560",
                                cursor: "pointer",
                                fontWeight: 700,
                                transition: "color 0.2s",
                                "&:hover": { color: "#ff6b6b" },
                            }}
                            onClick={toggleMode}
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </Typography>
                    </Stack>
                </Stack>
            </AuthCard>
        </PageContainer>
    );
};

export default LoginSign;
