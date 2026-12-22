import {
  Badge,
  Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Rating,
  Skeleton,
  Typography,
} from "@mui/material";
import { Heart, ShoppingCart } from "lucide-react";

function CardProduct({
  title,
  description,
  category,
  price,
  rating,
  discount,
  brand,
  thumbnail,
}) {

  return (
    <Card
      sx={{
        width: "250px",
        margin: "10px",
      }}
    >
      <Badge  sx={{
        width:'100%',
        "& .MuiBadge-badge":{
            top:10,
            right:35
        }
      }} badgeContent={`${discount}% off`} color="error">
       {
            thumbnail? ( <CardMedia
          component={"img"}
          image={thumbnail}
          height={200}
          alt={title + "image.jpg"}
          sx={{
            objectFit: "contain",
            width: "100%",
          }}
        />):(<Skeleton variant="rectangular"  width={'100%'} height={200}/>)
       }
      </Badge>
      <CardContent>
        {
            title? (<Typography noWrap sx={{fontWeight:700}} >{title}</Typography>):(<Skeleton width={'90%'} height={30} />)
        }
       {
        description?( <Typography variant="caption" >{description}</Typography>):(<><Skeleton width={'100%'}/> <Skeleton width={'70%'} /></>)
       }
        <Box
          sx={{
            display: "flex",
            gap: "10px",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "5px 0px",
          }}
        >
          { category ? (<Chip variant="outlined" label={category} />) :(<Skeleton variant="rounded" width={85} height={27} />)}
          { brand ? (<Chip variant="outlined" label={brand} />) :(<Skeleton variant="rounded" width={85} height={27} />)}
        </Box>
        <Divider />
        <Box
          sx={{
            display: "flex",
            gap: "10px",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "5px",
          }}
        >
          {
            price!==null && price!==undefined ?(<Chip color="success.main" sx={{fontWeight:700}} label={"₹ " + price} />):(<Skeleton width={85} height={40} />)
          }
          {
            rating?(<Rating
            name="rating"
            size="small"
            value={rating}
            precision={0.5}
            readOnly
          />):(<Skeleton width={86}/>)
          }
        </Box>
      </CardContent>
      <CardActions
        sx={{
          display: "flex",
          justifyContent: "space-between",
          "&:hover": {
            cursor: "pointer",
            backgroundColor: "blueviolet",
          },
        }}
      >
        <Heart />
        <ShoppingCart />
        <Typography>See more</Typography>
      </CardActions>
    </Card>
  );
}

export default CardProduct;
