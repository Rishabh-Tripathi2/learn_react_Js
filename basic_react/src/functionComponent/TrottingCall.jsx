import CallApI from "./CallApI";


function TrottingCall() {
    const handle=()=>{
        console.log("resize");
    }
    function trottled(callback,delay){

        let lastcall=0;
        
        
        return function(){
            let now=Date.now();
            console.log(lastcall);
            if(now-lastcall>=delay){
                lastcall=now;
                callback();
            }
        }
    }
    const trottledFn=trottled(handle,2000);
    console.log(trottledFn);
    
    window.addEventListener("scroll",trottledFn);
  return (
    <>
      <CallApI/>
    </>
  )
}

export default TrottingCall
