
import React, { use } from 'react'
import { useContext } from 'react'
import { userDataContext } from '../Context/UserContext'
import { listingDataContext } from '../Context/ListingContext'
import { useNavigate } from 'react-router-dom'
import { TiStarFullOutline } from "react-icons/ti";


const Card = ({ title = '', landmark = '', city = '', image1 = '', image2 = '', image3 = '', rent = 0, id, ratings = 0 }) => {

  let { userData } = useContext(userDataContext);
  let { handleViewCard, fetchListingById } = useContext(listingDataContext);
  let navigate = useNavigate();

  const handleClick = async () => {
    // Debugging the card click
    console.log("Card clicked with ID:", id);
    
    if (!id) {
      console.error("Card clicked without ID");
      alert("Error: This listing has no ID");
      return;
    }
    
    try {
      // First try the regular handler
      await handleViewCard(id);
      
      // If we're still here after a second, try the direct fetch as fallback
      setTimeout(async () => {
        console.log("Checking if navigation happened...");
        // If we need a fallback, use direct fetch
        const result = await fetchListingById(id);
        if (result) {
          navigate("/viewcard");
        }
      }, 1000);
    } catch (error) {
      console.error("Error in card click:", error);
      alert("There was a problem viewing this listing. Please try again.");
    }
  }

  return (
    <div className='w-[330px] max-w-[85%] h-[460px] flex items-start justify-start flex-col rounded-lg cursor-pointer' onClick={handleClick}>
      <div  className='w-[100%] h-[67%] bg-[#2e2d2d] rounded-lg overflow-auto flex'>
        <img src={image1 || '/placeholder.jpg'} alt="" className='w-[100%] flex-shrink-0' />
        <img src={image2 || '/placeholder.jpg'} alt="" className='w-[100%] flex-shrink-0' />
        <img src={image3 || '/placeholder.jpg'} alt="" className='w-[100%] flex-shrink-0' />
      </div>

      <div className='w-[100%] h-[33%] py-[20px] flex flex-col gap-[2px]'>
        <div className='flex items-center
         justify-between text-[18px]'>
          <span className='w-[80%] text-ellipsis overflow-hidden font-semi-bold text-nowrap text-[#4a3434]'>In {landmark ? landmark.toUpperCase() : 'UNKNOWN'}, {city ? city.toUpperCase() : 'UNKNOWN'}</span>
          <span className='flex items-center justify-center gap-[5px]'><TiStarFullOutline className='text-[#eb6262]' /> {ratings || 0}</span>
        </div>
        <span className='text-[15px] w-[80%] text-ellipsis overflow-hidden text-nowrap'>{title ? title.toUpperCase() : 'NO TITLE'}</span>
        <span className='text-[16px] w-[80%] text-ellipsis overflow-hidden text-nowrap font-semibold text-[#986b6b]'>₹{rent || 0}/day</span>
      </div>

    </div>
  )
}

export default Card
