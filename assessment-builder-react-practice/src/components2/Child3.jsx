import React, { useContext } from 'react'
import { ThemeContext } from '../App'

export const Child3 = () => {
    // const user= useContext(UserContext);
    const {theme, setTheme} = useContext(ThemeContext);

    function handleClick(){
        if (theme ==='light'){
            setTheme('dark');
        }
        else{
            setTheme('light');
        }
    }
  return (
    <div>
        {/* <h2>Hello</h2>
        <h3>{user.name}</h3> */}

        current theme - {theme}
        <br/>
        <button onClick={handleClick}>
            Change Theme
        </button>


    </div>
  )
}

