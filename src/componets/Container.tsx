import React, { useMemo, useState } from 'react'

export const Container = () => {

    const [search,setSearch]=useState('')

    const data=[
        {
            id:1,
            title:'apple',

        },
        {
            id:2,
            title:'orange',

        },
        {
            id:3,
            title:'pinnapple',

        },
        {
            id:4,
            title:'mango',

        },
    ]

    const filterData=useMemo(()=>{
      
       return data.filter((itme)=>itme.title.toLowerCase().includes(search.toLowerCase()))
    },[search])

   
  return (
    <div className='conatiner'>
        <div className='container-sub'>
          <input 
           type="text" 
           onChange={(e)=>setSearch(e.target.value)}
           value={search}
           />
          {search && filterData.length > 0 ? (
            <div className='filter'>
            {filterData.map((itme,index)=>(
                <p onClick={()=>setSearch(itme.title)} key={index}>{itme.title}</p>
            ))}
          </div>
          ):(
            <div>
            {search &&
             <div className='filter'>
                 <p >Result not found...</p>
            </div>
            }
            </div>
          )
          } 

        </div>
        
    </div>
  )
}
