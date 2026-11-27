import Converter from '../Converter/Converter';
import Chart from '../Chart/ChartMain';
import StocksPanel from '../Stocks/Stocks.jsx';
import './Home.css';
import { getUserFromToken } from '../../api/auth';


const Home = () => {
  return (
    <div className="Home">
      <div className="Home-main">
      <Converter />
      <Chart /></div>
      <StocksPanel/>
    </div>
  );
};

export default Home;