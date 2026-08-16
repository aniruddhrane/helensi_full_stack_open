const Hello=(props)=>{
  return(
    <div>
      <p>Hello {props.name},you are {props.age} years old</p> 
    </div>
  )
}

const Wework=()=>{
  return(
    <p>working at we work here</p>Let's
  )
}
const App =()=>{
  const freinds =[
    {name:'Peter',age:4},
    {name:'Maya',age:10},
  ]

  return(
    <div>
    <p>{friends[0].name} {friends[0].age}</p>
    <p>{freinds[1].name} {friends[1].age}</p>
    </div>
  )
}


export default App


// this code of react is written in jsx it looks like html but it is Not:
// under the hood jsx returned by react components is compiled into javascript
//as below
// const App = () => {
//   const now = new Date()
//   const a = 10
//   const b = 20
//   return React.createElement(
//     'div',
//     null,
//     React.createElement(
//       'p', null, 'Hello world, it is ', now.toString()
//     ),
//     React.createElement(
//       'p', null, a, ' plus ', b, ' is ', a + b
//     )
//   )
// }