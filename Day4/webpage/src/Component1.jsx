import React from  'react'
class Component1 extends React.Component{

    render(){
     var names=["apple" ,"banana"];
return(
    <div>
      <ol>
        {
      names.map((name,index)=>(
          <li key={index}>{name}</li>
    ))}
     </ol>
    </div>
);
}
}
export default Component1;