import {
  Box,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  MenuList,
  TextField,
} from "@mui/material";
import { Camera, FileUp, Plus } from "lucide-react";
import { useState } from "react";

function Text_Field() {
  const [open, setOpen] = useState(null);
  function handle(e) {
    setOpen(e.currentTarget);
  }
  return (
    <Box
      sx={{
        position: "absolute",
        top: "20%",
        left: "10%",
      }}
    >
      <TextField
        label="message"
        required
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment>
                <IconButton onClick={handle}>
                  <Plus />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Menu  anchorOrigin={{
        vertical:'bottom',
        horizontal:'right'
      }} open={Boolean(open)} anchorEl={open} onClose={() => setOpen(null)}>
        <MenuItem>
          <Camera />
        </MenuItem>
        <MenuItem>
          <FileUp />
        </MenuItem>
      </Menu>
    </Box>
  );
}

export default Text_Field;
