import React, { useContext, useEffect, useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../Context/UserContext";
import Card from "../Component/Card";

const MyListing = () => {
  let navigate = useNavigate();
  let { userData, getCurrentUser } = useContext(userDataContext);
  let [isLoading, setIsLoading] = useState(true);
  let [error, setError] = useState(null);
  
  // Refresh user data when component mounts to ensure latest listings
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Check if user is authenticated from localStorage
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        
        // Check if user is authenticated
        if (!isLoggedIn || !userData || !userData.user) {
          console.log("User not logged in, redirecting to login");
          setError("Please log in to view your listings");
          setTimeout(() => {
            navigate('/login'); // Redirect to login if not logged in after showing message
          }, 2000);
          return;
        }
        
        // If logged in, refresh the user data
        const result = await getCurrentUser();
        
        if (!result || !result.user) {
          setError("Could not retrieve your listings. Please try logging in again.");
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("An error occurred while loading your listings.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUserData();
  }, [navigate, getCurrentUser]);
  
  // Add a refresh function that can be called when needed
  const refreshListings = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await getCurrentUser();
    } catch (err) {
      console.error("Error refreshing listings:", err);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Check for changes in userData to refresh the view
  useEffect(() => {
    if (userData && userData.user) {
      setIsLoading(false);
    }
  }, [userData]);

  return (
    <div className="w-[100vw] min-h-[100vh] flex items-center justify-start gap-[50px] relative flex-col pt-[80px]">
      {/* Back button */}
      <div
        onClick={() => navigate("/")}
        className="w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[30px] left-[20px] rounded-[50%] flex items-center justify-center"
      >
        <FaArrowLeftLong className="w-[25px] h-[25px] text-[white]" />
      </div>

      {/* Page title - centered */}
      <div className="w-[90%] max-w-[600px] mx-auto border-[2px] border-[#908c8c] p-[15px] flex items-center justify-center text-[30px] rounded-md text-[#613b3b] font-semibold mb-[30px] relative">
        MY LISTINGS
        <div className="absolute right-5 flex gap-2">
          <button 
            onClick={refreshListings}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button 
            onClick={() => navigate("/listings/page1")}
            className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
          >
            + New Listing
          </button>
        </div>
      </div>

      {/* Listings container */}
      <div className="w-[90%] max-w-[1200px] mx-auto flex items-center justify-center gap-[25px] flex-wrap">
        {isLoading ? (
          <div className="text-center w-full py-10">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-6 w-32 bg-gray-300 rounded mb-4"></div>
              <div className="h-4 w-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center w-full py-10">
            <p className="text-lg text-red-500">{error}</p>
            <button 
              onClick={() => navigate('/login')}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Go to Login
            </button>
          </div>
        ) : userData && userData.user && userData.user.listings && userData.user.listings.length > 0 ? (
          userData.user.listings.map((list) => {
            console.log("Rendering listing in MyListing:", list._id);
            // Make sure we're passing the ID correctly
            return <Card 
              key={list._id} 
              title={list.title} 
              landmark={list.landmark} 
              city={list.city} 
              image1={list.image1} 
              image2={list.image2} 
              image3={list.image3} 
              rent={list.rent} 
              id={list._id}
            />
          })
        ) : (
          <div className="text-center w-full py-10">
            <p className="text-lg text-gray-500">No listings found</p>
            <p className="text-sm text-gray-400 mt-2">Create your first listing to get started!</p>
            <button 
              onClick={() => navigate('/listings/page1')}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Create Listing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListing;
