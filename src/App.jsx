import { BrowserRouter } from "react-router-dom";

function App(){
  return(

    <BrowserRouter>
        <NavBar></NavBar>
    <Routes>
      <Route path="/Products">Products </Route>
      <Route path="/Cart">Cart </Route>
      <Route path="/">Home </Route>



    </Routes>
    </BrowserRouter>
  )

}

export default App;