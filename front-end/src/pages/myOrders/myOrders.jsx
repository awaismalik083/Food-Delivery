import React, { useContext } from 'react'
import './myOrders.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { useEffect } from 'react'
const myOrders = () => {
  const { url, token } = useContext(StoreContext)
  const [data, setData] = useState([])
  const fetchOrder = async () => {
    const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
    setData(response.data.data);
    console.log(response.data.data )
  }
  useEffect(() => {
    if (token) {
      fetchOrder();
    }
  }, [token])
  return (
    <div>

    </div>
  )
}

export default myOrders
