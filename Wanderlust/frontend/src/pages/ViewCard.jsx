import React, { useContext, useEffect } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { listingDataContext } from "../Context/ListingContext";
import { userDataContext } from "../Context/UserContext";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";
import { authDataContext } from "../Context/AuthContext";



const ViewCard = () => {
  let navigate = useNavigate();
  let { cardDetails, handleViewCard } = useContext(listingDataContext);
  let { userData, getCurrentUser } = useContext(userDataContext);

  let [updatePopup, setUpdatePopup] = useState(false);

  let [bookingPopup, setBookingPopup] = useState(false);


   let [title, setTitle] = useState(cardDetails?.title || "");
    let [description, setDescription] = useState(cardDetails?.description || "");
    let [backEndImage1, setBackEndImage1] = useState(null);
    let [backEndImage2, setBackEndImage2] = useState(null);
    let [backEndImage3, setBackEndImage3] = useState(null);
    let [rent, setRent] = useState(cardDetails?.rent || "");
    let [city, setCity] = useState(cardDetails?.city || "");
    let [landmark, setLandmark] = useState(cardDetails?.landmark || "");
    let {serverUrl} = useContext(authDataContext);
    let {updating, setUpdating} = useContext(listingDataContext);
    let {deleting, setDeleting} = useContext(listingDataContext);
    
  // Reset updating state and verify card details when component mounts
  useEffect(() => {
    setUpdating(false);
    
    // Debug card details
    console.log("ViewCard mounted - cardDetails:", cardDetails);
    
    // If no cardDetails, try to get the ID from localStorage
    if (!cardDetails) {
      console.log("No cardDetails found in context");
      const lastViewedId = localStorage.getItem('lastViewedListingId');
      
      if (lastViewedId) {
        console.log("Found last viewed listing ID:", lastViewedId);
        // Use the context function to fetch the listing
        handleViewCard(lastViewedId);
      } else {
        console.log("No lastViewedListingId in localStorage");
        // If we can't find anything, go back home after a delay
        setTimeout(() => {
          if (!cardDetails) {
            navigate('/');
          }
        }, 3000);
      }
    }
  }, []);
    
  // Update form values when cardDetails changes
  useEffect(() => {
    if (cardDetails) {
      console.log("Updating form values with cardDetails:", cardDetails);
      setTitle(cardDetails.title || "");
      setDescription(cardDetails.description || "");
      setRent(cardDetails.rent || "");
      setCity(cardDetails.city || "");
      setLandmark(cardDetails.landmark || "");
    }
  }, [cardDetails]);

  // Always log cardDetails for debugging this issue
  useEffect(() => {
    console.log("ViewCard component - cardDetails:", cardDetails);
    console.log("ViewCard component - userData:", userData);
  }, [cardDetails, userData]);

  // Check for cardDetails with more informative message
  if (!cardDetails) {
    // If no cardDetails, redirect back to the home page after a delay
    useEffect(() => {
      const timer = setTimeout(() => {
        navigate('/');
      }, 3000);
      return () => clearTimeout(timer);
    }, []);
    
    return (
      <div className="w-[100%] h-[100vh] bg-white flex items-center justify-center flex-col gap-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading listing details...</h2>
          <p className="text-gray-500 mb-4">This may take a moment. If it doesn't load, please try again.</p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="px-[30px] py-[10px] bg-[red] text-[white] text-[16px] rounded-lg"
        >
          Go Back to Home
        </button>
      </div>
    );
  }


  // Function to handle listing update
  const handleUpdateListing = async () => {
    // Set updating to true to trigger home page refresh via useEffect in ListingContext
    setUpdating(true);
    try {
      let formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      
      // Only append images if they exist
      if (backEndImage1) formData.append("image1", backEndImage1);
      if (backEndImage2) formData.append("image2", backEndImage2);
      if (backEndImage3) formData.append("image3", backEndImage3);
      
      formData.append("rent", rent);
      formData.append("city", city);
      formData.append("landmark", landmark);


      let result = await axios.post( serverUrl + `/api/listing/update/${cardDetails._id}`, formData, { withCredentials: true });
      console.log("Update successful:", result);
      
      // Close update popup
      setUpdatePopup(false);
      
      // Show success message
      alert("Listing Updated Successfully");
      
      // Set updating back to false
      setUpdating(false);
      
      // Don't reset form fields here since we're about to navigate
      
      // Store the current ID before navigating
      const listingId = cardDetails._id;
      
      // Navigate to the listing page and then come back to the updated listing
      // This ensures we get fresh data
      navigate("/listingpage2");
      
      // After a short delay, view the updated listing
      setTimeout(() => {
        if (listingId) {
          handleViewCard(listingId);
        }
      }, 200);

    } catch (error) {
        setUpdating(false);
        console.log("Error details:", error);
        console.log("Response data:", error.response?.data);
        console.log("Response status:", error.response?.status);
        alert(`Failed to update listing: ${error.response?.data?.message || error.message}`);
    }
  }

  const handleDeleteListing = async () => {
    // Show confirmation dialog
    const confirmed = window.confirm("Are you sure you want to delete this listing? This action cannot be undone.");
    
    if (!confirmed) {
      return; // User cancelled the deletion
    }
    
    setDeleting(true);
    try {
      let result = await axios.delete( serverUrl + `/api/listing/delete/${cardDetails._id}`, { withCredentials: true });

      console.log(result.data);
      
      // Refresh user data to update MyListing section
      await getCurrentUser();
      
      // Show success message
      alert("Listing deleted successfully");
      
      // Navigate back to home or MyListings page
      navigate("/mylisting");
      setDeleting(false);

    } catch (error) {
        console.log(error);
        alert(`Failed to delete listing: ${error.response?.data?.message || error.message}`);
        setDeleting(false);
    }
  }

  const handleImage1 = (e) => {
      let file = e.target.files[0];
      setBackEndImage1(file);
    }

    const handleImage2 = (e) => {
      let file = e.target.files[0];
      setBackEndImage2(file);
    }

    const handleImage3 = (e) => {
      let file = e.target.files[0];
      setBackEndImage3(file);
    }

  return (
    <div className="w-[100%] h-[100vh] bg-white flex items-center justify-center overflow-auto flex-col relative">
      <div
        onClick={() => navigate("/")}
        className="w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center"
      >
        <FaArrowLeftLong className="w-[25px] h-[25px] text-[white]" />
      </div>

      {/* Title */}
      <div className="w-[95%] flex items-start justify-start text-[25px] md:w-[80%] mb-[10px]">
        <h1 className="text-[20px] text-[#272727] md:text-[30px] text-ellipsis text-nowrap overflow-hidden px-[70px] md:px-[0px]">
          {`In ${cardDetails.landmark.toUpperCase()}, ${cardDetails.city.toUpperCase()}`}
        </h1>
      </div>

      {/* Frontend Images */}
      <div className="w-[95%] h-[400px] flex items-center justify-center flex-col md:w-[80%] md:flex-row">
        <div className="w-[100%] h-[65%] md:w-[70%] md:h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white]">
          <img src={cardDetails?.image1 || ""} alt="" className="w-[100%]" />
        </div>

        <div className="w-[100%] h-[50%] flex items-center justify-center md:w-[50%] md:h-[100%] md:flex-col">
          <div className="w-[100%] h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white] ">
            <img src={cardDetails?.image2 || ""} alt="" className="w-[100%]" />
          </div>
          <div className="w-[100%] h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white] ">
            <img src={cardDetails?.image3 || ""} alt="" className="w-[100%]" />
          </div>
        </div>
      </div>

      {/* Category */}
      <div className="w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]">
        {`${cardDetails?.title?.toUpperCase() || ""} ${cardDetails?.category?.toUpperCase() || ""}, ${cardDetails?.landmark?.toUpperCase() || ""}`}
      </div>
      <div className="w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px] text-gray-800">
        {cardDetails?.description || ""}
      </div>
      <div className="w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]">{`${cardDetails?.rent || 0}/day`}</div>

      <div className="w-[95%] md:w-[80%] h-[50px] flex items-center justify-center md:justify-start mt-[12px] gap-[12px]">
        {/* Check if user is logged in AND is the owner of this listing */}
        {userData && userData.user && cardDetails && 
         String(cardDetails.host) === String(userData.user._id) ? (
          <button
            className="px-[30px] py-[8px] bg-[red] text-[white] text-[16px] md:text-[18px] md:px-[50px] md:py-[10px] rounded-lg"
            onClick={() => setUpdatePopup((prev) => !prev)}
          >
            Edit Listing
          </button>
        ) : (
          <button 
            className="px-[30px] py-[8px] bg-[red] text-[white] text-[16px] md:text-[18px] md:px-[50px] md:py-[10px] rounded-lg"
            onClick={() => userData ? setBookingPopup(true) : navigate('/login')}
          >
            {userData ? 'Reserve' : 'Login to Reserve'}
          </button>
        )}
      </div>

      {/* Update Listing Page */}
      {updatePopup && (
        <div className="w-[100%] h-[100%] flex items-center justify-center bg-[#000000a9] absolute top-[0px] z-[100] backdrop-blur-sm">
          <RxCross2
            className="w-[30px] h-[30px] cursor-pointer bg-[red] absolute top-[6%] left-[30px] rounded-[50%] text-[white] flex items-center justify-center"
            onClick={() => setUpdatePopup(false)}
          />

          <form
            action=""
            className="max-w-[900px] w-[90%] h-[80vh] flex items-center justify-start flex-col gap-[15px] overflow-y-auto mt-[50px] text-white bg-[#272727] p-[25px] rounded-lg shadow-lg"
            onSubmit={(e) => { e.preventDefault(); handleUpdateListing(); }}
          >
          
            <div className="w-[200px] h-[50px] text-[20px] bg-[#f14242] text-[white] flex items-center justify-center rounded-[30px] absolute top-[5%] right-[10px] shadow-lg">
              Update your listing
            </div>

            <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
              <label htmlFor="title" className="text-[20px]">
                Title
              </label>
              <input
                type="text"
                id="title"
                className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px] text-black"
                placeholder="Luxurious villa with pool"
                required
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />
            </div>

            <div className="w-[90%] flex items-start justify-start flex-col gap-[10px]">
              <label htmlFor="description" className="text-[20px]">
                Description
              </label>
              <textarea
                name=""
                id="description"
                className="w-[90%] h-[100px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px] text-black"
                required
                onChange={(e) => setDescription(e.target.value)}
                value={description}
              ></textarea>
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
                  onChange={(e) => handleImage1(e)}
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
                  onChange={(e) => handleImage2(e)}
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
                  onChange={(e) => handleImage3(e)}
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
                className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px] text-black"
                required
                onChange={(e) => setRent(e.target.value)}
                value={rent}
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
                className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px] text-black"
                required
                onChange={(e) => setCity(e.target.value)}
                value={city}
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
                className="w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px] text-black"
                required
                onChange={(e) => setLandmark(e.target.value)}
                value={landmark}
              />
            </div>

          <div className="w-[90%] flex flex-col sm:flex-row items-center justify-center gap-[15px] mt-[20px] mb-[20px]">
            <button 
              className="w-[90%] sm:w-[45%] py-[12px] bg-[red] hover:bg-[#cc0000] text-[16px] text-white rounded-lg transition-colors duration-200" 
              onClick={handleUpdateListing} 
              disabled={updating}
              type="button"
            >
              {updating ? `Updating...` : `Update Listing`}
            </button>

            <button 
              className="w-[90%] sm:w-[45%] py-[12px] bg-[#5e5d5d] hover:bg-[#868282] text-[16px] text-white rounded-lg transition-colors duration-200"
              type="button"
              onClick={handleDeleteListing}
              disabled={deleting}
            >
              {deleting ? `Deleting...` : `Delete Listing`}
            </button>
          </div>
          </form>
        </div>)}

        {bookingPopup && (
          <div className="w-[100%] h-[100%] flex items-center justify-center bg-[#000000a9] absolute top-[0px] z-[100] backdrop-blur-sm">
            {/* Booking popup content goes here */}
          </div>
        )}

    </div>
  );
};

export default ViewCard;
