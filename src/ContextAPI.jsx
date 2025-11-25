import React, { useState } from 'react'
import { createContext } from 'react'

export const updatedContext=createContext()

function ContextAPI({children}) {
  const [updatedProjectResponse,setUpdatedProjectResponse]=useState({})
  return (
    <div>
        <updatedContext.Provider value={{updatedProjectResponse,setUpdatedProjectResponse}}>
             {children}
        </updatedContext.Provider>
    </div>
  )
}

export default ContextAPI