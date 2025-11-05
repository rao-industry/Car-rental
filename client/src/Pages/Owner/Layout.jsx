import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import NavbarOwner from '../../Components/Owner/NavbarOwner'
import Slidebar from '../../Components/Owner/Slidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
  const {isOwner, navigate}= useAppContext()

  useEffect(()=>{
    if(!isOwner){
      navigate('/')
    }
  },[isOwner])
  return (
    <>
      <div className='flex flex-col'>
        <NavbarOwner/>
        <div className='flex'>
          <Slidebar/>
          <Outlet/>
        </div>
      </div>
    </>
  )
}

export default Layout
