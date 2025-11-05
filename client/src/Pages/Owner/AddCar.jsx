import React, { useState } from 'react'
import Title from '../../Components/Owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AddCar = () => {

  const {axios, currency}= useAppContext()

  // const currency = import.meta.env.VITE_CURRENCY

  const [image, setImage]= useState(null)
  const [car, setCar] = useState({
    brand:"",
    model:"",
    year:0,
    pricePerDay:0,
    category: "",
    transmission: "",
    fuel_type:"",
    seating_capacity:0,
    location:"",
    description:"",
  })

  const [isLoading, setIsLoading] = useState(false)

  const onSubmitHandler = async (e)=>{
    e.preventDefault()
    if(isLoading) return null
    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))

      const {data} = await axios.post('/api/owner/add-car', formData)

      if(data.success){
        toast.success(data.message)
        setImage(null)
        setCar({
          brand:"",
          model:"",
          year:0,
          pricePerDay:0,
          category: "",
          transmission: "",
          fuel_type:"",
          seating_capacity:0,
          location:"",
          description:"",
        })
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }finally{
      setIsLoading(false)
    }
  }
  return (
    <>
      <div className='px-4  py-10 md:px-10 flex-1'>
        <Title tittle="Add New Car" subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."/>
          <br />
        <form action="" onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm max-w-xl'>

{/* upload car image */}
        <div className='flex items-center gap-2 w-full'>
          <label htmlFor="car-image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_icon } alt="" className='h-14 rounded cursor-pointer'/>
            <input type="file" id='car-image' accept='image/*' hidden onChange={e=> setImage(e.target.files[0])}/>
          </label>

          <p className='text-sm text-gray-500'>
            Upload a picture of your car
          </p>

        </div>

        {/* upload car details */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full '>
            <label htmlFor="">Brand</label>
            <input type="text" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='e.g. BMW, Mercedes, Audi...' value={car.brand} onChange={e=>setCar({...car, brand: e.target.value})}/>
          </div>
          <div className='flex flex-col w-full '>
            <label htmlFor="">Model</label>
            <input type="text" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='e.g. X5, E-Class, M4...' value={car.model} onChange={e=>setCar({...car, model: e.target.value})}/>
          </div>
        </div>

        {/* upload car year, price, category */}
        <div className='grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full '>
            <label htmlFor="">Year</label>
            <input type="number" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='2025' value={car.year} onChange={e=>setCar({...car, year: e.target.value})}/>
          </div>

          <div className='flex flex-col w-full '>
            <label htmlFor="">Daily Price ({currency})</label>
            <input type="number" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='100' value={car.pricePerDay} onChange={e=>setCar({...car, pricePerDay: e.target.value})}/>
          </div>

           <div className='flex flex-col w-full '>
            <label htmlFor="">Category</label>
            <select name="" id="" onChange={e=>setCar({...car, category: e.target.value})} value={car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">select a category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
              <option value="Luxury Sports">Luxury Sports</option>
              <option value="Supercar">Supercar</option>
              <option value="Sports">Sports</option>
              <option value="Luxury Coupe">Luxury Coupe</option>
              <option value="Ultra Luxury">Ultra Luxury</option>
              
            </select>
          </div>
        </div>

        {/* upload car transmission, fuel type, seating capacity */}
        <div className='grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-6'>

           <div className='flex flex-col w-full '>
            <label htmlFor="">Transmission</label>
            <select name="" id="" onChange={e=>setCar({...car, transmission: e.target.value})} value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">select a Transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
            </select>
          </div>

          <div className='flex flex-col w-full '>
            <label htmlFor="">Fuel Type</label>
            <select name="" id="" onChange={e=>setCar({...car, fuel_type: e.target.value})} value={car.fuel_type} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">select a Transmission</option>
              <option value="Gas">Gas</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className='flex flex-col w-full '>
            <label htmlFor="">Seating Capacity</label>
            <input type="number" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='4' value={car.seating_capacity} onChange={e=>setCar({...car, seating_capacity: e.target.value})}/>
          </div>

        </div>

        {/* car location */}
        <div className='flex flex-col w-full '>
            <label htmlFor="">Location</label>
            <select name="" id="" onChange={e=>setCar({...car, location: e.target.value})} value={car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">select a location</option>
              <option value="NewYork">NewYork</option>
              <option value="los Angeles">los Angeles</option>
              <option value="Houston">Houston</option>
              <option value="Chicago">Chicago</option>
            </select>
          </div>

          {/* car discription */}
          <div className='flex flex-col w-full '>
            <label htmlFor="">Discription</label>
            <textarea rows={5} required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' placeholder='e.g. A luxurious SUV with a spacious interior and a powerful engien.' value={car.description} onChange={e=>setCar({...car, description: e.target.value})}></textarea>
          </div>

          <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
            <img src={assets.tick_icon} alt="" />
            {isLoading ? 'Listing...' : 'List Your car'}
          </button>

        </form>
      </div>
    </>
  )
}

export default AddCar
