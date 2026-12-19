import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { CardAgradecimento } from "../../components/features/CardAgradecimento";

const donationValues = ["R$ 10", "R$ 20", "R$ 50", "R$ 100", "R$ 200", "Outro valor"];

export function FormularioDoacaoPage() {
  const [abrirAgradecimento, setAbrirAgradecimento] = useState(false);
  const [frequencia, setFrequencia] = useState("Única");
  const [selectedValue, setSelectedValue] = useState<string | null>("R$ 10");

  const handleFrequencyChange = (event: SelectChangeEvent) => {
    setFrequencia(event.target.value);
  };

  return (
    <Container maxWidth={false} disableGutters>
      <Box sx={{ px: { md: "43px", xs: "20px" }, my: "30px" }}>
        <Typography component="p">
          <strong>Página inicial / Doação / Pagamento</strong>
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: "#EFEFEF",
          mx: { md: "43px", xs: "20px" },
          mb: "40px",
          pb: "40px",
          px: { md: "50px", xs: "20px" },
        }}
      >
        <Typography
          sx={{
            mb: "30px",
            pt: "58px",
            fontSize: "25px",
            fontWeight: "bold",
          }}
          component="p"
          color="black"
        >
          Além da opção de doação única, você pode escolher a opção de apoiar
          nossos projetos mensalmente!
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            my: "60px",
            backgroundColor: "#D9D9D9",
          }}
        >
          <FormControl
            fullWidth
            variant="outlined"
            size="small"
            sx={{
              maxWidth: "300px",
              mx: { md: "42px", xs: "20px" },
              mt: "37px",
            }}
          >
            <InputLabel id="frequencia-label">Frequência</InputLabel>
            <Select
              labelId="frequencia-label"
              id="frequencia-select"
              value={frequencia}
              label="Frequência"
              onChange={handleFrequencyChange}
            >
              <MenuItem value="Mensal">Mensal</MenuItem>
              <MenuItem value="Única">Única</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ mx: { md: "42px", xs: "8px" }, mt: "37px" }}>
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(3, minmax(0, 1fr))",
                  sm: "repeat(6, minmax(0, 1fr))",
                },
                gap: "15px",
                p: 0,
                m: 0,
              }}
            >
              {donationValues.map((value) => (
                <Box
                  key={value}
                  component="li"
                  onClick={() => setSelectedValue(value)}
                  sx={{
                    color: selectedValue === value ? "white" : "black",
                    backgroundColor: selectedValue === value ? "#27A8AD" : "#B0AFAF",
                    height: "56px",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "&:hover": { backgroundColor: "#27A8AD", color: "white" },
                  }}
                >
                  <Typography sx={{ fontWeight: "bold" }}>{value}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Typography
            sx={{
              mx: { md: "42px", xs: "20px" },
              mt: "37px",
              mb: "30px",
              color: "black",
              fontWeight: "bold",
            }}
          >
            Faça uma doação de {selectedValue?.replace("R$ ", "") ?? "10"},00
          </Typography>
        </Box>

        <Box sx={{ backgroundColor: "#FFFFFF", my: "60px" }}>
          <Typography
            sx={{
              mb: "30px",
              mx: { md: "50px", xs: "20px" },
              pt: "58px",
              fontSize: "20px",
              fontWeight: "bold",
            }}
            component="p"
            color="black"
          >
            Para fazer parte da nossa história, conte-nos um pouco sobre você:
          </Typography>
          <hr />

          <Box sx={{ px: { md: "50px", xs: "20px" }, pb: "60px" }}>
            <TextField
              label={<span>Nome <span style={{ color: "red" }}>*</span></span>}
              fullWidth
              sx={{ mt: "30px", maxWidth: "586px" }}
            />
            <TextField
              label={<span>Telefone <span style={{ color: "red" }}>*</span></span>}
              fullWidth
              sx={{ mt: "20px", maxWidth: "586px" }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: "white",
            color: "black",
            mb: "60px",
            pb: "87px",
          }}
        >
          <Typography
            sx={{
              mb: "30px",
              mx: { md: "50px", xs: "20px" },
              pt: "58px",
              fontSize: "20px",
              fontWeight: "bold",
            }}
            component="p"
          >
            Escolha a forma de doação:
          </Typography>
          <hr />

          <Box sx={{ px: { md: "50px", xs: "20px" } }}>
            <TextField
              label={<span>CPF <span style={{ color: "red" }}>*</span></span>}
              fullWidth
              sx={{ mt: "20px", maxWidth: "586px" }}
            />

            <FormControl fullWidth sx={{ mt: "20px", maxWidth: "586px" }}>
              <InputLabel id="pagamento-label">Forma de doação</InputLabel>
              <Select
                labelId="pagamento-label"
                defaultValue="credito"
                label="Forma de doação"
              >
                <MenuItem value="credito">Cartão de Crédito</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label={<span>Número do cartão <span style={{ color: "red" }}>*</span></span>}
              fullWidth
              sx={{ mt: "20px", maxWidth: "586px" }}
            />
            <TextField
              label={<span>Nome impresso no cartão <span style={{ color: "red" }}>*</span></span>}
              fullWidth
              sx={{ mt: "20px", maxWidth: "586px" }}
            />
            <TextField
              label={<span>Validade do cartão <span style={{ color: "red" }}>*</span></span>}
              placeholder="MM/AA"
              fullWidth
              sx={{ mt: "20px", maxWidth: "586px" }}
            />

            {frequencia === "Mensal" && (
              <FormControl fullWidth sx={{ mt: "20px", maxWidth: "586px" }}>
                <InputLabel id="dia-label">Dia da doação</InputLabel>
                <Select labelId="dia-label" defaultValue="5" label="Dia da doação">
                  {[5, 10, 15, 20, 25].map((day) => (
                    <MenuItem key={day} value={day}>{day}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: "#D9D9D9",
            color: "black",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { md: "50px", xs: "20px" },
            py: { md: "30px", xs: "16px" },
            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
            gap: "20px",
          }}
        >
          <Box>
            <Typography component="h3" sx={{ m: 0 }}>
              {selectedValue === "Outro valor" ? "Outro valor" : `${selectedValue},00`} {frequencia}
            </Typography>
            <Typography>Via cartão de crédito</Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setAbrirAgradecimento(true)}
            sx={{
              backgroundColor: "#27A8AD",
              color: "white",
              width: { xs: "140px", md: "206px" },
              height: "52px",
              borderRadius: "8px",
            }}
          >
            <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
              Doar
            </Typography>
          </Button>
        </Box>
      </Box>

      <CardAgradecimento
        open={abrirAgradecimento}
        onClose={() => setAbrirAgradecimento(false)}
        titulo="Tudo Certo!"
        numeroPet="500"
        descricao="Obrigada(o) por espalhar amor e esperança. Sua ajuda faz toda a diferença!"
      />
    </Container>
  );
}
