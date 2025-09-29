import { useEffect, useState } from "react";

export const useNow = (interval, enabled) => {
  const [now, setNow] = useState();
   
  useEffect(() => {
    if (!enabled) {
      setNow(undefined);
      return;
    }

    const int = setInterval(() => {
      setNow(Date.now());
    }, interval);

    return () => {
      clearInterval(int);
    };
  }, [interval, enabled]);

  return now;
};


export const useInterval = (interval, enabled, callBack) => {
   useEffect(() => {
    if (!enabled) {
      return;
    }

    const int = setInterval(() => {
      console.log('interval');
      
      callBack(Date.now());
    }, interval);

    return () => {
      clearInterval(int);
    };
  }, [interval, enabled]);
};