
import { Routes, Route} from 'react-router-dom';
import Home from "../src/Home/home"
import Landing from "../src/Landing/landing"
import Item from "../src/items/item"
import ItemList from "../src/items/itemList"
import User from '../src/user/user';
import OrderList from '../src/items/orderList';
import Expense from '../src/Expences/expense';
    

const Router = () => {
    return (
        <>
        <Routes>
          <Route path="/useradd" element={<Home/>}></Route>
          <Route path="/" element={<Landing/>}></Route>
          <Route path="/item" element={<Item/>}></Route>
          <Route path="/itemlist" element={<ItemList/>}></Route>
          <Route path="/userlist" element={<User/>}></Route>
          <Route path="/orderlist" element={<OrderList/>}></Route>
          <Route path="/expenses" element={<Expense/>}></Route>
        </Routes>
        </>
            );
        };

        
export default Router;
