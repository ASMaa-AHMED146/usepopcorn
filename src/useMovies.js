
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const KEY = "f84fc31d";

export default function useMovies(query) {
      const [movies,setmaovies]=useState([]);
      const [isLoading,setisLoading]=useState(false);
      const [error,seterror]=useState('');

        useEffect(
          function ()
          {
            const controller=new AbortController();

            async function fetchmovies()
            {
                try{
                    seterror('');
                    setisLoading(true);
                    const res=await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,{signal:controller.signal});
                    if(!res.ok) throw new Error("there are some thing wrong");
                    const data=await res.json();
                    if (data.Response === "False") throw new Error("Movie not found");
                    seterror('');
                    setmaovies(data.Search);
                }catch(err)
                {
                  if(err.name !== "AbortError")
                  {
                    seterror(err.message)
                  }
                }finally{
                  setisLoading(false)
                }
            }

             if(query.length <3)
                {
                  setmaovies([]);
                  seterror('');
                  return;
                }

            fetchmovies();
            
            return ()=>{
                controller.abort();
            }

          }
          ,[query]
        )

  return {movies,isLoading,error}
}
