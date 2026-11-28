import './App.css'
import { createContext, useContext, useState } from 'react'
import { AssessmentDetails } from './components/AssessmentDetails'
import { Header } from './components/Header'
import { Child1 } from './components2/Child1'


// function App() {

//  const [isCreated, setIsCreated]=useState(false)

//   return (
//    <div>
//     <Header/>
//     <AssessmentDetails/>

//    </div>
//   )
// }

// export default App
// const UserContext = createContext();
const ThemeContext = createContext();

function App() {

  // const [user, setUser] = useState({name:"arshad"});
  const [theme, setTheme] = useState('light');

  // step1: creating the context
  // step2: wrap the required thing inside the provider
  // step3: pass the value 
  // step4: consume it inside the consumer

  return (
   <div>
    
    <ThemeContext.Provider value={{theme, setTheme}}>
      <div id='container' style={{backgroundColor:theme==='light'?"beige":"brown"}}>
        <Child1/>
      </div>
      
    </ThemeContext.Provider>





    {/* <UserContext.Provider value={user}>
      <Child1/>
    </UserContext.Provider> */}
    
   </div>
  )
}

export default App
// export {UserContext}
export {ThemeContext}
