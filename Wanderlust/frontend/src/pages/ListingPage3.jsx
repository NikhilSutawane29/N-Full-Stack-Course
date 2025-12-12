
// here we show our all listings 
import React from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useContext } from 'react';
import { listingDataContext } from '../Context/ListingContext';

const ListingPage3 = () => {

  let navigate = useNavigate();

  let { title, setTitle,
      description, setDescription,
      frontEndImage1, setFrontEndImage1,
      frontEndImage2, setFrontEndImage2,
      frontEndImage3, setFrontEndImage3,
      backEndImage1, setBackEndImage1,
      backEndImage2, setBackEndImage2,
      backEndImage3, setBackEndImage3,
      rent, setRent,
      city, setCity,
      landmark, setLandmark,
      handleAddListing, setHandleAddListing,
      adding, setAdding,
      category, setCategory } = useContext(listingDataContext);

  return (
    // Main Div
    <div className='w-[100%] h-[100vh] bg-white flex items-center justify-center overflow-auto flex-col relative'>
      <div
        onClick={() => navigate("/listingpage2")}
        className="w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center"
      >
        <FaArrowLeftLong className="w-[25px] h-[25px] text-[white]" /> 
      </div>

{/* Title */}
      <div className='w-[95%] flex items-start justify-start text-[25px] md:w-[80%] mb-[10px]'>
        <h1 className='text-[20px] text-[#272727] md:text-[30px] text-ellipsis text-nowrap overflow-hidden px-[70px] md:px-[0px]'> 
          {`In ${landmark.toUpperCase()}, ${city.toUpperCase()}`}
        </h1>
      </div>

{/* Frontend Images */}
      <div className='w-[95%] h-[400px] flex items-center justify-center flex-col md:w-[80%] md:flex-row'>
        <div className='w-[100%] h-[65%] md:w-[70%] md:h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white]'>
          <img src={frontEndImage1} alt="" className='w-[100%]' />
        </div>

        <div className='w-[100%] h-[50%] flex items-center justify-center md:w-[50%] md:h-[100%] md:flex-col'>
          <div className='w-[100%] h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white] '>
            <img src={frontEndImage2} alt="" className='w-[100%]' />
          </div>
          <div className='w-[100%] h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white] '>
            <img src={frontEndImage3} alt="" className='w-[100%]' />
          </div>
        </div>
      </div>

      {/* Category */}
      <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'>{`${title.toUpperCase()} ${category.toUpperCase()}, ${landmark.toUpperCase()}}`}</div>
      <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px] text-gray-800'>{`${description.toUpperCase()}`}</div>
      <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'>{`${rent}/day`}</div>

      <div className='w-[95%] h-[50px] flex items-center justify-start px-[110px] mt-[12px]'>
        <button className='px-[50px] py-[10px] bg-[red] text-[white] text-[18px] md:px-[100px] rounded-lg' onClick={handleAddListing} disabled={adding}>
          {adding ? "Adding..." : "Add Listing"}
        </button>
      </div>


    </div>
  )
 }

export default ListingPage3
