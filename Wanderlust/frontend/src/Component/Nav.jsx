import React from 'react'
import logo from '../assets/logo.png'
import { IoSearch } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext } from 'react';
import { authDataContext } from '../Context/AuthContext';
import { userDataContext } from '../Context/UserContext';
import { listingDataContext } from '../Context/ListingContext';







const Nav = () => {

    let[showMenu,setShowMenu] = useState(false);
    let { userData, setUserData, getCurrentUser } = useContext(userDataContext);
    let navigate = useNavigate();
    let { serverUrl } = useContext(authDataContext);
    let [category, setCategory] = useState(null);
    let { listingData, setListingData, newListData, setNewListData } = useContext(listingDataContext);
    
    const handleLogout = async() => {
        try {
            // Fix: withCredentials should be in the config object, not request body
            let result = await axios.post(serverUrl + "/api/auth/logout", {}, {withCredentials: true});
            setUserData(null);
            // Clear localStorage login status
            localStorage.removeItem('isLoggedIn');
            console.log("Logout successful");
            
            // Redirect to home page after logout
            navigate('/');
        } catch (error) {
            console.error("Logout error:", error);
            // Even if logout fails on the server, clear local state
            setUserData(null);
            localStorage.removeItem('isLoggedIn');
            alert("There was an issue logging out. Please try again.");
        }
    }


    const handleCategoryClick = (category) => {
        setCategory(category);
        if(category === "trending") {
            setNewListData(listingData);
        }
        else {
            setNewListData(listingData.filter((list) => list.category === category));
        }
    }

  return (
    <div className='fixed top-0 bg-white'>
        <div className='w-[100vw] min-h-[80px] border-b-[1px] border-[#dcdcdc] px-[40px] flex items-center justify-between md:px-[40px]'>
            <div>
                <img className='w-[130px]' src={logo} alt="Wanderlust Logo" />
            </div>
            <div className='w-[35%] relative md:block hidden'>
                <input className='w-[100%] px-[30px] py-[10px] border-[2px] border-[#dbbaba] outline-none overflow-auto rounded-[30px] text-[17px]' type="text" placeholder='Any Where | Any Location | Any City' />
                <button className='absolute p-[10px] rounded-[50px] bg-[red] right-[3%] top-[5px]'><IoSearch className='w-[20px] h-[20px] text-[white]' /></button>
            </div>
            <div className='flex items-center gap-[10px] justify-center relative'>
                <span className='text-[18px] cursor-pointer rounded-[50px] hover:bg-[#ded9d9] px-[8px] py-[5px] hidden md:block' onClick={() => navigate("/listingpage1")}>List your home</span>
                <button className='px-[20px] py-[10px] flex items-center gap-[5px] border-[1px] border-[#dbbaba] rounded-[50px] hover:shadow-lg' onClick={() => setShowMenu(prev => !prev)}>
                    <span><GiHamburgerMenu className='w-[20px] h-[20px]' /></span>
                    {userData == null && <span><CgProfile className='w-[23px] h-[23px]' /></span>}

                    {userData != null && userData.user && <span className='w-[30px] h-[30px] bg-[#080808] text-[white] rounded-full flex items-center justify-center'>{userData.user.name.slice(0,1)}</span>}
                </button>
                {showMenu && <div className='w-[220px] h-[250px] absolute bg-slate-50 top-[110%] right-[3%] border-[1px] border-[#dcdcdc] z-10 rounded-lg md:right-[10%]'>
                    <ul className='w-[100%] h-[100%] text-[17px] flex items-start justify-around flex-col py-[10px]'>
                        {!userData && <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={() => {navigate('/login'); setShowMenu(false)}}>Login</li>}
                        {userData && <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={() => {handleLogout(); setShowMenu(false)}}>Logout</li>}
                        <div className='w-[100%] h-[1px] bg-[#c1c0c0]'></div>
                        <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={() => {navigate("/listingpage1"); setShowMenu(false)}}>List your Home</li>
                        <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={() => {
                            navigate("/mylisting");
                            setShowMenu(false);
                        }}>My Listings</li>
                        <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'>Check Booking</li>
                    </ul>

                </div>}
            </div>
        </div>

        <div className='w-[100%] h-[60px] flex items-center justify-center'>
        <div className='w-[35%] relative block md:hidden'>
                <input className='w-[100%] px-[30px] py-[10px] border-[2px] border-[#dbbaba] outline-none overflow-auto rounded-[30px] text-[17px]' type="text" placeholder='Any Where | Any Location | Any City' />
                <button className='absolute p-[10px] rounded-[50px] bg-[red] right-[3%] top-[5px]'><IoSearch className='w-[20px] h-[20px] text-[white]' /></button>
            </div>
        </div>  

        <div className='w-[100vw] h-[85px] bg-white flex items-center justify-start md:justify-center cursor-pointer gap-[30px] overflow-auto px-[15px]'>
            <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px]' onClick={() => {
                handleCategoryClick("trending");
                setCategory("");
            }}>
            <MdWhatshot className='w-[20px] h-[20px]' />
            <h3>Trending</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "family_house" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("family_house")}>
            <GiFamilyHouse className='w-[20px] h-[20px]' />
            <h3>Family House</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "bedroom" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("bedroom")}>
            <MdBedroomParent className='w-[20px] h-[20px]' />
            <h3>Bedroom</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "shared_room" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("shared_room")}>
            <MdOutlinePool className='w-[20px] h-[20px]' />
            <h3>Swimming Pool</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "community_store" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("community_store")}>
            <SiHomeassistantcommunitystore className='w-[20px] h-[20px]' />
            <h3>Community Store</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "shops" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("shops")}>
            <IoBedOutline className='w-[20px] h-[20px]' />
            <h3>Bedroom</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "tree_city" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("tree_city")}>
            <FaTreeCity className='w-[20px] h-[20px]' />
            <h3>Tree City</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "shops" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("shops")}>
            <BiBuildingHouse className='w-[20px] h-[20px]' />
            <h3>Building House</h3>
            </div>

            <div className={`flex items-center justify-center flex-col hover:border-b-[2px] border-[#dcdcdc] text-[13px] text-nowrap ${category === "shops" ? "border-b-[2px] border-[#000000]" : ""}`} onClick={() => handleCategoryClick("shops")}>
            <SiHomeassistantcommunitystore className='w-[20px] h-[20px]' />
            <h3>Shops</h3>
            </div>
        </div>

    </div>
  )
}

export default Nav