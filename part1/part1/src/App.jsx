const Header=(props)=>{
  return <p>{props.course}</p>
}
const Content=(props)=>{
   return <p>{props.part} {props.exercises}</p>
}
const Total=(props)=>{
   return <p>Total number of exercise {props.excercise1+props.excercise2+props.excercise3}</p>
}

const Part=(props)=>{
  return<p>{props.part} {props.exercises}</p>
}



const App=()=>{
  const course="Half stack application development"
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14
  return(
    <div>
    <p> <Header course={course}/></p>
    <p><Total excercise1={exercises1} excercise2={exercises2} excercise3={exercises3}/></p>
    </div>
  )
}
export default App
