import React, { useContext } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { listingDataContext } from "../Context/ListingContext";


const ListingPage1 = () => {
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
    category, setCategory } = useContext(listingDataContext);

    const handleImage1 = (e) => {
      let file = e.target.files[0];
      setBackEndImage1(file);
      setFrontEndImage1(URL.createObjectURL(file));
    }

    const handleImage2 = (e) => {
      let file = e.target.files[0];
      setBackEndImage2(file);
      setFrontEndImage2(URL.createObjectURL(file));
    }

    const handleImage3 = (e) => {
      let file = e.target.files[0];
      setBackEndImage3(file);
      setFrontEndImage3(URL.createObjectURL(file));
    }

  return (
    <div className="w-[100%] h-[100vh] bg-white flex items-center justify-center relative overflow-auto">
      <form
        action=""
        className="max-w-[900px] w-[90%] h-[550px] flex items-center justify-start flex-col md:items-start gap-[10px] overflow-auto mt-[50px]" onSubmit={(e) => { e.preventDefault(); navigate("/listingpage2") }}
      >
        <div
          onClick={() => navigate("/")}
          className="w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center"
        >
          <FaArrowLeftLong className="w-[25px] h-[25px] text-[white]" />
        </div>

        <div className="w-[200px] h-[50px] text-[20px] bg-[#f14242] text-[white] flex items-center justify-center rounded-[30px] absolute top-[5%] right-[10px] shadow-lg">
          SetUp your Home
        </div>

        <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
          <label htmlFor="title" className="text-[20px]">
            Title
          </label>
          <input
            type="text"
            id="title"
            className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]"
            placeholder="Luxurious villa with pool"
            required
            onChange={(e) => { setTitle(e.target.value) }} value={title}
          />
        </div>

        <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
          <label htmlFor="description" className="text-[20px]">
            Description
          </label>
          <textarea name="" id="description" className="w-[90%] h-[100px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]" required onChange={(e) => { setDescription(e.target.value) }} value={description}></textarea>
        </div>


        <div className="w-[90%] flex items-start justify-center flex-col gap-[10px]">
          <label htmlFor="image1" className="text-[20px]">
            Image1
          </label>
          <div className="flex items-center justify-start w-[90%] h-[40px] border-[#555565] border-2 rounded-[10px]">
            <input
              type="file"
              id="image1"
              className="w-[100%] h-[40px] text-[15px] px-[20px]" 
              required
              onChange={handleImage1} 
            />
          </div>
        </div>
        
        <div className="w-[90%] flex items-start justify-center flex-col gap-[10px]">
          <label htmlFor="image2" className="text-[20px]">
            Image2
          </label>
          <div className="flex items-center justify-start w-[90%] h-[40px] border-[#555565] border-2 rounded-[10px]">
            <input
              type="file"
              id="image2"
              className="w-[100%] h-[40px] text-[15px] px-[20px]" 
              required
            onChange={handleImage2}
            />
          </div>
        </div>

        <div className="w-[90%] flex items-start justify-center flex-col gap-[10px]">
          <label htmlFor="image3" className="text-[20px]">
            Image3
          </label>
          <div className="flex items-center justify-start w-[90%] h-[40px] border-[#555565] border-2 rounded-[10px]">
            <input
              type="file"
              id="image3"
              className="w-[100%] h-[40px] text-[15px] px-[20px]" 
              required
              onChange={handleImage3}
            />
          </div>
        </div>


        <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
          <label htmlFor="rent" className="text-[20px]">
            Rent
          </label>
          <input
            type="number"
            id="rent"
            placeholder="Rs._______/day"
            className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]"
            required
            onChange={(e) => { setRent(e.target.value) }} value={rent}
          />
        </div>


        <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
          <label htmlFor="city" className="text-[20px]">
            City
          </label>
          <input
            type="text"
            id="city"
            placeholder="city, Country"  
            className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]"
            required
            onChange={(e) => { setCity(e.target.value) }} value={city}
          />
        </div>


        <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
          <label htmlFor="landmark" className="text-[20px]">
            Landmark
          </label>
          <input
            type="text"
            id="landmark"
            placeholder="near ________"
            className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]"
            required
            onChange={(e) => { setLandmark(e.target.value) }} value={landmark}
          />
        </div>

        <button className='px-[50px] py-[10px] bg-[red] text-[18px] text-[white] rounded-lg md:px-[100px]'>Next</button>

      </form>
    </div>
  );
};

export default ListingPage1;
