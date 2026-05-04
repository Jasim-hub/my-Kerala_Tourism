import React from "react";
import image2 from './imge/alleppey.jpg';
import './next.css'


function Allapye(){
    return(
        <div style={{backgroundImage:`url(${image2})`}}  className='ma'>
            
            <div >
                <h2 className='text1'>Alappuzha</h2>
                <p style={{color:'white'}}>Alappuzha (or Alleppey) is a city on the Laccadive Sea in the southern Indian state of Kerala.<br></br>
                     It's best known for houseboat cruises along the rustic Kerala backwaters,<br></br> a network of tranquil canals and lagoons. 
                     Alappuzha Beach is the site of the 19th-century Alappuzha Lighthouse.<br></br> 
                     The city's Mullakkal Temple features a traditional design. <br></br>
                    Punnamada Lake's snake boat races are a well-known annual event.</p>
            </div>
        </div>
    )

}
export default Allapye;