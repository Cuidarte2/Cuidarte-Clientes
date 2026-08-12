"use client";

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";

const links = [
  { href: "/servicios", name: "Servicios" },
  { href: "/beneficios", name: "Beneficios" },
  { href: "/planes", name: "Planes" },
];

export default function NavLinks() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        {/* Izquierda: logo + inicio */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Image src="/cuidarte-logo.png" alt="Logo" width={48} height={48} />
          <Button
            component={Link}
            href="/"
            sx={{ textTransform: "none", fontWeight: 500, color: "text.secondary", "&:hover": { color: "text.primary" } }}
          >
            Inicio
          </Button>
        </Box>

        {/* Derecha: links desktop + dropdown mobile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Links desktop */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 2 }}>
            {links.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                sx={{ textTransform: "none", fontWeight: 500, color: "text.secondary", "&:hover": { color: "text.primary" } }}
              >
                {link.name}
              </Button>
            ))}
          </Box>

          {/* Botón Menú (mobile) */}
          <Box sx={{ display: { xs: "flex", sm: "none" } }}>
            <Button
              onClick={handleOpen}
              aria-controls={open ? "nav-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                color: "text.secondary",
                border: "1px solid",
                borderColor: "divider",
                px: 2,
                gap: 1,
              }}
            >
              Menú
              <MenuIcon fontSize="small" />
            </Button>
            <Menu
              id="nav-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              {links.map((link) => (
                <MenuItem
                  key={link.href}
                  component={Link}
                  href={link.href}
                  onClick={handleClose}
                  sx={{ fontSize: 14 }}
                >
                  {link.name}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}