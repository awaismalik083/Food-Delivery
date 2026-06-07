import './Home.css';
import React,{useState} from 'react';
import Header from '../../components/Header/Header';
import Exploremenu from '../../components/ExploreMenu/Exploremenu';
import AppDownload from '../../AppDownload/AppDownload';

const Home = ({ Foodisplay }) => {
  const [category, setCategory] = useState("All");

  return (
   <>
      <Header />
      <Exploremenu category={category} setCategory={setCategory} />
      {Foodisplay}
      <AppDownload />
   </>

  );
};

export default Home;