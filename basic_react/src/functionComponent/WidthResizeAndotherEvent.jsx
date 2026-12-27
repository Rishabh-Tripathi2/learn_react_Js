import { Box, Card, CardContent, Chip, Divider, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { AppWindow, Monitor, RectangleHorizontal, Smartphone, Wifi } from "lucide-react";

function WidthResizeAndotherEvent() {
  const [windowUpdate, setWindowupdate] = useState({
    online: navigator.onLine,
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    layout: window.innerHeight > window.innerWidth,
    visibility: document.visibilityState,
    fullScreen: Boolean(document.fullscreenElement),
    currentUrl: window.location.href,
  });
  useEffect(() => {
    function handlerWidthandHeight() {
      setWindowupdate((prev) => ({
        ...prev,
        innerHeight: window.innerWidth,
        innerWidth: window.innerWidth,
        layout: window.innerHeight > window.innerWidth,
      }));
    }
    function handlerOnline() {
      setWindowupdate((prev) => ({ ...prev, online: true }));
    }
    function handlerOffline() {
      setWindowupdate((prev) => ({ ...prev, online: false }));
    }

    function handelerVisibilityStatus() {
      setWindowupdate((prev) => ({
        ...prev,
        visibility: document.visibilityState,
      }));
    }
    function handelerFullScreen() {
      setWindowupdate((prev) => ({
        ...prev,
        fullScreen: Boolean(document.fullscreenElement),
      }));
    }
    function handelerCurrentLocation() {
      setWindowupdate((prev) => ({
        ...prev,
        currentUrl: window.location.href,
      }));
    }
    window.addEventListener("resize", handlerWidthandHeight);
    window.addEventListener("online", handlerOnline);
    window.addEventListener("offline", handlerOffline);
    document.addEventListener("visibilitychange", handelerVisibilityStatus);
    document.addEventListener("fullscreenchange", handelerFullScreen);
    window.addEventListener("popstate", handelerCurrentLocation);
    return () => {
      window.removeEventListener("resize", handlerWidthandHeight);
      window.removeEventListener("online", handlerOnline);
      window.removeEventListener("offline", handlerOffline);
      document.removeEventListener(
        "visibilitychange",
        handelerVisibilityStatus,
      );
      document.removeEventListener("fullscreenchange", handelerFullScreen);
      window.removeEventListener("popstate", handelerCurrentLocation);
    };
  }, []);
  console.log(windowUpdate);

  return (
    <Box sx={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        height:'100vh'
    }} >
      <Card sx={{
        maxWidth:'700px'
      }} >
        <CardContent>
          <Box sx={{
            display:'flex',
            justifyContent:'space-between'
          }} >
            <Typography sx={{fontFamily:'fangsong',fontWeight:'700'}}> System Monitor </Typography>
            <Chip color="error" label="Live Status" />
          </Box>
          <Box sx={{
            display:'flex',
            flexWrap:'wrap',
            justifyContent:'space-evenly',
            boxShadow:'0px 0px 1.3px inset',
            width:'600px',
            padding:'10px',
            gap:'10px',
            margin:'10px 0'
          }} >
            <Box
              sx={{
                width: "250px",
                border: "1px solid gray",
                borderRadius: "10px",
                backgroundColor: "rgba(171, 195, 217, 0.44)",
                padding: "10px",
              }}
            >
              <Wifi color="green" />
              <Typography
                sx={{
                  color: "green",
                  fontWeight: "700",
                }}
              >
                {windowUpdate.online ? "Online" : "Offline"}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: "15px",
                }}
              >
                Network Status
              </Typography>
            </Box>
            <Box
              sx={{
                width: "250px",
                border: "1px solid gray",
                borderRadius: "10px",
                backgroundColor: "rgba(175, 198, 110, 0.74)",
                padding: "10px",
              }}
            >
              <Monitor color="blue" />
              <Typography
                sx={{
                  fontWeight: "700",
                }}
              >
                {windowUpdate.innerWidth}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: "15px",
                }}
              >
                Window Width
              </Typography>
            </Box>
            <Box
              sx={{
                width: "250px",
                border: "1px solid gray",
                borderRadius: "10px",
                backgroundColor: "rgba(218, 157, 92, 0.76)",
                padding: "10px",
              }}
            >
              <AppWindow color="green" />
              <Typography
                sx={{
                  color: "pink",
                  fontWeight: "700",
                }}
              >
                {windowUpdate.innerHeight}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: "15px",
                }}
              >
                Window Height
              </Typography>
            </Box>
            <Box
              sx={{
                width: "250px",
                border: "1px solid gray",
                borderRadius: "10px",
                backgroundColor: "rgba(231, 255, 75, 0.65)",
                padding: "10px",
              }}
            >
              {windowUpdate.layout ?  <Smartphone  /> : <RectangleHorizontal /> }
              <Typography
                sx={{
                  fontWeight: "700",
                }}
              >
                {windowUpdate.layout ? "Portrait":"Landscape" }
              </Typography>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: "15px",
                }}
              >
                Network Status
              </Typography>
            </Box>
          </Box>
          <Divider/>
          <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'10px 0px'}}>
            <Typography>Tab Visibility</Typography>
            <Chip label={windowUpdate.visibility} />
          </Box>
          <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'10px 0px'}}>
            <Typography>Full Screen</Typography>
            <Chip label={windowUpdate.fullScreen ? "Abled":"Disabled"} />
          </Box>
          <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'10px 0px'}}>
            <Typography>Current Url</Typography>
            <Typography> {windowUpdate.currentUrl? "localhost":'other'}</Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default WidthResizeAndotherEvent;
