import React, { useEffect } from "react";
import { createContext, useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { authDataContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";


export const listingDataContext = createContext();

const ListingContext = ({ children }) => {

  let navigate = useNavigate();
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [frontEndImage1, setFrontEndImage1] = useState(null);
  let [frontEndImage2, setFrontEndImage2] = useState(null);
  let [frontEndImage3, setFrontEndImage3] = useState(null);
  let [backEndImage1, setBackEndImage1] = useState(null);
  let [backEndImage2, setBackEndImage2] = useState(null);
  let [backEndImage3, setBackEndImage3] = useState(null);
  let [rent, setRent] = useState("");
  let [city, setCity] = useState("");
  let [landmark, setLandmark] = useState("");
  let [category, setCategory] = useState("");
  let [adding, setAdding] = useState(false);
  let [updating, setUpdating] = useState(false);
  let [deleting, setDeleting] = useState(false);
  let [listingData, setListingData] = useState([]);
  let [newListData, setNewListData] = useState([]);
  let [cardDetails, setCardDetails] = useState(null);

  let { serverUrl } = useContext(authDataContext);

  const handleAddListing = async () => {
    setAdding(true);
    try {
      let formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image1", backEndImage1);
      formData.append("image2", backEndImage2);
      formData.append("image3", backEndImage3);
      formData.append("rent", rent);
      formData.append("city", city);
      formData.append("landmark", landmark);
      formData.append("category", category);


      let result = await axios.post( serverUrl + "/api/listing/add", formData, { withCredentials: true });
      setAdding(false);
      console.log(result);
      navigate("/");
      setTitle("");
      setDescription("");
      setFrontEndImage1(null);
      setFrontEndImage2(null);
      setFrontEndImage3(null);
      setBackEndImage1(null);
      setBackEndImage2(null);
      setBackEndImage3(null);
      setRent("");
      setCity("");
      setLandmark("");
      setCategory("");
      alert("Listing Added Successfully");

    } catch (error) {
        setAdding(false);
        console.log(error);
    }
  };

  // function to view a single listing
  const handleViewCard = async (id) => {
    try {
      console.log("Fetching listing details for ID:", id);
      
      if (!id) {
        console.error("No listing ID provided");
        alert("Error: No listing ID provided");
        return;
      }
      
      // Save the ID for recovery if needed
      localStorage.setItem('lastViewedListingId', id);
      
      // Don't use withCredentials since this endpoint doesn't require auth anymore
      const response = await axios.get(serverUrl + `/api/listing/findListingById/${id}`);
      
      if (!response || !response.data) {
        console.error("Empty response received");
        alert("Error: Could not retrieve listing details");
        return;
      }

      console.log("Listing details retrieved successfully:", response.data);
      
      // Store the card details in state
      setCardDetails(response.data);
      
      // Navigate after setting card details - increased delay to ensure state is updated
      setTimeout(() => {
        navigate("/viewcard");
      }, 200);
      
      return response.data;
    } catch (error) {
      console.error("Error fetching listing details:", error);
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
      }
      alert("Could not load listing details. Please try again.");
      return null;
    }
  }

  const getListing = async () => {
    try {
      // Don't use withCredentials since viewing listings doesn't require authentication
      let result = await axios.get(serverUrl + "/api/listing/get");
      console.log(result);
      setListingData(result.data);
      setNewListData(result.data);

    } catch (error) {
      console.log("Error fetching listings:", error);
      // Don't show alert here as it would appear on home page load
    }
  }

  useEffect(() => {
    getListing();
  }, [adding, updating, deleting]);

  // New function to directly fetch a listing by ID
  const fetchListingById = async (id) => {
    try {
      console.log("Direct fetching of listing by ID:", id);
      if (!id) {
        console.error("fetchListingById: No ID provided");
        return null;
      }
      
      const response = await axios.get(serverUrl + `/api/listing/findListingById/${id}`);
      
      if (response && response.data) {
        console.log("Direct fetch successful:", response.data);
        setCardDetails(response.data);
        return response.data;
      }
      
      return null;
    } catch (error) {
      console.error("Error in fetchListingById:", error);
      return null;
    }
  };

  let value = {
    title, setTitle,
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
    category, setCategory,
    handleAddListing, 
    adding, setAdding,
    listingData, setListingData,
    newListData, setNewListData,
    getListing, 
    handleViewCard,
    fetchListingById,
    cardDetails, setCardDetails,
    updating, setUpdating,
    deleting, setDeleting
  };

  return (
    <div>
      <listingDataContext.Provider value={value}>
        {children}
      </listingDataContext.Provider>
    </div>
  );
};

export default ListingContext;
