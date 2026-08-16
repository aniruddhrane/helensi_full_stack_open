const Hello=(props)=>{
  //this is 
  return(
    <div>
      <p>
         Hello {props.name},you are {props.age} year old
      </p>
    </div>
  )
}
const App=()=>{
  const name="Annie"
  const age=18
  return(
    <div>
      <h1>Greetings</h1>
      <Hello name="Maya" age={24+18}/>
      <Hello name={name} age={age}/>

    </div>
  )
}
export default App