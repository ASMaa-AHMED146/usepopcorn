import React, { useEffect } from 'react'

export default function useKey(key,action) {
    useEffect(()=>{
        function Callback(e)
        {
            if(e.code.toLowerCase() === key.toLowerCase())
            {
                action();
            }
        }
        document.addEventListener('keydown',Callback);
        return ()=>{
            document.removeEventListener('keypress',Callback)
        }
    },[key,action])
}
