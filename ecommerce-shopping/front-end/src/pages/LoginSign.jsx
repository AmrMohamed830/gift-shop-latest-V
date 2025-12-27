import React, { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Stack,
    Container,
} from "@mui/material";
// @ts-ignore
import "./LoginSign.css";

const LoginSign = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Box className="glass-card">
                <Typography variant="h4" sx={{ textAlign: "center", mb: 3 }}>
                    {isLogin ? "Login" : "Sign Up"}
                </Typography>

                <Stack spacing={2}>
                    {!isLogin && (
                        <TextField
                            label="Full Name"
                            variant="outlined"
                            fullWidth
                        />
                    )}

                    <TextField label="Email" variant="outlined" fullWidth />

                    <TextField
                        label="Password"
                        type="password"
                        variant="outlined"
                        fullWidth
                    />

                    {!isLogin && (
                        <TextField
                            label="Confirm Password"
                            type="password"
                            variant="outlined"
                            fullWidth
                        />
                    )}

                    <Button variant="contained" size="large" fullWidth sx={{background:"transparent", fontWeight:"bold",color:"white"}}>
                        {isLogin ? "Login" : "Sign Up"}
                    </Button>
                </Stack>

                <Typography
                    sx={{
                        mt: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        color: "primary.main",
                        fontWeight: "bold",
                    }}
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin
                        ? "Don't have an account? Sign Up"
                        : "Already have an account? Login"}
                </Typography>
            </Box>
        </Container>
    );
};

export default LoginSign;
