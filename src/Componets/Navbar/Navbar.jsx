import React, { useEffect, useState } from "react";
import dayjs from "dayjs";

const Navbar = () => {
   
        const [time,setTime] = useState(
            dayjs().format("ddd MMM D,h:mm a").toLowerCase()
        )
    useEffect(()=>{
        const interval = setInterval(()=>{
 setTime(dayjs().format("ddd MMM D, h:mm a").toLowerCase())
        },1000)
        return ()=> clearInterval(interval);

    },[])
  return (
    <div className=" p-1  bg-slate-300/15  backdrop-blur-md  flex items-center justify-between">
{/* left side */}
    <div className="flex gap-2 items-center justify-center">
     
        {/* icons */}
        <div>
          <i className="ri-apple-fill"></i>
        </div>
     
      <div>
        <p>Ruchir Tanwar</p>
      </div>
      <div>
        <p>File</p>
      </div>
      <div>
        <p>Window</p>
      </div>
      <div>
        <p>Terminal</p>
      </div>
    </div>
    {/* right side */}
  
  <div className="flex gap-2">
     <div><i className="ri-wifi-line"></i></div>
    <div>{time}</div>
    </div> 
    </div>

  );
};

export default Navbar;
