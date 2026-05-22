import { useEffect, useState } from "react";

function useFetch(url){
    const[response, setResponse]=useState("")
    const[loading, setLoading]=useState()
    const[error, setError]=useState()
    useEffect(()=>{
        setLoading(true)
        async function fetchData() {
           
            try{
                
                setLoading(false)
                const data=await fetch(url);
                const res= await data.json();
                setResponse(res)
                
            }
            catch{
                
                setError(true)
                           

            }
            finally{
                setLoading(false)
            }

            
        }
    },[url])

    return {response, loading, error}
}

export default useFetch;