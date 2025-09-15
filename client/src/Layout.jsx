import Footer from "./components/Footer";
import Header from "./components/Header";
import  {Outlet} from "react-router-dom";
const Layout=()=>{
    return(
        <>
         <Header />
         <div id="content">
             <Outlet/>
         </div>
       
         <Footer/>
         
        </>
    )
}

export default Layout;