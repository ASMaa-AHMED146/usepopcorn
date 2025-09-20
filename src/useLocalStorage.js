import React from 'react'
import { useEffect,useState } from "react";
export default function useLocalStorage(initalstate,key) {

      const [value,setvalue]=useState(function(){
        const storedvalue=localStorage.getItem(key);
        return storedvalue ?JSON.parse(storedvalue) :initalstate
      });

        useEffect(()=>{
    localStorage.setItem(key,JSON.stringify(value))
  },[initalstate,key])

  return [value,setvalue]
}

