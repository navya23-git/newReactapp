function App(){
  let fruits=['apple','banana','mango','orange']
  return (
      // fruits.map((fruit)=>{
      //   return <li>{fruit}</li>
      // })
      fruits.map((fruit,index)=>(
          <li key={index}>{fruit}</li>
      ))
  )
}
export default App;
