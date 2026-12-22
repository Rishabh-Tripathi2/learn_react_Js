import { Box,Button, Card, CardActions, CardContent, CardMedia, Chip, Typography } from "@mui/material"
import {  RefreshCw } from "lucide-react"

function ErrorPage({error,reCall}) {
  return (
   <Box
      sx={{
        display: "flex",
        minHeight: "90vh",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
        backgroundColor: "#f8fafc",
      }}
    >
      <Card
        sx={{
          maxWidth: 380,
          width: "100%",
          textAlign: "center",
          borderRadius: 4,
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 3, pb: 0 }}>
          <CardMedia
            component="img"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtVezXwFcJdq7u0ZDLXSSYwXrfHmk_1gJiONXMb94N_g&s=10"
            sx={{
              height: 170,
              objectFit: "contain",
            }}
          />
        </Box>

        <CardContent sx={{ px: 3 }}>
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
          >
            Oops! Something went wrong
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            We couldn't load your products.
            Please try again.
          </Typography>

          <Chip
            label={error}
            color="error"
            variant="outlined"
            sx={{
              maxWidth: "100%",
              "& .MuiChip-label": {
                overflow: "hidden",
                textOverflow: "ellipsis",
              },
            }}
          />
        </CardContent>

        <CardActions sx={{ justifyContent: "center", pb: 3 }}>
          <Button
            variant="contained"
            startIcon={<RefreshCw size={18} />}
            onClick={reCall}
            sx={{
              borderRadius: 2,
              px: 4,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Try Again
          </Button>
        </CardActions>
      </Card>
    </Box>
  )
}

export default ErrorPage
