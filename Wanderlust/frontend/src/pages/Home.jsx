import React, { useContext } from 'react'
import Nav from '../Component/Nav'
import { listingDataContext } from '../Context/ListingContext'
import Card from '../Component/Card';

const Home = () => {

  let {listingData, setListingData, newListData, setNewListData, getListing} = useContext(listingDataContext);

  // Add logging to see what listings are available
  console.log("Home component - listings count:", newListData?.length || 0);
  
  // If no listings or empty array, try to fetch them
  React.useEffect(() => {
    if (!newListData || newListData.length === 0) {
      console.log("No listings found in Home, fetching...");
      getListing();
    }
  }, [newListData, getListing]);

  return (
    <div>
        <Nav />
        <div className='w-[100vw] min-h-[77vh] flex items-center justify-center gap-[25px] flex-wrap mt-[250px] md:mt-[180px]'>
          {newListData && newListData.length > 0 ? newListData.map((list) => {
            console.log("Rendering listing in Home:", list._id);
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
              ratings={list.ratings} 
            />
          }) : (
            <div className="text-center w-full py-10">
              <p className="text-lg text-gray-500">No listings found</p>
              <p className="text-sm text-gray-400 mt-2">Be the first to create a listing!</p>
            </div>
          )}
        </div>
    </div>
  )
}

export default Home