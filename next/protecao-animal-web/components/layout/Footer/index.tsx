import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import React from "react";

export function Footer() {
  return (
    <Box bgcolor="primary.main" height="100%" alignItems="center" justifyContent="center" mt="300px">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          marginTop: "-240px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          component="img"
          src="/assets/gatoFooter.png"
          alt="gato sobre o footer"
          ml="auto"
          mr="auto"
          sx={{
            height: {xs: "88px",md:"290px"},
            width: {xs: "80px", md:"264px"},
            marginTop: {xs: "-73px", md:"-240px"},
            display: "flex",
          }} />
      </Box>
      <Box
        justifyContent="space-around"
        pt={0}
        sx={{
          paddingTop: "64px",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "flex-start" },
          gap: { xs: 4, md: 0 },
          px: { xs: 2, md: "0px" },
        }}>
        <Box
          display="flex"
          flexDirection="column"
          alignItems={{ xs: "center", md: "center" }}
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          <Typography variant="h2"
            color="black"
            align="center"
            sx={{ lineHeight: 1.2, minHeight: "1.2em" }}
            mb="12px"  >Sobre a Proteção Animal</Typography>

          <Button
            key="/doacao"
            component={RouterLink}
            to="/DetalhesAdocaoPage"
            sx={{
              color: "black",
              textTransform: "none",
              fontFamily: "Jockey One, Arial, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 200,
            }}
          >
            <Typography variant="body2">Sobre a Proteção Animal</Typography>
          </Button>
          <Button
            key="/doacao"
            component={RouterLink}
            to="/sobre"
            sx={{
              color: "black",
              textTransform: "none",
              fontFamily: "Jockey One, Arial, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 200,
            }}
          >
            <Typography variant="body2">Campanhas</Typography>
          </Button>
          <Button
            key="/doacao"
            component={RouterLink}
            to="/sobre"
            sx={{
              color: "black",
              textTransform: "none",
              fontFamily: "Jockey One, Arial, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 200,
            }}
          >
            <Typography variant="body2">Termo de Uso e Política de Privacidade</Typography>
          </Button>
          
        </Box>

        <Box
          display="flex"
          flexDirection="column"
          alignItems={{ xs: "center", md: "center" }}
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          <Typography variant="h2"
            color="black"
            align="center"
            sx={{ lineHeight: 1.2, minHeight: "1.2em" }}
            mb="12px">Colabore</Typography>
          <Button
            key="/doacao"
            component={RouterLink}
            to="/doacao"
            sx={{
              color: "black",
              textTransform: "none",
              fontFamily: "Jockey One, Arial, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 200,
            }}
          >
            <Typography variant="body2">Doe qualquer valor</Typography>
          </Button>
          <Button
            key="/doacao"
            component={RouterLink}
            to="/doacao"
            sx={{
              color: "black",
              textTransform: "none",
              fontFamily: "Jockey One, Arial, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 200,
            }}
          >
            <Typography variant="body2">Seja uma empresa parceira</Typography>
          </Button>
        </Box>
        <Box
          display="flex"
          flexDirection="column"
          alignItems={{ xs: "center", md: "center" }}
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          <Typography variant="h2"
            color="black"
            align="center"
            sx={{ lineHeight: 1.2, minHeight: "1.2em" }}
            mb="12px">Contato:</Typography>
          <Typography variant="body2" color="black" align="center" >
            <Typography>Email:</Typography>

            <Typography
              component="a"
              href="mailto:protecaoanimal@gmail.com"
              sx={{
                cursor: "pointer",
                color: "inherit",
                textDecoration: "none",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              protecaoanimal@gmail.com
            </Typography>
          </Typography>
        </Box>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          <Typography variant="h2"
            color="black"
            align="center"
            sx={{ lineHeight: 1.2, minHeight: "1.2em" }}
            mb="12px" >Redes sociais:</Typography>
          <Box display="flex" justifyContent="center" alignItems="center" gap="24px">
            <Box component="img"
              src="/assets/whatsap.png" sx={{
                cursor: "pointer", height:{ xs:"36px", md:"24px"}, width:{ xs:"36px", md:"24px"}
              }} />
            <Box component="img"
              src="/assets/instagran.png" sx={{
                cursor: "pointer", height:{ xs:"36px", md:"24px"}, width:{ xs:"36px", md:"24px"}
              }} />
          </Box>
        </Box>
      </Box>
      <Box sx={{ alignItems: "center", justifyContent: "center", display: "flex", }}>
        <Box
          component="img"
          src="/assets/logo_protecao.png"
          alt="logo proteção animal"
          sx={{
            width: 141,
            cursor: "pointer",
            "&:hover": {
              opacity: 0.8,
            },
          }}
        />
      </Box>
    </Box>
  );
}
