import React, {useState,useEffect} from "react";





function DigitalCloack(){

    const [time,setTime] = useState(new Date());

useEffect(
    () => {
        const intervalValid =  setInterval(() => {
            setTime(new Date())
        }, 1000);

        return () => {
            clearInterval(intervalValid);
        }
    },[]
);

function formatTime(){
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    const meridium = hours >=12 ? "Pm ": "Am";

    hours = hours % 12 || 12;
    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridium}`;
}

function padZero(number){
    return (number<10 ? "0" : "") + number;
}

    return(
        <div>
            <span>{formatTime()}</span>
        </div>
    );

}
export default DigitalCloack