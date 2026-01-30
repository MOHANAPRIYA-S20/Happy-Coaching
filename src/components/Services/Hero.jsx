import { Box, Typography } from "@mui/material";
import heroImage from "../../assets/image2/sev-1.jpg";

export default function Hero() {
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#FAF8F6",
        display: "flex",
        justifyContent: "center",
        py: { xs: 6, md: 10 }, // responsive vertical spacing
      }}
    >
      {/* MAIN CONTAINER */}
      <Box
        sx={{
          maxWidth: "1440px",
          width: "100%",
          display: "flex",
          flexDirection: { xs: "column", md: "row" }, // mobile → column
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, sm: 4, md: 8 }, // responsive padding
          gap: { xs: 5, md: 8 },
        }}
      >
        {/* LEFT CONTENT */}
        <Box sx={{ maxWidth: { md: "560px" }, width: "100%" }}>
          {/* SMALL LABEL */}
          <Typography
            sx={{
              fontSize: "14px",
              color: "#9CA3AF",
              mb: "20px",
            }}
          >
            I can help you in these particular areas.
          </Typography>

          {/* MAIN HEADING */}
          <Typography
            sx={{
              fontSize: { xs: "36px", sm: "48px", md: "64px" },
              fontWeight: 800,
              lineHeight: { xs: "44px", sm: "56px", md: "72px" },
              color: "#2E2C5D",
              letterSpacing: "-0.02em",
              mb: "24px",
            }}
          >
            I help people to <br />
            discover their <br />
            true potential
          </Typography>

          {/* DESCRIPTION */}
          <Typography
            sx={{
              fontSize: "16px",
              lineHeight: "28px",
              color: "#6B7280",
              maxWidth: "480px",
            }}
          >
            I help people to discover their true potential and live a fulfilling
            life. Discover the simple 3 steps that I discovered to hack
            productivity. It just works and it is begin using backed by science.
            Wanna transform your life?
          </Typography>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          component="img"
          src={heroImage}
          alt="Hero"
          sx={{
            width: { xs: "100%", sm: "80%", md: "462px" },
            height: { xs: "auto", md: "603px" },
            objectFit: "cover",
            borderRadius: "12px",
          }}
        />
      </Box>
    </Box>
  );
}
