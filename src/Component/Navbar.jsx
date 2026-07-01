import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Container,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CodeIcon from "@mui/icons-material/Code";

const pages = ["Home", "About", "Skills", "Project", "Contact"];

export default function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [activeSection, setActiveSection] = React.useState("home");

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  // Smooth Scroll
  const handleScroll = (id) => {
    const sectionId = id.toLowerCase();
    const element = document.getElementById(sectionId);

    if (element) {
      const offset = 80;

      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;

      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    handleCloseNavMenu();
  };

  // Active Link
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    pages.forEach((page) => {
      const el = document.getElementById(page.toLowerCase());

      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "#fff",
        color: "#111827",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 4px 20px rgba(0,0,0,.05)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Logo */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => handleScroll("home")}
          >
            <CodeIcon
              sx={{
                color: "#2563eb",
                mr: 1,
              }}
            />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: ".08rem",
              }}
            >
              SAIFUR
            </Typography>
          </Box>

          {/* Mobile */}

          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              onClick={handleOpenNavMenu}
              sx={{ color: "#111827" }}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: 3,
                  minWidth: 180,
                },
              }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page}
                  onClick={() => handleScroll(page)}
                >
                  <Typography
                    sx={{
                      fontWeight:
                        activeSection === page.toLowerCase()
                          ? 700
                          : 500,

                      color:
                        activeSection === page.toLowerCase()
                          ? "#2563eb"
                          : "#111827",
                    }}
                  >
                    {page}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              gap: 1,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page}
                onClick={() => handleScroll(page)}
                sx={{
                  position: "relative",
                  color:
                    activeSection === page.toLowerCase()
                      ? "#2563eb"
                      : "#374151",

                  fontWeight:
                    activeSection === page.toLowerCase()
                      ? 700
                      : 500,

                  textTransform: "capitalize",

                  px: 2,

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: "50%",
                    bottom: 8,
                    width:
                      activeSection === page.toLowerCase()
                        ? "70%"
                        : "0%",

                    height: "2px",

                    bgcolor: "#2563eb",

                    transition: ".3s",

                    transform: "translateX(-50%)",
                  },

                  "&:hover": {
                    color: "#2563eb",
                    backgroundColor: "transparent",
                  },

                  "&:hover::after": {
                    width: "70%",
                  },
                }}
              >
                {page}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}