import React from 'react'
import Requirmentcomponent from './Requirmentcomponent'
import { useNavigate } from 'react-router-dom'
function Home() {
     const navigateTo=useNavigate();
    const Ourhighlights = [

        {
            Image: "https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-seller.svg",
            Count: "1900",
            Label: "Seller"
        },
        {
            Image: "https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-seller.svg",
            Count: "3000",
            Label: "Products"
        },
        {
             Image: "https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-seller.svg",
            Count: "3000",
            Label: "Products"
        }


    ]
    return (
       
        <div>
            <div className="homesection">
                <p className='yourSolution'>Your One Stop Solution</p>
                <p className='marineservice'>For All marine Services</p>
                <button 
                onClick={()=>{
                    navigateTo("/create")
                }}
                className='createreqbtn'>Create a Request</button>
            </div>
            <div className='highligh'>
                <h1>Our HighLights</h1>
            </div>
            <div className="homesection2">
                {
                    Ourhighlights.map((j)=>{
                        return (
                            <div className='Highlightcard'>
                                <img src={j.Image} alt='highlights' width={60} height={60}/>
                                
                                <p className='count'>{j.Count}</p>
                                <p className='label'>{j.Label}</p>
                                </div>
                        )
                    })
                }
            </div>


            <h1 className='h1tag'>What your loking for ?</h1>
            <div className="homesection3">
                <div className="formsection1">
                    <h1  className='connect'>Connect with our team  </h1>
                    
              <div className="shipSection">
               
              </div>
              <div className="points"> 
                    <p className="journey">Lorem ipsum dolor sit amet.Lorem ipsum dolor sit ametLorem ipsum dolor sit amet</p>
                    <p className="journey">Lorem ipsum dolor sit amet.Lorem ipsum dolor sit ametLorem ipsum dolor sit amet</p>
                    <p className="journey">Lorem ipsum dolor sit amet.Lorem ipsum dolor sit ametLorem ipsum dolor sit amet </p>

              </div>
            </div>
            
            
            <div className="formsection2">
                <Requirmentcomponent/>
                </div>
        </div>
        </div>
    )
}

export default Home
