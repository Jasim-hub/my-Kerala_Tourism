import React from "react";
import image2 from './imge/hill_station.jpg';
import './next.css'


function Hill(){
    return(
        <div style={{backgroundImage:`url(${image2})`}}  className='ma'>
            
            <div >
                <h2 className='text1'>Hill Stations </h2>
                <p style={{color:'white'}}>Munnar is the most famous hill station in Kerala. Apart from Munnar, <br></br>
                    the top 5 hill stations in Kerala are Wayanad, Vagamon, Idukki, Ponmudi, and Thekkady. <br></br>
                     There are many beautiful hill stations near Kochi as wel</p>
            </div>
        </div>
    )

}
export default Hill;