import {useForm} from 'react-hook-form'
import {useState} from 'react'
import {useNavigate} from 'react-router'


function CreateProduct() {
  let navigate=useNavigate()
  
  let {register,handleSubmit,formState:{errors}}=useForm()
 
 //state
 let [products,setProducts]=useState([])
 let [error,setError]=useState("") 

//fuctn to modify state
  const createProducts=async (newProduct)=>{
      console.log(newProduct)
      try{
     //HTTP POST req 
     let res=await fetch(`http://localhost:3000/products`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(newProduct)
     })
  
     if (res.status===201){
       setProducts([...products,newProduct])
       navigate('/products')
       //to clear error on UI after successfull
       setError("")
     }
     if (res.status===404){
      setError(res.statusText)
     }
    }catch(err){
       console.log(err.message)
       setError(err.message)
    }
  }
   console.log("error is",error)

  //  console.log(errors)

  return (
    <div>
        <p className="text-center text-info display-5 mt-5">Create New Product</p>
         <form className="w-50 mx-auto" onSubmit={handleSubmit(createProducts)}>
           <input type="text" {...register("productName",{required:true})} placeholder="productName" className="form-control mb-3"/>
           {/* validation error messages for productname */}
           {errors?.productName?.type==="required" && <p className="text-danger">productName is required</p>}
           <input type="number" {...register("productPrice",{required:true})} className="form-control mb-3" placeholder="productPrice" />
           {errors?.productPrice?.type==="required" && <p className="text-danger">productPrice is required</p>}
           <input type="date"  {...register("dateOfManufacture",{required:true})} className="form-control mb-3" placeholder="dateOfManufacture"/> 
            {errors.dateOfManufacture?.type==="required" && <p className="text-danger">dateOfManufacture is required</p>}
           <button type="Submit" className="btn btn-success">Create</button>
           {error.length!=0 && <p className="text-danger text-center fs-2">{error}</p>}
         </form>
    </div>
  )
}

export default CreateProduct