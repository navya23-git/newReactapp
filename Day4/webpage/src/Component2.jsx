import React from 'react'
class Component2 extends React.Component{
   
render(){
  var  products=[{id:1,name:"navya"},{id:2,name:"soma"}];
    return(
        <div>
            <ul>{
        products.map((product)=>(
              
                <li key={product.id}>{product.name}</li>
          
        ))}
         </ul>
           </div>
    );

}
}
export default Component2;