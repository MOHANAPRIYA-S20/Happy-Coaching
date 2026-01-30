import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
} from "@mui/material";

// Images
import blog1 from "../../assets/image1/Blog 1.png";
import blog2 from "../../assets/image1/Blog 2.png";
import blog3 from "../../assets/image1/Blog 3.png";

export default function BlogSection() {
  return (
    <Box sx={{ width: "100%", bgcolor: "#EEF3F6" }}>
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 2, md: 6 },
          py: { xs: 6, md: 8 },
          textAlign: "center",
        }}
      >
        {/* TITLE */}
        <Typography
          sx={{
            fontFamily: "Kumbh Sans",
            fontWeight: 800,
            fontSize: { xs: "28px", md: "48px" },
            lineHeight: { xs: "36px", md: "56px" },
            letterSpacing: "-0.02em",
            color: "#333461",
            mb: { xs: 4, md: 6 },
          }}
        >
          Stay Motivated, read the
          <br />
          weekly blog articles.
        </Typography>

        {/* BLOG CARDS */}
        <Box
          sx={{
            /* 📱 MOBILE = SWIPE */
            display: { xs: "flex", md: "grid" },
            gridTemplateColumns: { md: "repeat(3, 1fr)" },

            overflowX: { xs: "auto", md: "visible" },
            scrollSnapType: { xs: "x mandatory", md: "none" },
            WebkitOverflowScrolling: "touch",

            gap: { xs: 0, md: 3 },
            mb: 6,

            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          <BlogCard
            image={blog1}
            title={
              <>
                Balancing your love and
                <br />
                work life.
              </>
            }
          />

          <BlogCard
            image={blog2}
            title={
              <>
                A short break from Social
                <br />
                Media is important.
              </>
            }
          />

          <BlogCard
            image={blog3}
            title={
              <>
                How to be 1% Better Every
                <br />
                Day
              </>
            }
          />
        </Box>

        {/* BUTTON */}
        <Button
          sx={{
            fontFamily: "Kumbh Sans",
            bgcolor: "#3BB4A0",
            px: 4,
            py: 1.2,
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 600,
            fontSize: "14px",
            color: "#FFFFFF",
            "&:hover": { bgcolor: "#2FA392" },
          }}
        >
          Read more blogs
        </Button>
      </Box>
    </Box>
  );
}

/* BLOG CARD */
function BlogCard({ image, title }) {
  return (
    <Card
      sx={{
        /* 🔑 KEY FOR ONE-BY-ONE SWIPE */
        minWidth: { xs: "100%", md: "auto" },
        flexShrink: 0,
        scrollSnapAlign: "center",

        maxWidth: "340px",
        mx: "auto",
        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
        textAlign: "left",
        borderRadius: "4px",

        px: { xs: 1, md: 0 },
      }}
    >
      <CardMedia
        component="img"
        image={image}
        alt="Blog image"
        sx={{
          height: "160px",
          objectFit: "cover",
        }}
      />

      <CardContent sx={{ p: 3 }}>
        <Typography
          sx={{
            fontFamily: "Kumbh Sans",
            fontSize: "18px",
            fontWeight: 600,
            color: "#333461",
            lineHeight: "1.4",
            mb: 1.5,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontFamily: "Kumbh Sans",
            fontSize: "16px",
            color: "#6B7280",
            lineHeight: "1.6",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua minim
          veniam.
        </Typography>
      </CardContent>
    </Card>
  );
}
