import React, { useEffect, useRef, useState } from 'react'


export type ResultProduct={
    title:string,
    id:number
}



export const SearchBar = () => {

    const [search,setSearch]=useState('')
    const [result,setResult]=useState([])
    const [showResult,setShowResult]=useState(false)

    const [select,setSelect]=useState(-1)

    const [cashe,setCashe]=useState<any>({})

    const ref=useRef<HTMLDivElement>(null)

    useEffect(()=>{
        const outsideHandler=(e:MouseEvent)=>{
            if(!ref.current?.contains(e.target as Node)){
                setShowResult(false)
            }
            

        }

        if(showResult){
            document.addEventListener("mousedown",outsideHandler)
        }

       return ()=>{
        document.removeEventListener("mousedown",outsideHandler)
       }

    },[showResult])

   


    const fetchData=async()=>{

        if(cashe[search]){

            console.log("Cashe")

            setResult(cashe[search])

            return ;

        }
        try{

             console.log("appi")

            const productData=await fetch(`https://dummyjson.com/products/search?q=${search}`)

            const resu=await productData.json()
            setResult(resu?.products)
            setCashe((pre:any)=>({...pre,[search]:result}))
            
        }catch(err){
            console.log(err)
        }
    }
    console.log(cashe,'cashe')

    useEffect(()=>{
        const time = setTimeout(fetchData,300)
        
        return ()=> clearTimeout(time)
    },[search])


    const handlekeyDown=(e:React.KeyboardEvent<HTMLInputElement>)=>{

      if(e.key==='ArrowDown'){

        setSelect((pre)=>
             pre < result.length ? pre+1 :0
         )

      }
      if(e.key==='ArrowUp'){

        setSelect((pre)=>
             pre > 0 ? pre-1 : result.length-1
         )

      }
      if(e.key==='Enter'){

        if(select!==-1){

            const data=result[select] as ResultProduct

             setSearch(data.title as string)
             setSelect(0)

        }

       

      }

    }
  return (
    <div className='search-conatiner'>
        <div className='search'>
            <h1>Search autho</h1>
            <input 
             type="text" 
             value={search}
             onChange={(e)=>setSearch(e.target.value)}
             onFocus={()=>setShowResult(true)}
             onKeyDown={handlekeyDown}
           
             
             />
             {showResult && search  &&(
              
             <div ref={ref} className='serch-item'>

                {result.map((item:ResultProduct,index)=>(
                    <span 
                      style={{background:select==index ?"#b8dbf3":''}}
                     onClick={()=>setSearch(item?.title)} key={item?.id}>{item?.title}</span>
                ))}

             </div>
             )}

        </div>
        
    </div>
  )
}
