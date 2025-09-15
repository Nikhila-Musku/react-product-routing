import {useState,useEffect} from 'react'
import {NavLink} from 'react-router'



function Products() {
let [productsList,setproductsList]=useState([])

const getProducts=async()=>{
  //HTTP GET req
  let res=await fetch(`http://localhost:3000/products`)
  let productData=await res.json()
  setproductsList(productData)

}
useEffect(()=>{
  getProducts()
},[])


  return (
    <div>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4">
        {
          productsList.map(productObj=><div className='col'key={productObj.id}>
            <div className="card card-body mt-5">
              <NavLink to={`/product/${productObj.id}`}>{productObj.productName}</NavLink>
              {/* <button className="btn btn-warning py-2">{productObj.productName}</button> */}
              </div>
              </div>
              )
                  
        }
      </div>
    </div>
  )
}

export default Products