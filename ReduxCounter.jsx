import { useSelector,useDispatch } from "react-redux";
import { increment,decrement,reset } from "./Slices/ReduxCounterSlice.js";
function ReduxCounter()
{
    const value=useSelector((state)=>state.ReduxCounter.count);
    const action=useSelector((state)=>state.ReduxCounter.performedAction);
    const dispatch=useDispatch();
    function handleIncrement(){
        dispatch(increment("Increased Value"));
    }
    function handleDecrement(){
        dispatch(decrement("Decreased Value"));
    }
    function handleReset(){
        dispatch(reset("Reset Value"));
    }
    return(
        <>
        <h1>Redux Counter Component</h1>
        <h1 style={{fontSize:"100px",textAlign:"center"}}>{value}</h1>
        <h2 style={{textAlign:"center"}}>Performed Action:{action}</h2>
        <div style={{display:"flex",justifyContent:"center",gap:"20px"}}>
           <button onClick={handleIncrement}>+</button>
          <button onClick={handleDecrement}>-</button>
          <button onClick={handleReset}>Reset</button>
        </div>
       
        </>
    )
}
export default ReduxCounter;