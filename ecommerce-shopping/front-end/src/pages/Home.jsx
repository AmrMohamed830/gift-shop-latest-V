import { Box } from "@mui/material";
import Hero from "../components/hero/Hero";
import Main from "../components/main/main";
import Offers from "../components/main/hotDeals";
import IconSection from "../components/hero/IconSection";

const Home = () => {
    return (
        <Box>
            <Hero />
            <Offers />
            <Main />
            <IconSection/>
        </Box>
    );
};

export default Home;