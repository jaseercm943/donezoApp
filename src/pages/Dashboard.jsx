import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";


function Dashboard() {
    
    const [isShowSidebar,setisShowSidebar]=useState(true)
    
    return (
        <div>
            
            <div className="grid grid-cols-1 min-h-screen lg:grid-cols-[1fr_7fr]  font-inter">
                <div className={`${isShowSidebar ? "block" : "hidden"}`}>
                    <Sidebar />
                </div>
                
                <div className="">
                    <Header  isShowSidebar={isShowSidebar} setisShowSidebar={setisShowSidebar} />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
