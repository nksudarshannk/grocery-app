import React, { useState } from 'react'

function Requirmentcomponent() {
    const [type, setType] = useState("buy");


    return (
        <div className='form-container '>
            {/* toggle section */}
            <h2 className='form-title'>Tell me your requiremnt</h2>
            <div className='toogle'>
                <button
                    onClick={() => {
                        setType("buy")
                    }}
                    className={type === "buy" ? "toggleactive" : ""}
                >I want to buy
                </button>


                <button
                    onClick={() => {
                        setType("sell")
                    }}
                    className={type === "sell" ? "toggleactive" : ""}
                >I  want to Sell
                </button>
            </div>



            
            {/* form section  */}
            <form className="form">
                <input type="text"
                    name=""
                    id=""
                    className='inputfiled'
                    placeholder='I want best Qoutes' />
                <input type="text"
                    name=""
                    id="" className='inputfiledveseel'
                    placeholder='Veseel Name' />

                <input type="text" name="" id="" className='companyinput' placeholder='Comapany Name' />

                <div className="emailrow">
                    <input type="email" name="" id="" className='inputfiledemailinput' placeholder='Enter bussiness email' />

                    <div className="phonerow">
                        <select name="" id="">
                            <option value="+91">+91</option>
                            <option value="+92">+92</option>
                        </select>

                        <input type="number" name="Phonenumber" id="input-field phoneinput" placeholder='Phone number' />
                    </div>
                </div>

                <div className="fileuploder">
                    <input type="file"
                        className='Fileinput'
                    />
                    <span>Attach file (pdf max 15mb)</span>
                </div>


                <textarea name="" id="" className='input-fieldreamrkinput' placeholder="remark"></textarea>
                <button className='send '>Send</button>

            </form>
        </div>
    );
}

export default Requirmentcomponent
