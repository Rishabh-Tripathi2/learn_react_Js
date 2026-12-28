import { Box, Chip, IconButton, TextField } from "@mui/material";
import { SendHorizonal } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

function Tooltip() {
  const [message, setMessage] = useState([
    { mess: "Hey! How is your day going?" },
    { mess: "Can you send me the notes from today?" },
    { mess: "I will be there in 10 minutes." },
    { mess: "Let me know once you reach home safely." },
    { mess: "Did you check the latest React update?" },
    { mess: "Let’s catch up for coffee this weekend." },
    { mess: "Thanks a lot for your help earlier!" },
    { mess: "Are we still on for the meeting at 4 PM?" },
    { mess: "Just finished working on the project." },
    { mess: "Happy Birthday! Have an amazing year ahead." },
    { mess: "Call me whenever you get a free minute." },
    { mess: "That sounds like a great plan to me." },
    { mess: "Sorry, I missed your call. Everything okay?" },
    { mess: "Where should we meet for lunch tomorrow?" },
    { mess: "I am stuck in traffic right now." },
    { mess: "Can you review my code when you have time?" },
    { mess: "Good morning! Hope you have a productive day." },
    { mess: "Don’t forget to bring your charger." },
    { mess: "It was really nice talking to you today." },
    { mess: "See you tomorrow morning!" },
  ]);
  const containerRef = useRef(null);
  const input_field = useRef(null);
  const shouldScrollRef = useRef(true);
  useLayoutEffect(() => {
    if (shouldScrollRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [message]);
  function scrollRef() {
    const element = containerRef.current;
    shouldScrollRef.current =
      element.scrollTop + element.clientHeight >= element.scrollHeight - 20;
  }
  function addMessage() {
    let message = input_field.current.value.trim();
    if (message == "") return;
    input_field.current.value = "";
    setMessage((prev) => [...prev, { mess: message }]);
  }
  return (
    <Box
      ref={containerRef}
      sx={{
        border: "1px solid #dce5df",
        height: "400px",
        borderRadius: "16px",
        padding: "12px",
        overflowY: "auto",
        overflowX: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        backgroundColor: "#efeae2",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
      onScroll={scrollRef}
    >
      {message.map((item, idx) => {
        return (
          <Chip
            sx={{
              maxWidth: "75%",
              width: "fit-content",
              height: "auto",
              minHeight: "40px",
              borderRadius: "12px",
              backgroundColor: "#d9fdd3",
              color: "#075e54",
              alignSelf: "flex-start",
              "& .MuiChip-label": {
                display: "block",
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                padding: "10px 14px",
                lineHeight: 1.5,
              },
              fontFamily: "monospace",
            }}
            key={idx}
            label={item.mess}
          />
        );
      })}
      <Box
        sx={{
          position: "sticky",
          bottom: "0",
          width: "100%",
          zIndex: "1000",
          backgroundColor: "rgba(225, 227, 239, 0.98)",
          flexShrink: 0,
        }}
      >
        <TextField
          fullWidth
          inputRef={input_field}
          label={"message"}
          slotProps={{
            input: {
              endAdornment: (
                <IconButton onClick={addMessage}>
                  <SendHorizonal />
                </IconButton>
              ),
            },
          }}
        />
      </Box>
    </Box>
  );
}

export default Tooltip;
