import React from 'react'

function Contact() {
    const contactcard=[
        {image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqVw51qXs899_k54AX0NYx65B-pcxIvdk7tQ&s",
            contactadd:"Call with US",
            contactlocation:"7795276629"},
         {image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqVw51qXs899_k54AX0NYx65B-pcxIvdk7tQ&s",
            contactadd:"Contact with Email",
            contactlocation:"sudarshannk38@gmail.com"},
         {image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqVw51qXs899_k54AX0NYx65B-pcxIvdk7tQ&s",
            contactadd:"Adress",
            contactlocation:"#33/54 janathanager mysotre "}
    ]
    
    return (
        <div>
            <div className="contactheader">
                <p className='contacttext'>Contact Us</p>
                <p className='trust'>Trusted<span className='partner'> Partner</span> </p>
                <p className='tetx'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore magnam veritatis enim similique optio? Odio, laborum molestiae. Provident, soluta laboriosam!</p>
            </div>
            <div className='contactcardwrapper'>
            {
                contactcard.map((i)=>{
                    return (
                         <div className='contactcardq'>
                        <img src={i.image}  alt='contactimg' width={44} height={44}  />
                        <p className='CONTACTADD'>{i.contactadd}</p>
                        <p className='contactlocation'>{i.contactlocation}</p>
                    </div>
                    )
                   
                    
                }) 
            }
            </div>
        </div>
    )
}

export default Contact
