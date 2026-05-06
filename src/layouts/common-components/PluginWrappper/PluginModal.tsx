import React from 'react';
import "../../../layouts/common-components/PluginWrappper/plugin.css"
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from "react";
import { Button } from 'antd';



const PluginModal = ({ children, handleCloseModal, merchantPlan, type }: any) => {
    const location = useLocation();
    const navigate = useNavigate();
    const prevRoute = useRef<string | null>(null);

    // Store the previous route when the component mounts
    useEffect(() => {
        prevRoute.current = location.pathname + location.hash;
    }, [location]);

    const handleBackClick = () => {
        // if (prevRoute.current) {
        //     navigate(prevRoute.current);
        // } else {
        //     navigate(-1); // Default to going back one step if prevRoute is not available
        // }
        navigate(-1); // Default to going back one step if prevRoute is not available

    };

    return (
        <div>
            <div className="container">
                <div className="row-plugin">
                    <div className="plugin">
                        <div className="plugin-header">
                            <div className="closediv withbackbtn">
                                <div className="back">
                                    <button onClick={handleBackClick}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                            <path d="M14.8617 3.22451L13.3867 1.74951L5.13672 9.99951L13.3867 18.2495L14.8617 16.7745L8.08672 9.99951L14.8617 3.22451Z" fill="white" />
                                        </svg>
                                    </button>
                                </div>
                                <div onClick={handleCloseModal} className="close cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                        <path d="M15.8327 5.3415L14.6577 4.1665L9.99935 8.82484L5.34102 4.1665L4.16602 5.3415L8.82435 9.99984L4.16602 14.6582L5.34102 15.8332L9.99935 11.1748L14.6577 15.8332L15.8327 14.6582L11.1743 9.99984L15.8327 5.3415Z" fill="white" />
                                    </svg>
                                </div>
                            </div>
                            
                            <div className="text-center">
                                <h1 className='text-4xl text-white'>
                                    {merchantPlan?.merchant?.businessName}
                                </h1>
                                {
                                    type === "verify-mobile" ? (
                                        <h4>
                                            Rewards Ready For you
                                        </h4>)
                                        : type === "index-plugins" ? (
                                            <h4>Get paid to save up for {merchantPlan?.merchant?.businessName} purchases</h4>
                                        ) : type === "" ? (
                                            <></>
                                        ) : null
                                }


                                <span></span>
                            </div>
                        </div>
                        {/* <div className="plugin-body"> */}
                        {children}
                        {/* </div> */}

                        {/* plugin footer */}
                        <a href="/step-two.html" className="submitbtn">
                            <div className="plugin-footer">
                                <div className="powered-by">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={13} height={12} viewBox="0 0 13 12" fill="none">
                                        <rect x="0.5" y="0.00537109" width={12} height={12} rx={3} fill="#474DF4" />
                                        <path d="M10.7313 4.60404V8.61712L8.43946 8.11669V4.40535C8.43946 4.15354 8.32683 3.92191 8.12921 3.76678C7.93052 3.61378 7.67977 3.56066 7.43645 3.62122L3.85156 4.52223V3.00497L7.50233 2.08483C8.28221 1.88827 9.09608 2.0604 9.73252 2.55659C10.3679 3.05172 10.7313 3.7976 10.7313 4.6051V4.60404Z" fill="white" />
                                        <path d="M8.43868 8.11643V10.0587L4.15254 9.12369C3.03903 8.88038 2.23047 7.8763 2.23047 6.73836V4.93104L3.85079 4.52197V6.28892C3.85079 6.76811 4.19185 7.18993 4.66042 7.29193L8.43868 8.11537V8.11643Z" fill="white" />
                                    </svg>
                                    Powered by Snbla
                                </div>
                            </div>
                        </a>
                    </div>
                    <a href="/step-two.html" className="submitbtn"></a>
                </div>
                <a href="/step-two.html" className="submitbtn"></a>
            </div>
            <a href="/step-two.html" className="submitbtn"></a>
        </div>
    )
}

export default PluginModal
