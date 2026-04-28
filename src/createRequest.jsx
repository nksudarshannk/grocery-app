import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';

function CreateRequest() {
    const [purchaseReq, Setpurchasereq] = useState({
        reqNo: "",
        VesselName: "",
        department: "",
        date: "",
        country: "",
        port: "",
        priority: "",
        buyerreamark: "",
    })

    function handleChange(e) {
        const { name, value } = e.target;
        Setpurchasereq((prevVals) => ({
            ...prevVals, [name]: value
        }))
    }
    console.log("purchasereq", purchaseReq)

    // this ise used the create the request for the backend  
    function handleOrderNow() {
        axios.post("http://localhost:7000/createRequest", purchaseReq)

            .then((ack) => {
                // it is used show the response from server
                alert(ack.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const options = ['The Godfather', 'Pulp Fiction'];
    const priority = ['Chennai', 'Pulp', 'mubai'];
    const country = ['Chennai', 'Pulp', 'mubai'];
    // const country1 = ['Chennai', 'Pulp', 'mubai'];
    const Department = ['Cai', 'ulp', 'bai'];
    return (
        <div className='createrequestwrapper'>
            <div className="header">
                <p className="pagetitle"> Create Request</p>
                <img src="https://tse4.mm.bing.net/th/id/OIP.NWygevjfJ_vQf1eCNrEoYQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="anchor"
                    height={30} width={30} />
            </div>

            <form className='Formcontain'>
                <div className="grid">



                    {/* beofre using material ui */}
                    {/* <input type="text" name="reqNo" placeholder='Reqno' id="reqNo" className='reqnofield' required
                        onChange={handleChange}
                    /> */}

                    {/* after using material ui reqno */}

                    <TextField
                        id="outlined-basic"
                        label="reqNo"
                        name='reqNo'
                        variant="outlined"
                        size='small'
                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        onChange={handleChange}

                    />

                    {/* before using material ui */}
                    {/* <input type="text" name="VesselName" placeholder='VesselName ' id="Vessel Name" className='reqnofield' required
                        onChange={handleChange}
                    /> */}

                    {/* after material ui  veeselname*/}
                    <TextField
                        id="outlined-basic"
                        label="VesselName "
                        name='VesselName'
                        variant="outlined"
                        size='small'
                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        onChange={handleChange}
                    />
                    {/* old format  */}

                    <select name="department" id="" className='reqno' onChange={handleChange}>

                        <option value={"Engine"}>Engine</option>
                        <option value={"Deck"}>Deck</option>
                        <option value={"Galley"}>Galley</option>
                    </select>

                    {/* using material ui */}


                    {/* <Autocomplete
                        disablePortal
                        options={Department}
                        size='small'
                        onChange={handleChange}
                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        renderInput={(params) => <TextField {...params} label="Department" />}
                    />  */}

                    {/* old format  */}
                    <input type="datetime-local" name="date" id="date" className='datepicker' onChange={handleChange} />

                    {/* material ui copy paste  */}

                    {/* selction for the country */}

                    <select name='country' id='country' className='reqno' onChange={handleChange} >
                        <option value={"India"}>India</option>
                        <option value={"Srilanka"}>Srilanka</option>
                        <option value={"America"}>America</option>
                    </select>

                    {/* <Autocomplete
                        disablePortal
                        options={country}
                        size='small'

                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        renderInput={(params) => <TextField {...params} label="country" />}
                        onChange={handleChange}
                    /> */}
                    {/* Selction for port */}

                    <select name='port' id='port' className='reqno' onChange={handleChange}>
                        <option value={"Chennai"}>chennai</option>
                        <option value={"mubai"}>Mubai</option>
                        <option value={"kochi"}>kochi</option>
                    </select>


                    {/* after materila ui for port */}
                    {/* <Autocomplete
                        disablePortal
                        options={country}
                        size='small'
                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        renderInput={(params) => <TextField {...params} label="Port" />}
                    /> */}

                    {/* Selction Priority */}

                    <select name='priority' id='priority' className='reqno'
                        onChange={handleChange}>
                        <option value={"Chennai"}>Immediate</option>
                        <option value={"mubai"}>High</option>
                        <option value={"kochi"}>Critical</option>
                        <option value={"kochi"}>Low Priority</option>
                    </select>

                    {/* materiaal ut otption */}
                    {/* <Autocomplete
                        disablePortal
                        options={priority}
                        size='small'
                        sx={{
                            width: 250,
                            height: 35,

                        }}
                        renderInput={(params) => <TextField {...params} label="Priortiy" />}
                    /> */}


                    <textarea name="buyerreamark " id="buyerreamark" placeholder='Reamarktoseller' className='remarks' onChange={handleChange}>

                    </textarea>
                    <Autocomplete
                        disablePortal
                        options={options}
                        sx={{ width: 250 }}
                        size='small'
                        renderInput={(params) => <TextField {...params} label="Movie" />}
                    />

                    {/* now task to conect for the backend so we sue the onclick function
                    <button className="OrderRequest" onClick={handleOrderNow}>
                        Order NOW

                    </button> */}

                    {/*  thisis used by material ui select the componetn button add color varient and size */}
                    <Button variant="contained" color="success" size="small"
                        // sx is used to make customize height and width
                        sx={{
                            height: "35px",
                            width: "100px",
                            textTransform: "capitalize"// this is used to make text to the small ,

                        }}
                        onClick={handleOrderNow}
                    >
                        Order
                    </Button>

                </div>
            </form>
        </div>
    )
}

export default CreateRequest
