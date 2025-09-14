import { useState } from 'react'

function Homepage(){
    const [theme, setTheme] = useState('blue')

    const changeTheme =() => (setTheme((theme)  === 'blue' ? 'red': "blue"))

    
    

    return(
        <div className="mydiv" 
         style={{
            background: theme 
           }}
        >
          <button onClick={changeTheme}>click me</button>
        </div>
    )
}
export default Homepage