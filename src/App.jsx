import axios from "axios";
import { useEffect, useState } from "react";

const BASE_URL="http://localhost:8081/api";
export default  function App(){


    const[id,setId]=useState("");
    const[prevalue,setPrevalue]=useState([]);

    const[book,setBook]=useState(null);
    if(book==null){

    }

    const fetch_data_id =async ()=>{
        if(!id){
            setBook(null);
             window.confirm("Pleace Enter the value!!");
        }
        try{
            const response=await axios.get(`${BASE_URL}/getid/${id}`);
            setBook(response.data);
            console.log(id);
            
        }catch(error){
            setBook(null);
        }
    };

    const fetch_delete=async ()=>{
        try{
            const response= await axios.delete(`${BASE_URL}/delet`);
            const deleteid=response.data.roll;

        if(prevalue=>prevalue.setBook(filter(book=>book.roll!= deleteid))==null){
            window.confirm("deleted sucessfully");
            console.log("deleted");
        }

        }catch(error){
            console.error("delete failed");
        }
        useEffect(()=>{
             setId("");
        })
    }


    return(
        <>

        <h1>Getby ID</h1>
        <input 
        type="number"
        placeholder="Enter the id"
        value={id}
        onChange={(e)=>setId(e.target.value)}
        />
        <button onClick={fetch_data_id}> click to get data</button>
        <br />
        <br />
        <br />
        {
            book&&(
               <table style={{border:"1px black solid"}}>
                <thead>
                    <tr> 
                        <td >roll</td>
                         <td>name</td>
                         <td>age</td>
                         <td>email</td>
                         <td>number</td>
                         <td>department</td>
                    </tr>
                </thead>
                <tbody>{
                    <tr>
                                <td>{book.roll}</td>
                                <td>{book.name}</td>
                                <td>{book.age}</td>
                                <td>{book.email}</td>
                                <td>{book.number}</td>
                                <td>{book.department}</td>

                            </tr>

                    }
                </tbody>
               </table>
            )
        }
        

        <h1>Deleteby ID</h1>
        <div id="delete">
            <button onClick={fetch_delete}>Delete</button>
        </div>
        </>
    )
}