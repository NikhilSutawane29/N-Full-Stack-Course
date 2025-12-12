import React, { useContext } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { listingDataContext } from "../Context/ListingContext";



const ListingPage2 = () => {
  let navigate = useNavigate();

  let { category, setCategory } = useContext(listingDataContext);

  return (
    <div className="w-[100%] h-[100vh] bg-white flex items-center justify-center overflow-auto relative">
      <div
        onClick={() => navigate("/listingpage1")}
        className="w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center"
      >
        <FaArrowLeftLong className="w-[25px] h-[25px] text-[white]" />
      </div>

      <div className="w-[200px] h-[50px] text-[20px] bg-[#f14242] text-[white] flex items-center justify-center rounded-[30px] absolute top-[5%] right-[10px] shadow-lg">
        Set Your Category
      </div>

      <div className="max-w-[900px] w-[100%] h-[550px] overflow-auto bg-white flex items-center justify-start flex-col gap-[40px] mt-[30px]">

      <h1 className="text-[18px] text-black md:text-[30px] px-[10px]">Which of these best describes your property?</h1>

      <div className="max-w-[900px] w-[100%] h-[100%] flex flex-wrap items-center justify-center md:w-[70%] gap-[15px]">

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "family_house" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("family_house")}>
          <GiFamilyHouse className="w-[30px] h-[30px] text-[black]"/><h3>Family House</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "bedroom" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("bedroom")}>
          <MdBedroomParent className="w-[30px] h-[30px] text-[black]" /><h3>Bedroom</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "shared_room" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("shared_room")}>
          <MdOutlinePool className="w-[30px] h-[30px] text-[black]" /><h3>Swimming Pool</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "community_store" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("community_store")}>
          <SiHomeassistantcommunitystore className="w-[30px] h-[30px] text-[black]" /><h3>Community Store</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "bedroom" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("bedroom")}>
          <IoBedOutline className="w-[30px] h-[30px] text-[black]" /><h3>Bedroom</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "tree_city" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("tree_city")}>
          <FaTreeCity className="w-[30px] h-[30px] text-[black]" /><h3>Tree City</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "building_house" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("building_house")}>
          <BiBuildingHouse className="w-[30px] h-[30px] text-[black]" /><h3>Building House</h3>
        </div>

        <div className={`w-[180px] h-[100px] flex justify-center items-center flex-col cursor-pointer border-[2px] hover:border-[#a6a5a5] text-[16px] rounded-lg ${category === "shops" ? "border-3 border-[#8b8b8b]" : ""}`} onClick={() => setCategory("shops")}>
          <SiHomeassistantcommunitystore className="w-[30px] h-[30px] text-[black]" /><h3>Shops</h3>
        </div>

      </div>

          <button className='px-[50px] py-[10px] bg-[red] text-[18px] text-[white] rounded-lg md:px-[100px] absolute right-[5%] bottom-[5%]' onClick={() => navigate("/listingpage3")} disabled={!category}>Next</button>

      </div>
    </div>
  );
};

export default ListingPage2;
