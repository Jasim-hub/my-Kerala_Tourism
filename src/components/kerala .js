import React from "react";
import image1 from './imge/cultural.jpg';
import './next.css';



function Kerala(){
    return(
        <div style={{backgroundImage:`url(${image1})`}} className='ma'>
            
           <div>
                <h2 className='text1'>kerala culturals</h2>
                <p >The outstanding culture of the state of Kerala is a blend of both Indian and Dravidian styles. <br></br>
                    The different folk cultures of Kerala are Kathakali, Mohiniyattam, and kalaripayattu.<br></br>
                     Kathakali- It is one of the most famous dance forms of India. It is a combination of Opera, ballet, and masque.</p>
            </div>
            </div>
    )

}
export default Kerala;